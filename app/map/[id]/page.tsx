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
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <Wordmark />
        <div className="flex flex-wrap items-center justify-end">
          <Link href="/map" className="inline-flex min-h-11 items-center px-2 text-base text-stone">
            Map
          </Link>
          <GameNav />
        </div>
      </div>
      <GiftTable person={{ ...person, items: [] }} />
    </main>
  );
}
