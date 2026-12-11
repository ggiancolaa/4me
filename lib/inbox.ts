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
};

const INBOX_KEY = "4me-inbox";

const SEEDED: InboxGift[] = [
  {
    id: "from-mira-stole",
    from: "Mira",
    brand: "Uniqlo",
    name: "Cashmere Stole",
    color: "Blue",
    size: "One",
    status: "waiting",
    reason: "",
  },
  {
    id: "from-ade-polo",
    from: "Ade",
    brand: "Uniqlo",
    name: "Striped Polo Shirt",
    color: "Navy",
    size: "M",
    status: "donated",
    reason: "A little louder than I wear.",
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

export function donateGift(id: string, reason: string) {
  return update(id, { status: "donated", reason: reason.trim().slice(0, 160) });
}
