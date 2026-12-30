export type Review = {
  id: string;
  author: string;
  text: string;
  date: string;
  service?: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  source: "google" | "instagram" | "booksy" | "salon";
};

export const reviews: readonly Review[] = [];
