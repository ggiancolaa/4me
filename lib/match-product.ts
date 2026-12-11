export type ProductMatch = {
  brand: string;
  name: string;
  detail: string;
};

const COLORS = [
  "black",
  "white",
  "navy",
  "grey",
  "gray",
  "blue",
  "brown",
  "olive",
  "beige",
  "cream",
  "red",
  "green",
  "pink",
  "burgundy",
  "tan",
  "khaki",
  "charcoal",
];

const CATALOG: { brand: string; name: string; keywords: string[] }[] = [
  {
    brand: "Lululemon",
    name: "ABC Slim Trouser",
    keywords: ["lululemon", "abc", "pants", "pant", "trouser", "trousers", "slim"],
  },
  {
    brand: "Levi's",
    name: "501 Original",
    keywords: ["levi", "levis", "501", "jeans", "jean", "denim"],
  },
  {
    brand: "Uniqlo",
    name: "Relaxed Chino",
    keywords: ["uniqlo", "chino", "chinos"],
  },
  {
    brand: "Everlane",
    name: "The Cashmere Crew",
    keywords: ["everlane", "cashmere", "crew", "sweater"],
  },
  {
    brand: "COS",
    name: "Wool Overshirt",
    keywords: ["cos", "overshirt", "wool"],
  },
  {
    brand: "Nike",
    name: "Tech Fleece Hoodie",
    keywords: ["nike", "fleece", "hoodie"],
  },
  {
    brand: "Arkét",
    name: "Heavyweight T-Shirt",
    keywords: ["arket", "tee", "tshirt", "t-shirt"],
  },
];

function words(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean);
}

function titleWord(word: string): string {
  const lower = word.toLowerCase();
  if (lower === "abc") return "ABC";
  if (lower === "cos") return "COS";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function readSize(value: string): string {
  const labeled = value.match(/\b(?:size|sz)\s*[:=]?\s*(\d{1,2})\b/i);
  if (labeled) return labeled[1];
  const query = value.match(/[?&]sz=(\d{1,2})\b/i);
  if (query) return query[1];
  return "";
}

export function readColor(value: string): string {
  const found = words(value).find((word) => COLORS.includes(word));
  if (!found) return "";
  return found === "gray" ? "Grey" : titleWord(found);
}

function detailFrom(value: string): string {
  const color = readColor(value);
  const size = readSize(value);
  return [color, size ? `Size ${size}` : ""].filter(Boolean).join(" · ");
}

function bestCatalog(value: string) {
  const tokens = new Set(words(value));
  let best: (typeof CATALOG)[number] | null = null;
  let bestScore = 0;
  for (const item of CATALOG) {
    const score = item.keywords.filter((keyword) => tokens.has(keyword)).length;
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return bestScore >= 2 ? best : null;
}

export function matchDescription(value: string): ProductMatch {
  const catalog = bestCatalog(value);
  if (catalog) {
    return {
      brand: catalog.brand,
      name: catalog.name,
      detail: detailFrom(value),
    };
  }

  const skip = new Set([...COLORS, "size", "sz", "gray"]);
  const name = words(value)
    .filter((word) => !skip.has(word) && !/^\d{1,2}$/.test(word))
    .slice(0, 6)
    .map(titleWord)
    .join(" ");

  return {
    brand: "",
    name: name || value.trim(),
    detail: detailFrom(value),
  };
}

function brandFromHost(hostname: string): string {
  const host = hostname.replace(/^www\./, "");
  if (host.includes("lululemon")) return "Lululemon";
  const name = host.split(".").slice(-2, -1)[0] ?? host;
  return titleWord(name);
}

export function matchLink(value: string): ProductMatch | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const parts = url.pathname
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);
  const productIndex = parts.findIndex((part) => part === "p");
  const slug =
    (productIndex >= 0 ? parts[productIndex + 1] : "") ||
    parts
      .filter((part) => part.includes("-") && !/^[a-z]{2}-[a-z]{2}$/i.test(part))
      .sort((a, b) => b.length - a.length)[0] ||
    "";

  const nameFromSlug = slug
    .split("-")
    .filter((part) => part && !/^\d+$/.test(part))
    .map(titleWord)
    .join(" ");

  const described = `${brandFromHost(url.hostname)} ${nameFromSlug} ${url.search}`;
  const catalog = bestCatalog(`${described} ${slug}`);
  const size = readSize(`${value} ${url.search}`);
  const color = readColor(value);

  return {
    brand: catalog?.brand || brandFromHost(url.hostname),
    name: catalog?.name || nameFromSlug || "That piece",
    detail: [color, size ? `Size ${size}` : ""].filter(Boolean).join(" · "),
  };
}
