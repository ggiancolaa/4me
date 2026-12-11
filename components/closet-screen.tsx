"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { loadInbox, type InboxGift } from "@/lib/inbox";
import { productLine } from "@/lib/product-line";

type Piece = {
  id: string;
  brand: string;
  name: string;
  color: string;
  size: string;
  url: string;
};

function loadPieces(): Piece[] {
  try {
    const raw = localStorage.getItem("4me-pieces-2");
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((piece) => {
      if (!piece || typeof piece !== "object") return [];
      const item = piece as Partial<Piece>;
      if (typeof item.id !== "string" || typeof item.name !== "string") return [];
      return [
        {
          id: item.id,
          brand: typeof item.brand === "string" ? item.brand : "",
          name: item.name,
          color: typeof item.color === "string" ? item.color : "",
          size: typeof item.size === "string" ? item.size : "",
          url: typeof item.url === "string" ? item.url : "",
        },
      ];
    });
  } catch {
    return [];
  }
}

export function ClosetScreen() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [kept, setKept] = useState<InboxGift[]>([]);

  useEffect(() => {
    setPieces(loadPieces());
    setKept(loadInbox().filter((gift) => gift.status === "kept"));
  }, []);

  const empty = pieces.length === 0 && kept.length === 0;

  return (
    <div className="mt-10">
      {empty ? (
        <p className="text-lg leading-relaxed text-stone">
          Gifts you keep land here, with the pieces you added.
        </p>
      ) : null}

      {pieces.length > 0 ? (
        <section>
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Your pieces</h2>
          <ul className="mt-4 flex flex-col gap-5">
            {pieces.map((piece) => (
              <li key={piece.id}>
                <ProductCard
                  url={piece.url}
                  line={productLine(piece.brand, piece.name, piece.size, piece.color)}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {kept.length > 0 ? (
        <section className={pieces.length > 0 ? "mt-10" : ""}>
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Kept gifts</h2>
          <ul className="mt-4 flex flex-col gap-5">
            {kept.map((gift) => (
              <li key={gift.id}>
                <ProductCard
                  url={gift.url}
                  line={productLine(gift.brand, gift.name, gift.size, gift.color)}
                  detail={`From ${gift.from}`}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
