import { matchWithGemini } from "@/lib/gemini-product";
import { matchLink } from "@/lib/match-product";

export const dynamic = "force-dynamic";
export const maxDuration = 15;

export async function POST(request: Request) {
  let query = "";
  let link = "";

  try {
    const body = (await request.json()) as { query?: unknown; link?: unknown };
    if (typeof body.query === "string") query = body.query.trim().slice(0, 200);
    if (typeof body.link === "string") link = body.link.trim().slice(0, 500);
  } catch {
    return Response.json({ ok: false, needsLink: true });
  }

  const fromLink = link ? matchLink(link) : null;

  if (query) {
    const guessed = await matchWithGemini(query);
    if (guessed) return Response.json({ ok: true, match: guessed });
    if (fromLink) return Response.json({ ok: true, match: fromLink });
    return Response.json({ ok: false, needsLink: true });
  }

  if (fromLink) return Response.json({ ok: true, match: fromLink });
  return Response.json({ ok: false, needsLink: true });
}
