import Image from "next/image";
import Link from "next/link";
import { Counter } from "@/components/counter";
import { GameNav } from "@/components/game-nav";

export default function SecretSantaPage() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-6xl md:grid-cols-[1.08fr_0.92fr]">
      <section className="flex flex-col px-6 pb-8 pt-7 md:px-14 md:py-12">
        <div className="flex items-start justify-between gap-4">
          <p className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.28em] text-stone">
            <span className="inline-block h-px w-8 bg-ribbon" aria-hidden />
            4me
          </p>
          <GameNav />
        </div>

        <div className="mt-12 md:mt-auto md:pt-16">
          <h1 className="max-w-[18ch] font-serif text-[3.15rem] leading-[0.98] tracking-[-0.035em] text-ink sm:text-6xl">
            Strangers are shopping for you - help them.
          </h1>
          <p className="mt-6 max-w-[28ch] text-lg leading-relaxed text-stone">
            Show us 3 things you love. Strangers gift you. Keep it or donate
            it.
          </p>
        </div>

        <div className="mt-10 md:mb-2 md:mt-12">
          <Link
            href="/name"
            className="flex h-14 w-full items-center justify-center rounded-full bg-ink text-[1.05rem] text-paper transition-opacity hover:opacity-90 active:opacity-80 md:max-w-sm"
          >
            Start
          </Link>
          <div className="mt-5 md:max-w-sm">
            <Counter />
          </div>
        </div>
      </section>

      <figure className="relative h-[38vh] min-h-56 md:h-auto md:min-h-dvh">
        <Image
          src="/wardrobe.jpg"
          alt="A quiet row of clothes on wooden hangers"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[center_20%]"
        />
      </figure>
    </main>
  );
}
