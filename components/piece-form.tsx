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

const STORAGE_KEY = "4me-pieces-2";
const LEGACY_KEY = "4me-pieces";
const LINK_PLACEHOLDER =
  "https://shop.lululemon.com/en-ca/p/abc-slim-trouser-32/gotdvnzf82?color=79840&sz=30&fp=1";

export function PieceForm() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [link, setLink] = useState("");
  const [love, setLove] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [addingMore, setAddingMore] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_KEY);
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

  useEffect(() => {
    if (!addingMore) return;
    document.querySelector<HTMLInputElement>('input[name="link"]')?.focus();
  }, [addingMore]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const trimmedLink = link.trim();
    const trimmedLove = love.trim();

    if (!trimmedLink) {
      setError("Paste a product link.");
      return;
    }
    if (!/^https?:\/\//i.test(trimmedLink)) {
      setError("Use a full link, starting with https://.");
      return;
    }
    if (!trimmedLove) {
      setError("Add one line about what you love.");
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ link: trimmedLink }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        match?: ProductMatch;
      };
      const match = data.match;
      if (!data.ok || !match?.name || !match.url) {
        setError("That link didn't confirm. Try the product page.");
        return;
      }

      setPieces((current) => [
        {
          id: crypto.randomUUID(),
          love: trimmedLove,
          brand: match.brand,
          name: match.name,
          size: match.size,
          color: match.color,
          url: match.url,
        },
        ...current,
      ]);
      setLink("");
      setLove("");
      setError("");
    } catch {
      setError("That link didn't confirm. Try the product page.");
    } finally {
      setBusy(false);
    }
  }

  const addedLabel =
    pieces.length > 3 ? `${pieces.length} added` : `${pieces.length} of 3 added`;
  const showForm = pieces.length < 3 || addingMore;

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
              onClick={() => setAddingMore(true)}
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

      {showForm ? (
      <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-7">
        <label className="block">
          <span className="text-sm text-stone">Product link</span>
          <input
            type="url"
            name="link"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            value={link}
            placeholder={LINK_PLACEHOLDER}
            onChange={(event) => {
              setLink(event.target.value);
              setError("");
            }}
            className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/70 focus:border-ink"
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
          {busy ? "Adding" : "Add this piece"}
        </button>
      </form>
      ) : null}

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
