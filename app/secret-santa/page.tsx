import Image from "next/image";
import Link from "next/link";
import { Counter } from "@/components/counter";
import { GameNav } from "@/components/game-nav";

export default function SecretSantaPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <p className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.28em] text-stone">
          <span className="inline-block h-px w-8 bg-ribbon" aria-hidden />
          4me
        </p>
        <GameNav />
      </div>

      <div className="mt-12">
        <h1 className="font-serif text-5xl leading-[0.98] tracking-[-0.035em] text-ink">
          Strangers are shopping for you - help them.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-stone">
          Show us 3 things you love. Strangers gift you. Keep it or donate it.
        </p>
      </div>

      <div className="mt-10">
        <Link
          href="/name"
          className="flex h-14 w-full items-center justify-center rounded-full bg-ink text-[1.05rem] text-paper transition-opacity hover:opacity-90 active:opacity-80"
        >
          Start
        </Link>
        <div className="mt-5">
          <Counter />
        </div>
      </div>

      <figure className="relative mx-auto mt-10 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl">
        <Image
          src="/wardrobe.jpg"
          alt="A quiet row of clothes on wooden hangers"
          fill
          priority
          sizes="320px"
          className="object-cover object-[center_30%]"
        />
      </figure>
    </main>
  );
}
