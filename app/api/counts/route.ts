export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return Response.json({ kept: 0, donated: 0 });
  }

  try {
    const response = await fetch(`${url}/rest/v1/rpc/gift_counts`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: "{}",
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json({ kept: 0, donated: 0 });
    }

    const data: unknown = await response.json();
    const row = Array.isArray(data) ? data[0] : data;
    const kept =
      row && typeof row === "object" && "kept" in row ? Number(row.kept) : 0;
    const donated =
      row && typeof row === "object" && "donated" in row
        ? Number(row.donated)
        : 0;

    return Response.json({
      kept: Number.isFinite(kept) ? kept : 0,
      donated: Number.isFinite(donated) ? donated : 0,
    });
  } catch {
    return Response.json({ kept: 0, donated: 0 });
  }
}
