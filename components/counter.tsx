"use client";

import { useEffect, useState } from "react";

type Counts = { kept: number; donated: number };

export function Counter() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    let ignore = false;

    const load = () => {
      fetch("/api/counts")
        .then((response) => response.json())
        .then((data: Counts) => {
          if (ignore) return;
          setCounts({
            kept: Number(data.kept) || 0,
            donated: Number(data.donated) || 0,
          });
        })
        .catch(() => {
          if (!ignore) setCounts({ kept: 0, donated: 0 });
        });
    };

    load();
    const timer = window.setInterval(load, 15000);
    return () => {
      ignore = true;
      window.clearInterval(timer);
    };
  }, []);

  const kept = counts?.kept ?? 0;
  const donated = counts?.donated ?? 0;

  return (
    <p className="text-center text-[0.95rem] tabular-nums text-stone">
      {kept} gifts kept
      <span className="px-2 text-line" aria-hidden>
        ·
      </span>
      {donated} donated
    </p>
  );
}
