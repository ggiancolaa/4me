import { DonationBinScreen } from "@/components/donation-bin-screen";
import { GameNav } from "@/components/game-nav";
import { Wordmark } from "@/components/wordmark";

export default function DonationBinPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <Wordmark />
        <GameNav />
      </div>
      <h1 className="mt-12 font-serif text-5xl leading-[0.98] tracking-[-0.035em]">
        Donation bin.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-stone">
        Gifts you passed on, and why.
      </p>
      <DonationBinScreen />
    </main>
  );
}
