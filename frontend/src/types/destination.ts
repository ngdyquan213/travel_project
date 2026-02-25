// src/types/destination.ts
export type PriceLevel = "budget" | "mid" | "luxury";
export type Region = "Asia" | "Europe" | "Oceania" | "America" | "Africa";
export type DestinationType = "beach" | "nature" | "city" | "culture";

export interface Destination {
  id: string;
  title: string;
  country: string;
  region: Region;
  type: DestinationType;
  rating: number;       // 0-5
  activities: number;   // integer
  priceLevel: PriceLevel;
  image: string;
}
