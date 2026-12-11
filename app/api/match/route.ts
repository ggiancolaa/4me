import { connection } from "next/server";
import { matchWithGemini } from "@/lib/gemini-product";
import { matchLink } from "@/lib/match-product";

export const dynamic = "force-dynamic";
export const maxDuration = 15;

function json(body: unknown, reason: string) {
  return Response.json(body, {
    headers: { "x-4me-match": reason },
  });
}

export async function POST(request: Request) {
  await connection();

  let query = "";
  let link = "";

  try {
    const body = (await request.json()) as { query?: unknown; link?: unknown };
    if (typeof body.query === "string") query = body.query.trim().slice(0, 200);
    if (typeof body.link === "string") link = body.link.trim().slice(0, 500);
  } catch {
    return json({ ok: false, needsLink: true }, "bad-json");
  }

  const fromLink = link ? matchLink(link) : null;

  if (query) {
    const guessed = await matchWithGemini(query);
    if (guessed.match) return json({ ok: true, match: guessed.match }, guessed.reason);
    if (fromLink) return json({ ok: true, match: fromLink }, "link");
    return json({ ok: false, needsLink: true, geminiFailed: true }, guessed.reason);
  }

  if (fromLink) return json({ ok: true, match: fromLink }, "link");
  return json({ ok: false, needsLink: true }, "needs-link");
}
