import { readColor, readSize, type ProductMatch } from "./match-product";

const TIMEOUT_MS = 11000;
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.6-flash"];

export type CatalogPage = {
  url: string;
  title: string;
};

type GeminiBody = {
  candidates?: {
    content?: { parts?: { text?: string }[] };
    groundingMetadata?: {
      groundingChunks?: { web?: { uri?: string; title?: string } }[];
    };
  }[];
  error?: { message?: string; status?: string };
};

function note(event: string, extra: Record<string, string | number | boolean> = {}) {
  console.info(JSON.stringify({ match: event, ...extra }));
}

function clean(value: unknown, max = 80): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function geminiKey(): string {
  const direct = process.env.GEMINI_API_KEY;
  const runtime = (globalThis as { process?: { env?: NodeJS.ProcessEnv } }).process
    ?.env?.GEMINI_API_KEY;
  const value = direct || runtime || "";
  return value.trim();
}

function httpsUrl(value: unknown): string {
  const text = clean(value, 500);
  if (!text) return "";
  try {
    const url = new URL(text);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function tokens(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/t-?\s*shirts?/g, "tshirt")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((word) => word.length > 1);
}

const FILLERS = new Set([
  "the",
  "and",
  "for",
  "with",
  "mens",
  "men",
  "womens",
  "women",
  "unisex",
  "shirt",
  "tshirt",
  "tee",
  "top",
  "size",
  "small",
  "medium",
  "large",
  "new",
  "online",
]);

export function isSpecificName(name: string, brand: string, query: string): boolean {
  const nameTokens = tokens(`${brand} ${name}`).filter((word) => !FILLERS.has(word));
  if (nameTokens.length === 0) return false;
  const queryTokens = new Set(tokens(query));
  const brandTokens = new Set(tokens(brand));
  const extra = nameTokens.filter(
    (word) => !queryTokens.has(word) && !brandTokens.has(word),
  );
  return extra.length > 0;
}

export function isProductUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (
    host === "google.com" ||
    host.endsWith(".google.com") ||
    host.includes("vertexaisearch") ||
    host.includes("googleusercontent") ||
    host === "example.com"
  ) {
    return false;
  }

  const path = url.pathname.toLowerCase();
  if (/\/search(\/|$)/.test(path)) return false;
  if (url.searchParams.has("q") && !/\/products?\//.test(path)) return false;

  if (
    path.includes("/products/") ||
    path.includes("/product/") ||
    path.includes("/dp/") ||
    /\/p\//.test(path)
  ) {
    return true;
  }

  const segments = path.split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "";
  if (/\d/.test(last) && last.length >= 4) return true;
  return last.includes("-") && last.length >= 12;
}

function titleToName(title: string): string {
  return clean(title.split(/\s[|–-]\s/)[0], 120);
}

function brandFromUrl(value: string): string {
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").toLowerCase();
    if (host.includes("lululemon")) return "Lululemon";
    if (host.includes("uniqlo")) return "Uniqlo";
    const name = host.split(".").slice(-2, -1)[0] ?? "";
    if (!name) return "";
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return "";
  }
}

function brandAgrees(url: string, title: string, query: string, brand: string): boolean {
  const hints = tokens(`${query} ${brand}`).filter((word) => word.length >= 5);
  const known = hints.filter((word) =>
    ["uniqlo", "lululemon", "everlane", "cos", "aritzia", "nike", "adidas"].includes(
      word,
    ) || word === tokens(brand)[0],
  );
  const wanted = known.length > 0 ? known : [];
  if (wanted.length === 0) return true;
  const haystack = `${url} ${title}`.toLowerCase();
  return wanted.some((word) => haystack.includes(word));
}

function normalizeSize(size: string, query: string): string {
  const fromSize = readSize(size) || readSize(`size ${size}`);
  return fromSize || readSize(query);
}

export function selectProduct(
  text: string,
  query: string,
  pages: CatalogPage[],
): ProductMatch | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  let record: Record<string, unknown> = {};
  if (start >= 0 && end > start) {
    try {
      const parsed = JSON.parse(text.slice(start, end + 1)) as unknown;
      if (parsed && typeof parsed === "object") {
        record = parsed as Record<string, unknown>;
      }
    } catch {
      record = {};
    }
  }

  const modelUrl = httpsUrl(record.url);
  const ordered = [
    ...pages.filter((page) => isProductUrl(page.url)),
    ...(modelUrl && isProductUrl(modelUrl) ? [{ url: modelUrl, title: "" }] : []),
  ];

  let brand = clean(record.brand);
  let name = clean(record.name, 120);
  const chosen = ordered.find((page) => {
    const pageBrand = brand || brandFromUrl(page.url);
    const pageName = isSpecificName(name, pageBrand, query)
      ? name
      : titleToName(page.title);
    return (
      isSpecificName(pageName, pageBrand, query) &&
      brandAgrees(page.url, `${page.title} ${pageName}`, query, pageBrand)
    );
  });
  if (!chosen) return null;

  brand = brand || brandFromUrl(chosen.url);
  if (!isSpecificName(name, brand, query)) name = titleToName(chosen.title);
  if (!isSpecificName(name, brand, query)) return null;

  const brandPrefix = brand.toLowerCase();
  if (brandPrefix && name.toLowerCase().startsWith(brandPrefix)) {
    name = name.slice(brand.length).replace(/^[\s,:–-]+/, "");
  }

  return {
    brand,
    name,
    size: normalizeSize(clean(record.size), query),
    color: readColor(query),
    url: chosen.url,
  };
}

