export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
};

export const reviewsById: Record<string, Review[]> = {
  h1: [
    { id: "r1", name: "Linh", rating: 4.6, comment: "View biển đẹp, staff thân thiện." },
    { id: "r2", name: "Minh", rating: 4.7, comment: "Ăn sáng ổn, phòng sạch." },
  ],
  t1: [
    { id: "r3", name: "Hà", rating: 4.9, comment: "Đồ ăn ngon, guide vui." },
  ],
};

export const imagesById: Record<string, string[]> = {
  h1: ["1", "2", "3", "4"],
  h2: ["1", "2", "3"],
  h3: ["1", "2", "3", "4"],
  t1: ["1", "2", "3"],
  t2: ["1", "2", "3", "4"],
};
