export type ListingType = "hotel" | "tour";

export type Listing = {
  id: string;
  type: ListingType;
  title: string;
  location: string;
  price: number;
  rating: number;
  features: string[];
};

export const listings: Listing[] = [
  { id: "h1", type: "hotel", title: "Đà Nẵng Beach Hotel", location: "Đà Nẵng", price: 120, rating: 4.6, features: ["Breakfast", "Near beach", "Free cancellation"] },
  { id: "h2", type: "hotel", title: "Đà Lạt Cozy Homestay", location: "Đà Lạt", price: 55, rating: 4.4, features: ["Free cancellation"] },
  { id: "t1", type: "tour", title: "Bangkok Street Food Tour", location: "Bangkok", price: 35, rating: 4.8, features: ["Best seller", "Free cancellation"] },
  { id: "t2", type: "tour", title: "Phú Quốc Island Hopping", location: "Phú Quốc", price: 80, rating: 4.7, features: ["Best seller"] },
  { id: "h3", type: "hotel", title: "Phú Quốc Sunset Resort", location: "Phú Quốc", price: 240, rating: 4.9, features: ["Breakfast", "Near beach"] },
];