function safeReason(value: string): string {
  return value.replace(/AIza[\w-]{10,}/g, "[redacted]").slice(0, 160);
}

async function resolvePage(url: string, signal: AbortSignal): Promise<string> {
  const direct = httpsUrl(url);
  if (!direct) return "";
  const host = new URL(direct).hostname.toLowerCase();
  const redirector =
    host.includes("vertexaisearch") ||
    host === "google.com" ||
    host.endsWith(".google.com");
  if (!redirector) return direct;

  try {
    const response = await fetch(direct, {
      method: "GET",
      redirect: "manual",
      signal,
      headers: { "user-agent": "4me/1.0" },
    });
    const location = response.headers.get("location");
    if (!location) return "";
    return httpsUrl(new URL(location, direct).toString());
  } catch {
    return "";
  }
}

type SearchTool = "google_search" | "googleSearch" | "none";

async function requestGemini(
  model: string,
  query: string,
  key: string,
  tool: SearchTool,
  signal: AbortSignal,
): Promise<Response> {
  const search = tool !== "none";
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      signal,
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: "You match a clothing description to one real product that is sold online. Never restate the description as the product name.",
            },
          ],
        },
        contents: [
          {
            role: "user",
            parts: [
              {
                text: [
                  "Find one real product for this description:",
                  query,
                  "Reply with JSON only:",
                  '{"brand":"","name":"","size":"","color":"","url":""}',
                  "name is the catalog name, including the line or fabric.",
                  "size is only the size written in the description, such as M or 30.",
                  "color is only a color written in the description, otherwise empty.",
                  "url is the https product page on the brand site or a major retailer.",
                  "Use a page you found. Do not invent a product id.",
                  "If you cannot find one, return empty strings.",
                ].join("\n"),
              },
            ],
          },
        ],
        ...(tool === "google_search" ? { tools: [{ google_search: {} }] } : {}),
        ...(tool === "googleSearch" ? { tools: [{ googleSearch: {} }] } : {}),
        generationConfig: {
          temperature: 0.1,
          ...(search ? {} : { responseMimeType: "application/json" }),
        },
      }),
    },
  );
}

async function errorReason(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as GeminiBody;
    return safeReason(
      `${payload.error?.status ?? ""} ${payload.error?.message ?? ""}`.trim(),
    );
  } catch {
    return "";
  }
}

export async function matchWithGemini(
  query: string,
): Promise<{ match: ProductMatch | null; reason: string }> {
  const key = geminiKey();
  if (!key) {
    note("no-key");
    return { match: null, reason: "no-key" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let response: Response | null = null;
    let tool: SearchTool = "google_search";
    let model = MODELS[0];

    for (const candidate of MODELS) {
      model = candidate;
      tool = "none";
      response = await requestGemini(model, query, key, tool, controller.signal);
      if (response.status === 404 || response.status === 429) {
        note("gemini-http", {
          status: response.status,
          tool,
          model,
          reason: await errorReason(response),
        });
        continue;
      }
      if (!response.ok) {
        note("gemini-http", {
          status: response.status,
          tool,
          model,
          reason: await errorReason(response),
        });
        break;
      }
      break;
    }

    if (!response || !response.ok) {
      return {
        match: null,
        reason: `http-${response?.status ?? 0}`,
      };
    }

    const payload = (await response.json()) as GeminiBody;

    const candidate = payload.candidates?.[0];
    const text =
      candidate?.content?.parts?.map((part) => part.text ?? "").join("") ?? "";
    const chunks = candidate?.groundingMetadata?.groundingChunks ?? [];
    const pages: CatalogPage[] = [];
    for (const chunk of chunks) {
      const uri = chunk.web?.uri;
      if (!uri) continue;
      const resolved = await resolvePage(uri, controller.signal);
      if (!resolved) continue;
      pages.push({ url: resolved, title: chunk.web?.title ?? "" });
    }

    let match = selectProduct(text, query, pages);
    if (!match) {
      const searched = await requestGemini(
        model,
        query,
        key,
        "google_search",
        controller.signal,
      );
      if (searched.ok) {
        const grounded = (await searched.json()) as GeminiBody;
        const groundedCandidate = grounded.candidates?.[0];
        const groundedText =
          groundedCandidate?.content?.parts
            ?.map((part) => part.text ?? "")
            .join("") ?? "";
        const groundedPages: CatalogPage[] = [];
        for (const chunk of groundedCandidate?.groundingMetadata?.groundingChunks ?? []) {
          const uri = chunk.web?.uri;
          if (!uri) continue;
          const resolved = await resolvePage(uri, controller.signal);
          if (resolved) {
            groundedPages.push({ url: resolved, title: chunk.web?.title ?? "" });
          }
        }
        match = selectProduct(groundedText, query, groundedPages);
      }
    }
    note(match ? "ok" : "rejected", {
      pages: pages.length,
      text: text.length > 0,
    });
    return { match, reason: match ? "ok" : "rejected" };
  } catch (error) {
    const aborted = error instanceof Error && error.name === "AbortError";
    note(aborted ? "timeout" : "error");
    return { match: null, reason: aborted ? "timeout" : "error" };
  } finally {
    clearTimeout(timer);
  }
}
