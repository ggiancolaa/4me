"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { countWaiting } from "@/lib/inbox";

export function GameNav() {
  const [waiting, setWaiting] = useState(0);

  useEffect(() => {
    const read = () => setWaiting(countWaiting());
    read();
    window.addEventListener("4me-inbox", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("4me-inbox", read);
      window.removeEventListener("storage", read);
    };
  }, []);

  return (
    <nav className="flex flex-wrap items-center justify-end gap-x-1 gap-y-1 text-base">
      <Link href="/mailbox" className="inline-flex min-h-11 items-center px-2 text-ink">
        Mailbox
        {waiting > 0 ? (
          <span className="mailbox-badge ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ribbon px-1 text-[0.72rem] tabular-nums text-paper">
            {waiting}
          </span>
        ) : null}
      </Link>
      <Link href="/closet" className="inline-flex min-h-11 items-center px-2 text-stone">
        Closet
      </Link>
      <Link href="/donation-bin" className="inline-flex min-h-11 items-center px-2 text-stone">
        Donation bin
      </Link>
    </nav>
  );
}
