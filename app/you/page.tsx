import Link from "next/link";

export default function YouPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <Link
        href="/"
        className="text-[0.72rem] uppercase tracking-[0.28em] text-stone"
      >
        4me
      </Link>
      <h1 className="mt-12 font-serif text-5xl leading-[0.98] tracking-[-0.035em]">
        Show us you.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-stone">
        Three pieces you already love. A photo or a link, and one line about
        why.
      </p>
      <p className="mt-10 text-[0.95rem] tabular-nums text-ink">0 of 3 added</p>
    </main>
  );
}
