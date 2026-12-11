import Link from "next/link";
import { notFound } from "next/navigation";
import { GameNav } from "@/components/game-nav";
import { GiftTable } from "@/components/gift-table";
import { Wordmark } from "@/components/wordmark";
import { findPerson } from "@/lib/circle";

export default async function PersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const person = findPerson(id);
  if (!person) notFound();

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <div className="flex items-start justify-between gap-4">
        <Wordmark />
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm">
          <Link href="/map" className="text-stone">
            Map
          </Link>
          <GameNav />
        </div>
      </div>
      <GiftTable person={{ ...person, items: [] }} />
    </main>
  );
}
