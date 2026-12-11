"use client";

import { useEffect, useState } from "react";
import { donateGift, keepGift, loadInbox, type InboxGift } from "@/lib/inbox";

export function MailboxScreen() {
  const [gifts, setGifts] = useState<InboxGift[]>([]);
  const [ready, setReady] = useState(false);
  const [donating, setDonating] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  useEffect(() => {
    setGifts(loadInbox());
    setReady(true);
  }, []);

  const waiting = gifts.filter((gift) => gift.status === "waiting");
  const kept = gifts.filter((gift) => gift.status === "kept");

  function onDonate(id: string) {
    const trimmed = reason.trim();
    if (!trimmed) return;
    setGifts(donateGift(id, trimmed));
    setDonating(null);
    setReason("");
  }

  return (
    <div className="mt-10">
      <p className="text-lg leading-relaxed text-stone">
        {waiting.length > 0
          ? "A gift is waiting for you."
          : "Nothing is waiting."}
      </p>

      {ready && waiting.length > 0 ? (
        <ul className="mt-8 flex flex-col gap-4">
          {waiting.map((gift) => (
            <li
              key={gift.id}
              className="rounded-3xl border border-line bg-white/70 px-5 py-5"
            >
              <p className="text-sm text-stone">From {gift.from}</p>
              <p className="mt-1 text-base text-ink">{gift.name}</p>
              <p className="mt-1 text-sm text-stone">
                {[gift.color, gift.size ? `Size ${gift.size}` : ""]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {donating === gift.id ? (
                <form
                  className="mt-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    onDonate(gift.id);
                  }}
                >
                  <label className="block text-sm text-stone">
                    Why are you passing it on?
                    <input
                      type="text"
                      value={reason}
                      maxLength={160}
                      placeholder="A little louder than I wear."
                      onChange={(event) => setReason(event.target.value)}
                      className="mt-2 h-14 w-full rounded-2xl border border-line bg-white px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={!reason.trim()}
                    className="mt-4 h-12 w-full rounded-full bg-ink text-base text-paper disabled:opacity-40"
                  >
                    Donate this
                  </button>
                </form>
              ) : (
                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setGifts(keepGift(gift.id))}
                    className="h-12 flex-1 rounded-full bg-ink text-base text-paper"
                  >
                    Keep
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDonating(gift.id);
                      setReason("");
                    }}
                    className="h-12 flex-1 rounded-full border border-line text-base text-ink"
                  >
                    Donate
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : null}

      {kept.length > 0 ? (
        <div className="mt-10">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Kept</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {kept.map((gift) => (
              <li key={gift.id}>
                <p className="text-sm text-stone">From {gift.from}</p>
                <p className="text-base text-ink">{gift.name}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
