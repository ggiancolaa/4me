"use client";

import { useEffect, useState } from "react";
import { loadInbox, type InboxGift } from "@/lib/inbox";

export function DonationBinScreen() {
  const [gifts, setGifts] = useState<InboxGift[]>([]);

  useEffect(() => {
    setGifts(loadInbox().filter((gift) => gift.status === "donated"));
  }, []);

  return (
    <div className="mt-10">
      {gifts.length === 0 ? (
        <p className="text-lg leading-relaxed text-stone">Nothing donated yet.</p>
      ) : (
        <ul className="flex flex-col gap-6">
          {gifts.map((gift) => (
            <li key={gift.id} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
              <p className="text-sm text-stone">From {gift.from}</p>
              <p className="mt-1 text-base text-ink">{gift.name}</p>
              <p className="mt-1 text-sm text-stone">
                {[gift.color, gift.size ? `Size ${gift.size}` : ""]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="mt-3 text-base leading-snug text-ink">{gift.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
