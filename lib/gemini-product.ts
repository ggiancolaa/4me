import { readColor, readSize, type ProductMatch } from "./match-product";

const TIMEOUT_MS = 2500;
const MODEL = "gemini-2.5-flash";

function clean(value: unknown, max = 80): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

function httpsUrl(value: unknown): string {
  const text = clean(value, 400);
  try {
    const url = new URL(text);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export function parseGeminiProduct(text: string, query: string): ProductMatch | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;

  const record = parsed as Record<string, unknown>;
  const name = clean(record.name, 120);
  const brand = clean(record.brand);
  if (!name && !brand) return null;

  const size = clean(record.size).replace(/^size\s*/i, "");
  const color = clean(record.color);

  return {
    brand,
    name: name || brand,
    size: size || readSize(query),
    color: color || readColor(query),
    url: httpsUrl(record.url),
  };
}

export async function matchWithGemini(query: string): Promise<ProductMatch | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        signal: controller.signal,
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": key,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: [
                    "Match this clothing description to one real product.",
                    "Description:",
                    query,
                    "Return JSON only with keys brand, name, size, color, url.",
                    "size and color only when the description states them.",
                    "url is an https product page when you know one, otherwise an empty string.",
                  ].join("\n"),
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
          },
        }),
      },
    );

    if (!response.ok) return null;
    const payload = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const text =
      payload.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("") ?? "";
    return parseGeminiProduct(text, query);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
