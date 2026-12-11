import { connection } from "next/server";

export const dynamic = "force-dynamic";

const cache = new Map<string, string | null>();

function isPublicHttps(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      host === "0.0.0.0"
    ) {
      return false;
    }
    if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(host)) return false;
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return false;
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  await connection();
  const page = new URL(request.url).searchParams.get("url")?.trim() ?? "";
  if (!isPublicHttps(page)) {
    return Response.json({ image: null });
  }
  if (cache.has(page)) {
    return Response.json({ image: cache.get(page) });
  }

  let image: string | null = null;
  try {
    const response = await fetch(page, {
      headers: { "user-agent": "Mozilla/5.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
    });
    if (response.ok) {
      const html = (await response.text()).slice(0, 400000);
      const match =
        html.match(/property="og:image" content="(https:[^"]+)"/) ??
        html.match(/content="(https:[^"]+)" property="og:image"/);
      if (match && isPublicHttps(match[1])) image = match[1];
    }
  } catch {
    image = null;
  }

  cache.set(page, image);
  return Response.json(
    { image },
    { headers: { "cache-control": "public, max-age=86400" } },
  );
}
