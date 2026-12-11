import { GameNav } from "@/components/game-nav";
import { MailboxScreen } from "@/components/mailbox-screen";
import { Wordmark } from "@/components/wordmark";

export default function MailboxPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <Wordmark />
        <GameNav />
      </div>
      <h1 className="mt-12 font-serif text-5xl leading-[0.98] tracking-[-0.035em]">
        Mailbox.
      </h1>
      <MailboxScreen />
    </main>
  );
}
