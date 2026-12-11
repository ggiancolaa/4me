"use client";

import { useEffect, useRef, useState } from "react";
import { Alien } from "@/components/alien";
import type { Person } from "@/lib/circle";
import { picksFor } from "@/lib/picks";
import { loadSent, saveSent, type SentGift } from "@/lib/play";

const GIFT_CAP = 3;

const STATUS_LABEL = {
  pending: "Pending",
  kept: "Kept",
  donated: "Donated",
} as const;

export function GiftTable({ person }: { person: Person }) {
  const [sent, setSent] = useState<SentGift[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [phase, setPhase] = useState<"choose" | "sending" | "sent">("choose");
  const [ready, setReady] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const existing = loadSent();
    setSent(existing);
    if (existing.filter((gift) => gift.personId === person.id).length >= GIFT_CAP) {
      setPhase("sent");
    }
    setReady(true);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [person.id]);

  const mine = sent.filter((gift) => gift.personId === person.id);
  const picks = picksFor(person.id);
  const finished = phase === "sent" || (ready && mine.length >= GIFT_CAP);

  function toggle(itemId: string) {
    setPicked((current) => {
      if (current.includes(itemId)) return current.filter((id) => id !== itemId);
      if (current.length >= GIFT_CAP) return current;
      return [...current, itemId];
    });
  }

  function onWrap() {
    if (picked.length !== GIFT_CAP || phase !== "choose") return;
    const ids = [...picked];
    setPhase("sending");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(() => {
      const additions: SentGift[] = ids.map((itemId) => ({
        personId: person.id,
        itemId,
        status: "pending",
        reason: "",
      }));
      const next = [
        ...loadSent().filter((gift) => gift.personId !== person.id),
        ...additions,
      ];
      saveSent(next);
      setSent(next);
      setPicked([]);
      setPhase("sent");
    }, reduce ? 400 : 1400);
  }

  const kept = mine.filter((gift) => gift.status === "kept").length;
  const donated = mine.filter((gift) => gift.status === "donated").length;
  const pending = mine.filter((gift) => gift.status === "pending").length;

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

      {phase === "sending" ? (
        <div className="mt-12" aria-live="polite">
          <div className="flex items-end justify-center gap-4">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className="sent-parcel relative h-24 w-16 rounded-sm bg-[#e7e0d6]"
              >
                <div className="absolute inset-x-2 top-1/2 h-2 -translate-y-1/2 bg-ribbon" />
                <div className="absolute inset-y-2 left-1/2 w-2 -translate-x-1/2 bg-ribbon" />
              </div>
            ))}
          </div>
          <p className="sent-note mt-8 text-center font-serif text-3xl tracking-[-0.03em]">
            Sent to {person.name}.
          </p>
        </div>
      ) : null}

      {ready && finished && phase !== "sending" ? (
        <div className="mt-8" aria-live="polite">
          <h2 className="font-serif text-4xl leading-none tracking-[-0.03em]">
            Waiting to see what {person.name} thinks.
          </h2>
          <p className="mt-4 text-base text-ink">
            Kept {kept} · Donated {donated} · Pending {pending}
          </p>
          <ul className="mt-8 flex flex-col gap-5">
            {mine.map((gift) => {
              const item = picks.find((pick) => pick.id === gift.itemId);
              return (
                <li key={gift.itemId}>
                  <p className="text-sm text-stone">{item?.brand}</p>
                  <p className="text-base text-ink">{item?.name ?? "Gift"}</p>
                  <p className="mt-1 text-sm tracking-[0.14em] text-stone uppercase">
                    {STATUS_LABEL[gift.status]}
                  </p>
                  {gift.status === "donated" && gift.reason ? (
                    <p className="mt-1 text-base text-ink">{gift.reason}</p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {ready && !finished && phase === "choose" ? (
        <>
          <h2 className="mt-8 font-serif text-4xl leading-none tracking-[-0.03em]">
            Choose 3 to gift.
          </h2>
          <p className="mt-3 text-sm tabular-nums text-ink">
            {picked.length} of {GIFT_CAP} chosen
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {picks.map((item) => {
              const selected = picked.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggle(item.id)}
                    className={`w-full rounded-2xl border px-5 py-4 text-left ${
                      selected ? "border-ink bg-white/80" : "border-line bg-white/50"
                    }`}
                  >
                    <p className="text-sm text-stone">{item.brand}</p>
                    <p className="mt-1 text-base text-ink">{item.name}</p>
                    <p className="mt-1 text-sm text-stone">
                      {[item.color, item.size ? `Size ${item.size}` : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <p className="mt-2 text-base leading-snug text-ink">{item.note}</p>
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            disabled={picked.length !== GIFT_CAP}
            onClick={onWrap}
            className="mt-8 h-14 w-full rounded-full bg-ink text-[1.05rem] text-paper disabled:opacity-40"
          >
            {picked.length === GIFT_CAP ? "Wrap these 3" : "Wrap"}
          </button>
        </>
      ) : null}
    </div>
  );
}
