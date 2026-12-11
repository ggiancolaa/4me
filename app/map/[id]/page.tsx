import Link from "next/link";
import { notFound } from "next/navigation";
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
      <div className="flex items-center justify-between">
        <Wordmark />
        <Link href="/map" className="text-sm text-stone">
          Map
        </Link>
      </div>
      <GiftTable person={{ ...person, items: [] }} />
    </main>
  );
}
