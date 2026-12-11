"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

type ProductMatch = {
  brand: string;
  name: string;
  size: string;
  color: string;
  url: string;
};

type Piece = ProductMatch & {
  id: string;
  love: string;
};

const STORAGE_KEY = "4me-pieces";

export function PieceForm() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [link, setLink] = useState("");
  const [love, setLove] = useState("");
  const [match, setMatch] = useState<ProductMatch | null>(null);
  const [error, setError] = useState("");
  const [geminiFailed, setGeminiFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Piece[];
        if (Array.isArray(parsed)) {
          setPieces(
            parsed.filter(
              (piece) =>
                piece &&
                typeof piece.love === "string" &&
                typeof piece.id === "string" &&
                typeof piece.name === "string",
            ),
          );
        }
      }
    } catch {
      // A bad saved list should not block a new piece.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pieces));
    } catch {
      // The piece still stays on screen if storage is blocked.
    }
  }, [pieces, loaded]);

  function clearMatch() {
    setMatch(null);
    setError("");
    setGeminiFailed(false);
  }

  async function findPiece() {
    const trimmedQuery = query.trim();
    const trimmedLink = link.trim();

    if (!trimmedQuery && !trimmedLink) {
      setError("Describe a piece, or paste a link.");
      setMatch(null);
      return;
    }

    if (trimmedLink && !/^https?:\/\//i.test(trimmedLink)) {
      setError("Use a full link, starting with https://.");
      setMatch(null);
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: trimmedQuery, link: trimmedLink }),
        signal: AbortSignal.timeout(16000),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        geminiFailed?: boolean;
        match?: ProductMatch;
      };
      if (data.ok && data.match?.name && data.match.url) {
        setMatch(data.match);
        setError("");
        setGeminiFailed(false);
        return;
      }
      setMatch(null);
      if (trimmedQuery && data.geminiFailed) {
        setGeminiFailed(true);
        setError("");
        return;
      }
      setGeminiFailed(false);
      setError("Paste a product link and we'll confirm it from the page.");
    } catch {
      setMatch(null);
      if (trimmedQuery) {
        setGeminiFailed(true);
        setError("");
      } else {
        setGeminiFailed(false);
        setError("Paste a product link and we'll confirm it from the page.");
      }
    } finally {
      setBusy(false);
    }
  }

  function addPiece() {
    const trimmedLove = love.trim();
    if (!match) {
      findPiece();
      return;
    }
    if (!trimmedLove) {
      setError("Add one line about what you love.");
      return;
    }

    setPieces((current) => [
      {
        id: crypto.randomUUID(),
        love: trimmedLove,
        ...match,
      },
      ...current,
    ]);
    setQuery("");
    setLink("");
    setLove("");
    setMatch(null);
    setError("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (match) addPiece();
    else void findPiece();
  }

  const addedLabel =
    pieces.length > 3 ? `${pieces.length} added` : `${pieces.length} of 3 added`;

  return (
    <div className="mt-10">
      <p className="text-[1.05rem] tabular-nums text-ink">{addedLabel}</p>

      {pieces.length >= 3 ? (
        <div className="mt-8 rounded-3xl border border-line bg-white/50 px-5 py-5">
          <p className="font-serif text-3xl tracking-[-0.03em]">Three is enough.</p>
          <p className="mt-2 text-base leading-relaxed text-stone">
            Add a couple more for better gifts, or see who else joined.
          </p>
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                document.querySelector<HTMLInputElement>('input[name="piece"]')?.focus();
              }}
              className="h-12 rounded-full border border-line text-base text-ink"
            >
              Add a couple more
            </button>
            <Link
              href="/map"
              className="flex h-14 items-center justify-center rounded-full bg-ink text-[1.05rem] text-paper"
            >
              See the map
            </Link>
          </div>
        </div>
      ) : null}

      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-7">
        <label className="block">
          <span className="text-sm text-stone">A piece you own</span>
          <input
            type="text"
            name="piece"
            value={query}
            placeholder="Lululemon ABC pants size 30 black"
            onChange={(event) => {
              setQuery(event.target.value);
              clearMatch();
            }}
            className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
          />
        </label>

        <label className="block">
          <span className="text-xs tracking-wide text-stone">
            Paste a product link instead
          </span>
          <input
            type="url"
            name="link"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            value={link}
            placeholder="https://"
            onChange={(event) => {
              setLink(event.target.value);
              clearMatch();
            }}
            className="mt-2 h-11 w-full rounded-xl border border-line bg-white/50 px-3 text-sm text-ink outline-none placeholder:text-stone/50 focus:border-ink"
          />
        </label>

        <label className="block">
          <span className="text-sm text-stone">What you love</span>
          <input
            type="text"
            name="love"
            maxLength={160}
            value={love}
            placeholder="Understated colour and stretchy material"
            onChange={(event) => {
              setLove(event.target.value);
              setError("");
            }}
            className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
          />
        </label>

        {match ? (
          <div className="rounded-2xl border border-line bg-white/70 px-5 py-4">
            <p className="text-xs tracking-[0.16em] text-stone uppercase">
              Confirm this
            </p>
            {match.brand ? (
              <p className="mt-3 text-sm text-stone">{match.brand}</p>
            ) : null}
            <p className="mt-1 font-serif text-2xl leading-tight tracking-[-0.03em]">
              {match.name}
            </p>
            {match.color || match.size ? (
              <p className="mt-2 text-sm text-ink">
                {[match.color, match.size ? `Size ${match.size}` : ""]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            ) : null}
            <a
              href={match.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block truncate text-sm text-stone underline"
            >
              {match.url.replace(/^https?:\/\//, "")}
            </a>
            <p className="mt-3 text-sm text-stone">
              This counts once you add it.
            </p>
          </div>
        ) : null}

        {geminiFailed && !match ? (
          <div className="rounded-2xl border border-line bg-white/70 px-5 py-4">
            <p className="text-xs tracking-[0.16em] text-stone uppercase">
              Gemini
            </p>
            <p className="mt-3 text-base text-ink">Gemini couldn't match that.</p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Paste a product link and we'll confirm it from the page.
            </p>
          </div>
        ) : null}

        {error ? (
          <p className="text-sm text-ribbon" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="h-14 rounded-full bg-ink text-[1.05rem] text-paper transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-60"
        >
          {busy ? "Finding" : match ? "Add this piece" : "Find it"}
        </button>
      </form>

      {pieces.length > 0 ? (
        <ul className="mt-10 flex flex-col gap-5 border-t border-line pt-8">
          {pieces.map((piece) => (
            <li key={piece.id}>
              <p className="text-sm text-stone">{piece.brand}</p>
              <p className="text-base text-ink">{piece.name}</p>
              {piece.color || piece.size ? (
                <p className="text-sm text-stone">
                  {[piece.color, piece.size ? `Size ${piece.size}` : ""]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
              <p className="mt-1 text-base leading-snug text-ink">{piece.love}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
