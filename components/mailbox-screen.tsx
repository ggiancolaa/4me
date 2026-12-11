"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import {
  DONATE_REASONS,
  donateGift,
  keepGift,
  loadInbox,
  type InboxGift,
} from "@/lib/inbox";
import { productLine } from "@/lib/product-line";

export function MailboxScreen() {
  const [gifts, setGifts] = useState<InboxGift[]>([]);
  const [ready, setReady] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [donating, setDonating] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    setGifts(loadInbox());
    setReady(true);
  }, []);

  const waiting = gifts.filter((gift) => gift.status === "waiting");

  function onDonate(id: string) {
    if (!reason) return;
    setGifts(donateGift(id, reason, note));
    setDonating(null);
    setReason("");
    setNote("");
    setOpenId(null);
  }

  return (
    <div className="mt-10">
      <p className="text-lg leading-relaxed text-stone">
        {waiting.length > 0 ? "Tap a gift to open it." : "Nothing is waiting."}
      </p>

      {ready ? (
        <ul className="mt-8 flex flex-col gap-8">
          {waiting.map((gift) => {
            const open = openId === gift.id;
            return (
              <li key={gift.id}>
                <div className="gift-flip">
                  <div className={`gift-flip-inner ${open ? "is-open" : ""}`}>
                    <button
                      type="button"
                      aria-label={`Open a gift from ${gift.from}`}
                      aria-hidden={open}
                      tabIndex={open ? -1 : 0}
                      onClick={() => setOpenId(gift.id)}
                      className="gift-face flex flex-col items-center justify-center bg-[#e7e0d6] text-ink"
                    >
                      <span className="absolute inset-x-8 top-1/2 h-3 -translate-y-1/2 bg-ribbon" />
                      <span className="absolute inset-y-8 left-1/2 w-3 -translate-x-1/2 bg-ribbon" />
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-paper text-sm text-stone">
                        {gift.from.slice(0, 1)}
                      </span>
                      <span className="relative mt-4 rounded-full bg-[#e7e0d6] px-3 text-sm text-stone">
                        From {gift.from}
                      </span>
                      <span className="relative mt-1 rounded-full bg-[#e7e0d6] px-3 text-base text-ink">
                        Tap to open
                      </span>
                    </button>
                    <div className="gift-face gift-reveal">
                      <ProductCard
                        fill
                        url={gift.url}
                        line={productLine(gift.brand, gift.name, gift.size, gift.color)}
                      />
                    </div>
                  </div>
                </div>

                {open && donating !== gift.id ? (
                  <div className="mt-5 flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setGifts(keepGift(gift.id));
                        setOpenId(null);
                      }}
                      className="h-12 flex-1 rounded-full bg-ink text-base text-paper"
                    >
                      Keep
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDonating(gift.id);
                        setReason("");
                        setNote("");
                      }}
                      className="h-12 flex-1 rounded-full border border-line text-base text-ink"
                    >
                      Donate
                    </button>
                  </div>
                ) : null}

                {open && donating === gift.id ? (
                  <form
                    className="mt-5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      onDonate(gift.id);
                    }}
                  >
                    <fieldset>
                      <legend className="text-sm text-stone">Why are you passing it on?</legend>
                      <div className="mt-3 flex flex-col gap-2">
                        {DONATE_REASONS.map((option) => (
                          <label
                            key={option}
                            className={`flex h-12 items-center rounded-2xl border px-4 text-base ${
                              reason === option
                                ? "border-ink bg-white/80 text-ink"
                                : "border-line text-ink"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`reason-${gift.id}`}
                              value={option}
                              checked={reason === option}
                              onChange={() => setReason(option)}
                              className="mr-3"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="mt-4 block text-sm text-stone">
                      Note, if you want
                      <input
                        type="text"
                        value={note}
                        maxLength={120}
                        placeholder="Optional"
                        onChange={(event) => setNote(event.target.value)}
                        className="mt-2 h-14 w-full rounded-2xl border border-line bg-white px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={!reason}
                      className="mt-4 h-12 w-full rounded-full bg-ink text-base text-paper disabled:opacity-40"
                    >
                      Donate this
                    </button>
                  </form>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
