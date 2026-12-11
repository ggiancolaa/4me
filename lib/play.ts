export const ALIENS = ["moss", "dusk", "clay", "ink", "sand", "sea"] as const;

export type AlienId = (typeof ALIENS)[number];

export type Profile = {
  name: string;
  alien: AlienId;
  photo: string;
};

export type GiftStatus = "pending" | "kept" | "donated";

export type SentGift = {
  personId: string;
  itemId: string;
  status: GiftStatus;
  reason: string;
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

function isStatus(value: unknown): value is GiftStatus {
  return value === "pending" || value === "kept" || value === "donated";
}

export function loadSent(): SentGift[] {
  try {
    const raw = localStorage.getItem(SENT_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((gift) => {
      if (!gift || typeof gift !== "object") return [];
      const item = gift as Partial<SentGift>;
      if (typeof item.personId !== "string" || typeof item.itemId !== "string") {
        return [];
      }
      return [
        {
          personId: item.personId,
          itemId: item.itemId,
          status: isStatus(item.status) ? item.status : "pending",
          reason: typeof item.reason === "string" ? item.reason.slice(0, 160) : "",
        },
      ];
    });
  } catch {
    return [];
  }
}

export function saveSent(gifts: SentGift[]) {
  const kept: SentGift[] = [];
  const seen = new Set<string>();
  for (const gift of gifts) {
    const key = `${gift.personId}:${gift.itemId}`;
    if (seen.has(key)) continue;
    if (kept.filter((item) => item.personId === gift.personId).length >= 3) continue;
    seen.add(key);
    kept.push(gift);
  }
  localStorage.setItem(SENT_KEY, JSON.stringify(kept));
}
