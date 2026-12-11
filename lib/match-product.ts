export type ProductMatch = {
  brand: string;
  name: string;
  size: string;
  color: string;
  url: string;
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

function words(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean);
}

function titleWord(word: string): string {
  const lower = word.toLowerCase();
  if (lower === "abc") return "ABC";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

const NAMED_SIZES: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(?:xxxl|3xl)\b/i, label: "XXXL" },
  { pattern: /\b(?:xxl|2xl)\b/i, label: "XXL" },
  { pattern: /\b(?:xxs|2xs)\b/i, label: "XXS" },
  { pattern: /\bxs\b/i, label: "XS" },
  { pattern: /\bxl\b/i, label: "XL" },
  { pattern: /\bsmall\b/i, label: "S" },
  { pattern: /\bmedium\b/i, label: "M" },
  { pattern: /\blarge\b/i, label: "L" },
];

export function readSize(value: string): string {
  const labeled = value.match(
    /\b(?:size|sz)\s*[:=]?\s*(xxxl|xxl|xxs|xl|xs|s|m|l|\d{1,2})\b/i,
  );
  if (labeled) {
    const token = labeled[1].toLowerCase();
    if (/^\d+$/.test(token)) return token;
    if (token === "s") return "S";
    if (token === "m") return "M";
    if (token === "l") return "L";
    return token.toUpperCase();
  }

  const named = NAMED_SIZES.find((entry) => entry.pattern.test(value));
  if (named) return named.label;

  const query = value.match(/[?&]sz=(\d{1,2})\b/i);
  return query?.[1] ?? "";
}

export function readColor(value: string): string {
  const found = words(value).find((word) => COLORS.includes(word));
  if (!found) return "";
  return found === "gray" ? "Grey" : titleWord(found);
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
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;

  const parts = url.pathname.split("/").map((part) => part.trim()).filter(Boolean);
  const productIndex = parts.findIndex((part) => part === "p");
  const slug =
    (productIndex >= 0 ? parts[productIndex + 1] : "") ||
    parts
      .filter((part) => part.includes("-") && !/^[a-z]{2}-[a-z]{2}$/i.test(part))
      .sort((a, b) => b.length - a.length)[0] ||
    "";

  const name = slug
    .split("-")
    .filter((part) => part && !/^\d+$/.test(part))
    .map(titleWord)
    .join(" ");

  return {
    brand: brandFromHost(url.hostname),
    name: name || "This product",
    size: readSize(`${value} ${url.search}`),
    color: readColor(`${url.pathname} ${url.search}`),
    url: url.toString(),
  };
}
