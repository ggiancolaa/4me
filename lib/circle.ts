import type { AlienId } from "./play";

export type ClosetItem = {
  id: string;
  brand: string;
  name: string;
  color: string;
  size: string;
  note: string;
  url: string;
};

export type Person = {
  id: string;
  name: string;
  alien: AlienId;
  place: string;
  x: number;
  y: number;
  items: ClosetItem[];
};

export const people: Person[] = [
  {
    id: "mira",
    name: "Mira",
    alien: "moss",
    place: "North path",
    x: 24,
    y: 20,
    items: [
      {
        id: "mira-tee",
        brand: "Uniqlo",
        name: "AIRism Cotton Crew Neck Short-Sleeve T-Shirt",
        color: "White",
        size: "S",
        note: "Soft, and it disappears under a shirt.",
        url: "https://www.uniqlo.com/us/en/products/E436738-000/00",
      },
      {
        id: "mira-merino",
        brand: "Uniqlo",
        name: "Extra Fine Merino Crew Neck Long-Sleeve Sweater",
        color: "Blue",
        size: "S",
        note: "Warm without looking dressed up.",
        url: "https://www.uniqlo.com/us/en/products/E450509-001/00",
      },
      {
        id: "mira-gray",
        brand: "Uniqlo",
        name: "Extra Fine Merino Crew Neck Sweater",
        color: "Gray",
        size: "M",
        note: "The one I actually reach for.",
        url: "https://www.uniqlo.com/us/en/products/E428855-000/00",
      },
    ],
  },
  {
    id: "jonah",
    name: "Jonah",
    alien: "sea",
    place: "East bench",
    x: 74,
    y: 28,
    items: [
      {
        id: "jonah-abc",
        brand: "Lululemon",
        name: "ABC Classic-Fit 5 Pocket Pant 32L",
        color: "Khaki",
        size: "32",
        note: "Moves, and it still looks like a trouser.",
        url: "https://shop.lululemon.com/p/abc-pant-classic-32/d4mf2y9u3a",
      },
      {
        id: "jonah-tee",
        brand: "Uniqlo",
        name: "AIRism Cotton Crew Neck Short-Sleeve T-Shirt",
        color: "Gray",
        size: "M",
        note: "Plain on purpose.",
        url: "https://www.uniqlo.com/us/en/products/E447683-000/00",
      },
      {
        id: "jonah-merino",
        brand: "Uniqlo",
        name: "Merino Crew Neck Sweater",
        color: "Blue",
        size: "M",
        note: "The blue is quiet.",
        url: "https://www.uniqlo.com/us/en/products/E469395-000/00",
      },
    ],
  },
  {
    id: "noor",
    name: "Noor",
    alien: "dusk",
    place: "The orchard",
    x: 28,
    y: 48,
    items: [
      {
        id: "noor-navy",
        brand: "Uniqlo",
        name: "AIRism Cotton T-Shirt",
        color: "Navy",
        size: "M",
        note: "Navy, not black.",
        url: "https://www.uniqlo.com/us/en/products/E474244-000/00",
      },
      {
        id: "noor-abc",
        brand: "Lululemon",
        name: "ABC Classic-Fit 5 Pocket Pant 30L",
        color: "Khaki",
        size: "30",
        note: "The stretch is the point.",
        url: "https://shop.lululemon.com/p/abc-pant-classic-30/uapv0nu4sj",
      },
      {
        id: "noor-wool",
        brand: "Uniqlo",
        name: "Extra Fine Merino Crew Neck Long-Sleeve Sweater",
        color: "Gray",
        size: "L",
        note: "Light enough for the office.",
        url: "https://www.uniqlo.com/us/en/products/E429066-000/00",
      },
    ],
  },
  {
    id: "ade",
    name: "Ade",
    alien: "clay",
    place: "South steps",
    x: 70,
    y: 62,
    items: [
      {
        id: "ade-stripe",
        brand: "Uniqlo",
        name: "AIRism Cotton T-Shirt, Striped",
        color: "Black",
        size: "M",
        note: "A little graphic, still easy.",
        url: "https://www.uniqlo.com/us/en/products/E467273-000/00",
      },
      {
        id: "ade-abc",
        brand: "Lululemon",
        name: "ABC Classic-Fit 5 Pocket Pant 34L",
        color: "Oakwood",
        size: "34",
        note: "Long enough.",
        url: "https://shop.lululemon.com/p/abc-pant-classic-34/gvnwfgvub5",
      },
      {
        id: "ade-wool",
        brand: "Uniqlo",
        name: "Extra Fine Merino Crew Neck Long-Sleeve Sweater",
        color: "Blue",
        size: "S",
        note: "Same wool, easier wash.",
        url: "https://www.uniqlo.com/us/en/products/E450535-001/00",
      },
    ],
  },
  {
    id: "ellis",
    name: "Ellis",
    alien: "ink",
    place: "West gate",
    x: 52,
    y: 80,
    items: [
      {
        id: "ellis-oxford",
        brand: "Uniqlo",
        name: "Oxford Slim-Fit Long-Sleeve Shirt",
        color: "Blue",
        size: "M",
        note: "Crisp, and it softens after a wash.",
        url: "https://www.uniqlo.com/us/en/products/E455565-000/00",
      },
      {
        id: "ellis-abc",
        brand: "Lululemon",
        name: "ABC Slim-Fit Trouser 30L",
        color: "Black",
        size: "30",
        note: "Understated colour and stretchy material.",
        url: "https://shop.lululemon.com/en-ca/p/abc-slim-trouser-32/gotdvnzf82?color=79840&sz=30&fp=1",
      },
      {
        id: "ellis-crew",
        brand: "Uniqlo",
        name: "Supima Cotton Crew Neck Short-Sleeve T-Shirt",
        color: "White",
        size: "M",
        note: "The plain one.",
        url: "https://www.uniqlo.com/us/en/products/E422992-000/00",
      },
    ],
  },
  {
    id: "hana",
    name: "Hana",
    alien: "sand",
    place: "The ridge",
    x: 18,
    y: 72,
    items: [
      {
        id: "hana-knit",
        brand: "Uniqlo",
        name: "Extra Fine Merino Crew Neck Sweater",
        color: "Brown",
        size: "S",
        note: "Warm, and it is not bulky.",
        url: "https://www.uniqlo.com/us/en/products/E459619-000/00",
      },
      {
        id: "hana-wide",
        brand: "Uniqlo",
        name: "Wide Straight Trousers",
        color: "Beige",
        size: "S",
        note: "Easy through the day.",
        url: "https://www.uniqlo.com/us/en/products/E465186-000/00",
      },
      {
        id: "hana-tee",
        brand: "Uniqlo",
        name: "AIRism Cotton Crew Neck Short-Sleeve T-Shirt",
        color: "Pink",
        size: "S",
        note: "Light colour, still quiet.",
        url: "https://www.uniqlo.com/us/en/products/E436738-000/00",
      },
    ],
  },
];

export function findPerson(id: string): Person | undefined {
  return people.find((person) => person.id === id);
}
