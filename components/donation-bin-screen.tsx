"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { loadInbox, type InboxGift } from "@/lib/inbox";
import { productLine } from "@/lib/product-line";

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
            <li key={gift.id}>
              <ProductCard
                url={gift.url}
                line={productLine(gift.brand, gift.name, gift.size, gift.color)}
                detail={gift.reason}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
