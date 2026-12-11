"use client";

import { useEffect, useState, type FormEvent } from "react";

type Piece = {
  id: string;
  love: string;
  link: string;
  photoName: string;
  photoUrl: string;
};

const STORAGE_KEY = "4me-pieces";

export function PieceForm() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [link, setLink] = useState("");
  const [love, setLove] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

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
                typeof piece.id === "string",
            ),
          );
        }
      }
    } catch {
      // A bad saved list should not block adding a new piece.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      const saved = pieces.map((piece) => ({
        ...piece,
        photoUrl: "",
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Storage can be full or blocked. The pieces still stay on screen.
    }
  }, [pieces, loaded]);

  function choosePhoto(file: File | null) {
    setPhoto(file);
    setPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return file ? URL.createObjectURL(file) : "";
    });
    setError("");
  }

  function addPiece(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedLove = love.trim();
    const trimmedLink = link.trim();

    if (!photo && !trimmedLink) {
      setError("Add a photo or a product link.");
      return;
    }
    if (trimmedLink && !/^https?:\/\//i.test(trimmedLink)) {
      setError("Use a full link, starting with https://.");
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
        link: trimmedLink,
        photoName: photo?.name ?? "",
        photoUrl: preview,
      },
      ...current,
    ]);
    setLove("");
    setLink("");
    setPhoto(null);
    setPreview("");
    setError("");
  }

  const added = Math.min(pieces.length, 3);

  return (
    <div className="mt-10">
      <p className="text-[1.05rem] tabular-nums text-ink">{added} of 3 added</p>

      <form onSubmit={addPiece} className="mt-8 flex flex-col gap-7">
        <div>
          <span className="text-sm text-stone">Photo</span>
          <label className="mt-2 flex h-14 cursor-pointer items-center justify-center rounded-full border border-line bg-white/70 px-5 text-[1.02rem] text-ink">
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) =>
                choosePhoto(event.target.files?.[0] ?? null)
              }
            />
            {photo ? photo.name : "Choose a photo"}
          </label>
          {preview ? (
            // Blob previews are session-only; next/image cannot optimize them.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt=""
              className="mt-4 h-36 w-full rounded-2xl object-cover"
            />
          ) : null}
        </div>

        <p className="text-center text-sm tracking-[0.16em] text-stone uppercase">
          or
        </p>

        <label className="block">
          <span className="text-sm text-stone">Product link</span>
          <input
            type="url"
            name="link"
            inputMode="url"
            autoCapitalize="none"
            autoCorrect="off"
            placeholder="https://"
            value={link}
            onChange={(event) => {
              setLink(event.target.value);
              setError("");
            }}
            className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/50 focus:border-ink"
          />
        </label>

        <label className="block">
          <span className="text-sm text-stone">What you love</span>
          <input
            type="text"
            name="love"
            maxLength={140}
            placeholder="The weight of the cotton"
            value={love}
            onChange={(event) => {
              setLove(event.target.value);
              setError("");
            }}
            className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/50 focus:border-ink"
          />
        </label>

        {error ? (
          <p className="text-sm text-ribbon" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="h-14 rounded-full bg-ink text-[1.05rem] text-paper transition-opacity hover:opacity-90 active:opacity-80"
        >
          Add this piece
        </button>
      </form>

      {pieces.length > 0 ? (
        <ul className="mt-10 flex flex-col gap-4 border-t border-line pt-8">
          {pieces.map((piece) => (
            <li key={piece.id} className="flex gap-4">
              {piece.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={piece.photoUrl}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <span className="h-16 w-16 shrink-0 rounded-xl bg-white/70" />
              )}
              <div className="min-w-0 pt-1">
                <p className="text-base leading-snug text-ink">{piece.love}</p>
                {piece.link ? (
                  <p className="mt-1 truncate text-sm text-stone">{piece.link}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
