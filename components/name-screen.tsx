"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Alien } from "@/components/alien";
import {
  ALIENS,
  saveProfile,
  type AlienId,
} from "@/lib/play";

const LABELS: Record<AlienId, string> = {
  moss: "Moss",
  dusk: "Dusk",
  clay: "Clay",
  ink: "Ink",
  sand: "Sand",
  sea: "Sea",
};

export function NameScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [alien, setAlien] = useState<AlienId | null>(null);
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("4me-profile");
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        name?: unknown;
        alien?: unknown;
        photo?: unknown;
      };
      const savedName = typeof parsed.name === "string" ? parsed.name.trim() : "";
      if (!savedName) return;
      const savedAlien = ALIENS.find((id) => id === parsed.alien) ?? null;
      setName(savedName.slice(0, 40));
      setAlien(savedAlien);
      if (
        typeof parsed.photo === "string" &&
        parsed.photo.startsWith("data:image/")
      ) {
        setPhoto(parsed.photo);
      }
    } catch {
      // A bad saved profile just starts this screen blank.
    }
  }, []);

  function onContinue() {
    const trimmed = name.trim();
    if (!trimmed || !alien) return;
    saveProfile({ name: trimmed, alien, photo });
    router.push("/you");
  }

  const canContinue = name.trim().length > 0 && alien !== null;

  return (
    <div className="mt-10">
      <label className="block">
        <span className="text-sm text-stone">Name</span>
        <input
          type="text"
          name="name"
          maxLength={40}
          value={name}
          placeholder="Your name"
          onChange={(event) => setName(event.target.value)}
          className="mt-2 h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
        />
      </label>

      <p className="mt-8 text-sm text-stone">Avatar</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Avatars">
        {ALIENS.map((id) => {
          const selected = alien === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={LABELS[id]}
              aria-pressed={selected}
              onClick={() => setAlien(id)}
              className={`flex h-14 w-14 items-center justify-center rounded-full border bg-white/70 ${
                selected ? "border-ink" : "border-line"
              }`}
            >
              <Alien id={id} className="h-10 w-10" />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={!canContinue}
        onClick={onContinue}
        className="mt-10 flex h-14 w-full items-center justify-center rounded-full bg-ink text-[1.05rem] text-paper transition-opacity hover:opacity-90 active:opacity-80 disabled:opacity-40"
      >
        Continue
      </button>
    </div>
  );
}
