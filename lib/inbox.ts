export type InboxStatus = "waiting" | "kept" | "donated";

export type InboxGift = {
  id: string;
  from: string;
  brand: string;
  name: string;
  color: string;
  size: string;
  status: InboxStatus;
  reason: string;
  url: string;
};

const INBOX_KEY = "4me-inbox-2";

export const DONATE_REASONS = [
  "Not my fit",
  "Wrong color",
  "Too loud",
  "Not my style",
] as const;

const SEEDED: InboxGift[] = [
  {
    id: "from-mira-stole",
    from: "Mira",
    brand: "Uniqlo",
    name: "AIRism Cotton T-Shirt",
    color: "White",
    size: "S",
    status: "waiting",
    reason: "",
    url: "https://www.uniqlo.com/us/en/products/E436738-000/00",
  },
  {
    id: "from-jonah-oxford",
    from: "Jonah",
    brand: "Uniqlo",
    name: "Merino Crew Neck Sweater",
    color: "Blue",
    size: "M",
    status: "waiting",
    reason: "",
    url: "https://www.uniqlo.com/us/en/products/E469395-000/00",
  },
  {
    id: "from-ade-polo",
    from: "Ade",
    brand: "Uniqlo",
    name: "Striped T-Shirt",
    color: "Navy",
    size: "M",
    status: "donated",
    reason: "Too loud",
    url: "https://www.uniqlo.com/us/en/products/E467273-000/00",
  },
];

function isStatus(value: unknown): value is InboxStatus {
  return value === "waiting" || value === "kept" || value === "donated";
}

function write(gifts: InboxGift[]) {
  localStorage.setItem(INBOX_KEY, JSON.stringify(gifts));
  window.dispatchEvent(new Event("4me-inbox"));
}

export function loadInbox(): InboxGift[] {
  try {
    const raw = localStorage.getItem(INBOX_KEY);
    if (!raw) {
      write(SEEDED);
      return SEEDED;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return SEEDED;
    return parsed.flatMap((gift) => {
      if (!gift || typeof gift !== "object") return [];
      const item = gift as Partial<InboxGift>;
      if (
        typeof item.id !== "string" ||
        typeof item.from !== "string" ||
        typeof item.name !== "string"
      ) {
        return [];
      }
      return [
        {
          id: item.id,
          from: item.from,
          brand: typeof item.brand === "string" ? item.brand : "",
          name: item.name,
          color: typeof item.color === "string" ? item.color : "",
          size: typeof item.size === "string" ? item.size : "",
          status: isStatus(item.status) ? item.status : "waiting",
          reason: typeof item.reason === "string" ? item.reason.slice(0, 160) : "",
          url: typeof item.url === "string" ? item.url : "",
        },
      ];
    });
  } catch {
    return SEEDED;
  }
}

export function countWaiting() {
  return loadInbox().filter((gift) => gift.status === "waiting").length;
}

function update(id: string, next: Partial<InboxGift>) {
  const gifts = loadInbox().map((gift) =>
    gift.id === id ? { ...gift, ...next } : gift,
  );
  write(gifts);
  return gifts;
}

export function keepGift(id: string) {
  return update(id, { status: "kept", reason: "" });
}

export function donateGift(id: string, reason: string, note: string) {
  const extra = note.trim();
  const text = extra ? `${reason}. ${extra}` : reason;
  return update(id, { status: "donated", reason: text.slice(0, 160) });
}
