import { GameNav } from "@/components/game-nav";
import { PieceForm } from "@/components/piece-form";
import { Wordmark } from "@/components/wordmark";

export default function YouPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <Wordmark />
        <GameNav />
      </div>
      <h1 className="mt-12 font-serif text-5xl leading-[0.98] tracking-[-0.035em]">
        Show us you.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-stone">
        Three pieces you already own. Paste a link, and a line about why.
      </p>
      <PieceForm />
    </main>
  );
}
