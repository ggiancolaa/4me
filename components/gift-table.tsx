"use client";

import { useEffect, useState } from "react";
import { Alien } from "@/components/alien";
import type { Person } from "@/lib/circle";
import { picksFor } from "@/lib/picks";
import { loadSent, saveSent, type SentGift } from "@/lib/play";

const GIFT_CAP = 3;

export function GiftTable({ person }: { person: Person }) {
  const [sent, setSent] = useState<SentGift[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [wrapping, setWrapping] = useState(false);
  const [wrapped, setWrapped] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSent(loadSent());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!wrapping) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      const additions = picked
        .filter((itemId) => !sent.some((gift) => gift.itemId === itemId && gift.personId === person.id))
        .map((itemId) => ({ personId: person.id, itemId }));
      const next = [...additions, ...sent].slice(0, GIFT_CAP);
      saveSent(next);
      setSent(next);
      setWrapped(picked);
      setPicked([]);
      setWrapping(false);
    }, reduce ? 200 : 1100);
    return () => window.clearTimeout(timer);
  }, [wrapping, picked, sent, person.id]);

  const mine = sent.filter((gift) => gift.personId === person.id);
  const picks = picksFor(person.id);

  function toggle(itemId: string) {
    if (mine.some((gift) => gift.itemId === itemId)) return;
    setWrapped([]);
    setPicked((current) => {
      if (current.includes(itemId)) return current.filter((id) => id !== itemId);
      if (current.length >= GIFT_CAP) return current;
      return [...current, itemId];
    });
  }

  return (
    <div className="mt-10">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white/70">
          <Alien id={person.alien} className="h-11 w-11" />
        </span>
        <div>
          <h1 className="font-serif text-5xl leading-none tracking-[-0.035em]">
            {person.name}
          </h1>
          <p className="mt-1 text-sm text-stone">{person.place}</p>
        </div>
      </div>
      <h2 className="mt-8 font-serif text-4xl leading-none tracking-[-0.03em]">
        Choose 3 to gift.
      </h2>
      <p className="mt-3 text-sm tabular-nums text-ink">
        {picked.length} of {GIFT_CAP} chosen
      </p>

      {wrapping ? (
        <div className="mt-8" aria-live="polite">
          <div className="wrap-paper relative mx-auto h-28 w-24 rounded-sm bg-[#e7e0d6]">
            <div className="wrap-ribbon absolute inset-x-2 top-1/2 h-2 -translate-y-1/2 bg-ribbon" />
            <div className="absolute inset-y-2 left-1/2 w-2 -translate-x-1/2 bg-ribbon" />
          </div>
          <p className="mt-4 text-center text-sm text-stone">Wrapping.</p>
        </div>
      ) : null}

      {wrapped.length > 0 && !wrapping ? (
        <p className="mt-6 text-base text-ink" aria-live="polite">
          Wrapped for {person.name}.
        </p>
      ) : null}

      <ul className="mt-8 flex flex-col gap-3">
        {picks.map((item) => {
          const already = mine.some((gift) => gift.itemId === item.id);
          const selected = picked.includes(item.id);
          return (
            <li key={item.id}>
              <div
                className={`rounded-2xl border px-5 py-4 ${
                  selected || already
                    ? "border-ink bg-white/80"
                    : "border-line bg-white/50"
                }`}
              >
                <button
                  type="button"
                  disabled={
                    !ready || already || wrapping || (!selected && picked.length >= GIFT_CAP)
                  }
                  aria-pressed={selected || already}
                  onClick={() => toggle(item.id)}
                  className="w-full text-left disabled:opacity-70"
                >
                  <p className="text-sm text-stone">{item.brand}</p>
                  <p className="mt-1 text-base text-ink">{item.name}</p>
                  <p className="mt-1 text-sm text-stone">
                    {[item.color, item.size ? `Size ${item.size}` : ""]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="mt-2 text-base leading-snug text-ink">{item.note}</p>
                  {already ? (
                    <p className="mt-2 text-xs tracking-[0.16em] text-stone uppercase">
                      Wrapped
                    </p>
                  ) : null}
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block truncate text-sm text-stone underline"
                >
                  {item.url.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        disabled={!ready || wrapping || picked.length !== GIFT_CAP}
        onClick={() => setWrapping(true)}
        className="mt-8 h-14 w-full rounded-full bg-ink text-[1.05rem] text-paper disabled:opacity-40"
      >
        {picked.length === GIFT_CAP ? "Wrap these 3" : "Wrap"}
      </button>
    </div>
  );
}
