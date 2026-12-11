import { MapScreen } from "@/components/map-screen";
import { Wordmark } from "@/components/wordmark";

export default function MapPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-8">
      <Wordmark />
      <h1 className="mt-12 font-serif text-5xl leading-[0.98] tracking-[-0.035em]">
        The map.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-stone">
        See everyone who joined. Tap someone to send them the perfect gift.
      </p>
      <MapScreen />
    </main>
  );
}
