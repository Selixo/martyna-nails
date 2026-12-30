export type ServiceCategoryId = "manicure" | "przedluzanie" | "zele-hybrydy" | "zdobienia";

export type Service = {
  id: string;
  categoryId: ServiceCategoryId;
  name: string;
  price: number | null;
  priceFrom?: boolean;
  addOn?: boolean;
  durationMin?: number;
};

export type ServiceCategory = {
  id: ServiceCategoryId;
  label: string;
  kicker: string;
  canDesign: boolean;
};

export const serviceCategories: readonly ServiceCategory[] = [
  { id: "manicure", label: "Manicure", kicker: "Dłonie w formie", canDesign: true },
  { id: "przedluzanie", label: "Przedłużanie", kicker: "Długość i kształt", canDesign: true },
  { id: "zele-hybrydy", label: "Żele & Hybrydy", kicker: "Najczęściej wybierane", canDesign: true },
  { id: "zdobienia", label: "Zdobienia", kicker: "Detale", canDesign: false },
];

export const services: readonly Service[] = [
  {
    id: "manicure-klasyczny",
    categoryId: "manicure",
    name: "Manicure klasyczny",
    price: 60,
    priceFrom: true,
  },
  {
    id: "manicure-lakier",
    categoryId: "manicure",
    name: "Manicure z malowaniem lakierem",
    price: 70,
    priceFrom: true,
  },
  {
    id: "manicure-hybryda",
    categoryId: "manicure",
    name: "Manicure z hybrydą",
    price: 110,
    priceFrom: true,
  },
  {
    id: "sciaganie-hybrydy",
    categoryId: "manicure",
    name: "Ściąganie hybrydy",
    price: 40,
    priceFrom: true,
    addOn: true,
  },
  {
    id: "przedluzanie-zel",
    categoryId: "przedluzanie",
    name: "Przedłużanie żelem",
    price: 180,
    priceFrom: true,
  },
  {
    id: "przedluzanie-tipsy",
    categoryId: "przedluzanie",
    name: "Przedłużanie na tipsach",
    price: 160,
    priceFrom: true,
  },
  {
    id: "rekonstrukcja",
    categoryId: "przedluzanie",
    name: "Rekonstrukcja / korekta",
    price: 130,
    priceFrom: true,
  },
  {
    id: "sciaganie-zelu",
    categoryId: "przedluzanie",
    name: "Ściąganie żelu / tipsów",
    price: 50,
    priceFrom: true,
    addOn: true,
  },
  {
    id: "zel-naturalna",
    categoryId: "zele-hybrydy",
    name: "Żel na naturalną płytkę",
    price: 140,
    priceFrom: true,
  },
  {
    id: "hybryda",
    categoryId: "zele-hybrydy",
    name: "Hybryda klasyczna",
    price: 100,
    priceFrom: true,
  },
  {
    id: "hybryda-zdobienie",
    categoryId: "zele-hybrydy",
    name: "Hybryda ze zdobieniem",
    price: 120,
    priceFrom: true,
  },
  {
    id: "naprawa",
    categoryId: "zele-hybrydy",
    name: "Naprawa pojedynczego paznokcia",
    price: 20,
    priceFrom: true,
    addOn: true,
  },
  {
    id: "zdobienie-proste",
    categoryId: "zdobienia",
    name: "Zdobienie proste (1–2 palce)",
    price: 20,
    priceFrom: true,
  },
  {
    id: "zdobienie-kompleksowe",
    categoryId: "zdobienia",
    name: "Zdobienie kompleksowe",
    price: null,
  },
  {
    id: "efekty",
    categoryId: "zdobienia",
    name: "Pyłek / folia / efekt chrome",
    price: 15,
    priceFrom: true,
  },
  {
    id: "kamyczki",
    categoryId: "zdobienia",
    name: "Kamyczki, naklejki",
    price: 10,
    priceFrom: true,
  },
];

export const priceNote =
  "Podane ceny są cenami wyjściowymi. Ostateczna wycena ustalana jest indywidualnie i zależy od stanu płytki, długości paznokci oraz złożoności wybranego zdobienia.";
