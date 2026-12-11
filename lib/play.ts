export const ALIENS = ["moss", "dusk", "clay", "ink", "sand", "sea"] as const;

export type AlienId = (typeof ALIENS)[number];

export type Profile = {
  name: string;
  alien: AlienId;
  photo: string;
};

export type SentGift = {
  personId: string;
  itemId: string;
};

const PROFILE_KEY = "4me-profile";
const SENT_KEY = "4me-sent";

function randomAlien(): AlienId {
  return ALIENS[Math.floor(Math.random() * ALIENS.length)];
}

export function loadProfile(): Profile {
  const fresh = (): Profile => ({ name: "", alien: randomAlien(), photo: "" });
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      const profile = fresh();
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      return profile;
    }
    const parsed = JSON.parse(raw) as Partial<Profile>;
    const alien = ALIENS.find((id) => id === parsed.alien) ?? randomAlien();
    const photo =
      typeof parsed.photo === "string" && parsed.photo.startsWith("data:image/")
        ? parsed.photo
        : "";
    return {
      name: typeof parsed.name === "string" ? parsed.name.slice(0, 40) : "",
      alien,
      photo,
    };
  } catch {
    return fresh();
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadSent(): SentGift[] {
  try {
    const raw = localStorage.getItem(SENT_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (gift): gift is SentGift =>
        !!gift &&
        typeof gift === "object" &&
        typeof (gift as SentGift).personId === "string" &&
        typeof (gift as SentGift).itemId === "string",
    );
  } catch {
    return [];
  }
}

export function saveSent(gifts: SentGift[]) {
  localStorage.setItem(SENT_KEY, JSON.stringify(gifts.slice(0, 3)));
}
