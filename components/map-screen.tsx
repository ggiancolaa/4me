"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Alien } from "@/components/alien";
import { people } from "@/lib/circle";
import {
  ALIENS,
  loadProfile,
  saveProfile,
  type AlienId,
  type Profile,
} from "@/lib/play";

const LABELS: Record<AlienId, string> = {
  moss: "Moss",
  dusk: "Dusk",
  clay: "Clay",
  ink: "Ink",
  sand: "Sand",
  sea: "Sea",
};

export function MapScreen() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  function update(next: Profile) {
    setProfile(next);
    saveProfile(next);
  }

  async function onPhoto(file: File | undefined) {
    if (!file || !profile) return;
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const side = Math.min(bitmap.width, bitmap.height);
    ctx.drawImage(
      bitmap,
      (bitmap.width - side) / 2,
      (bitmap.height - side) / 2,
      side,
      side,
      0,
      0,
      128,
      128,
    );
    update({ ...profile, photo: canvas.toDataURL("image/jpeg", 0.72) });
  }

  const you = profile?.name.trim() ?? "";

  return (
    <>
      <section className="mt-10">
        <h2 className="font-serif text-3xl tracking-[-0.03em]">Your name</h2>
        <p className="mt-2 text-base leading-relaxed text-stone">
          A photo, or one of these.
        </p>
        {profile ? (
          <div className="mt-5">
            <input
              type="text"
              value={profile.name}
              maxLength={40}
              placeholder="Your name"
              onChange={(event) =>
                update({ ...profile, name: event.target.value })
              }
              className="h-14 w-full rounded-2xl border border-line bg-white/70 px-4 text-base text-ink outline-none placeholder:text-stone/70 placeholder:italic focus:border-ink"
            />
            <div className="mt-4 flex gap-2" role="group" aria-label="Aliens">
              {ALIENS.map((id) => {
                const selected = !profile.photo && profile.alien === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={LABELS[id]}
                    aria-pressed={selected}
                    onClick={() => update({ ...profile, alien: id, photo: "" })}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border bg-white/70 ${
                      selected ? "border-ink" : "border-line"
                    }`}
                  >
                    <Alien id={id} className="h-9 w-9" />
                  </button>
                );
              })}
            </div>
            <label className="mt-4 inline-flex h-11 cursor-pointer items-center rounded-full border border-line px-4 text-sm text-ink">
              Take a photo
              <input
                type="file"
                accept="image/*"
                capture="user"
                className="sr-only"
                onChange={(event) => {
                  void onPhoto(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </label>
            {profile.photo ? (
              <button
                type="button"
                onClick={() => update({ ...profile, photo: "" })}
                className="ml-3 text-sm text-stone underline"
              >
                Use an alien
              </button>
            ) : null}
          </div>
        ) : (
          <div className="mt-5 h-28" />
        )}
      </section>

      <div className="relative mt-10 pb-16">
        <svg
          viewBox="0 0 320 520"
          className="h-auto w-full"
          role="img"
          aria-label="A small holiday map"
        >
          <rect width="320" height="520" rx="28" fill="#efeae2" />
          <path
            d="M46 90 C 110 40, 190 150, 276 86"
            fill="none"
            stroke="#ddd6cb"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M60 250 C 140 210, 200 300, 270 250"
            fill="none"
            stroke="#ddd6cb"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M48 400 C 130 360, 210 450, 280 390"
            fill="none"
            stroke="#ddd6cb"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="78" cy="150" r="18" fill="#d7e0d4" />
          <circle cx="248" cy="188" r="14" fill="#d7e0d4" />
          <circle cx="92" cy="340" r="22" fill="#d5ddd0" />
          <circle cx="236" cy="420" r="16" fill="#d7e0d4" />
          <path
            d="M156 28c6 8 6 8 0 16-6-8-6-8 0-16z"
            fill="#7a3e45"
          />
          <path d="M148 36h16" stroke="#7a3e45" strokeWidth="1.5" />
        </svg>

        {people.map((person) => (
          <Link
            key={person.id}
            href={`/map/${person.id}`}
            className="absolute flex w-16 -translate-x-1/2 flex-col items-center"
            style={{ left: `${person.x}%`, top: `${person.y}%` }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper">
              <Alien id={person.alien} className="h-9 w-9" />
            </span>
            <span className="mt-1 text-center text-xs text-ink">
              {person.name}
            </span>
          </Link>
        ))}

        {you && profile ? (
          <Link
            href="/you"
            className="absolute flex w-16 -translate-x-1/2 flex-col items-center"
            style={{ left: "50%", top: "84%" }}
          >
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-ink bg-paper">
              {profile.photo ? (
                <span
                  role="img"
                  aria-label=""
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${profile.photo}")` }}
                />
              ) : (
                <Alien id={profile.alien} className="h-9 w-9" />
              )}
            </span>
            <span className="mt-1 text-center text-xs text-ink">You</span>
          </Link>
        ) : null}
      </div>
    </>
  );
}
