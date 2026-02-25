export type Destination = {
  slug: string;
  name: string;
  country: string;
  tagline: string;
};

export const destinations: Destination[] = [
  { slug: "da-nang", name: "Đà Nẵng", country: "Việt Nam", tagline: "Biển đẹp, đồ ăn ngon, đi lại tiện." },
  { slug: "da-lat", name: "Đà Lạt", country: "Việt Nam", tagline: "Thành phố sương mù, chill nhẹ." },
  { slug: "phu-quoc", name: "Phú Quốc", country: "Việt Nam", tagline: "Resort, hoàng hôn, biển trong." },
  { slug: "bangkok", name: "Bangkok", country: "Thailand", tagline: "Ẩm thực đường phố và shopping." },
];

// src/data/mock.ts
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;     // YYYY-MM-DD
  readTime: string; // "5 min"
  tags: string[];
  content: string;  // markdown-like text (mock)
};

export const blogPosts: BlogPost[] = [
  {
    slug: "da-nang-3-ngay-2-dem-lich-trinh-gon-ma-da",
    title: "Đà Nẵng 3 ngày 2 đêm: lịch trình gọn mà đã",
    excerpt:
      "Lịch trình mẫu + điểm ăn chơi + tips di chuyển để đi Đà Nẵng lần đầu không bị bỡ ngỡ.",
    image:
      "https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2200&auto=format&fit=crop",
    date: "2026-01-15",
    readTime: "6 min",
    tags: ["itinerary", "vietnam", "tips"],
    content: `
## Tổng quan
Đà Nẵng là lựa chọn “dễ đi – dễ chill”. Nếu bạn đi lần đầu, lịch trình 3N2Đ là vừa đẹp.

## Ngày 1: Thành phố + biển
- Check-in khách sạn, nghỉ nhẹ.
- Chiều: biển Mỹ Khê, ngắm hoàng hôn.
- Tối: cầu Rồng / cầu Tình Yêu, ăn hải sản.

## Ngày 2: Bà Nà / Núi
- Đi sớm để tránh đông.
- Tối về: cafe view sông Hàn.

## Ngày 3: Sơn Trà + mua quà
- Bán đảo Sơn Trà, chùa Linh Ứng.
- Mua quà: chả bò, mực rim, bánh khô mè.

## Tips nhanh
- Nên thuê xe máy nếu đi nhóm 2.
- Mang áo khoác mỏng (tối gió).
`,
  },

  {
    slug: "phu-quoc-chon-bai-bien-dep-va-lich-trinh-chill",
    title: "Phú Quốc: chọn bãi biển đẹp & lịch trình chill",
    excerpt:
      "Tổng hợp bãi biển đáng đi + gợi ý lịch trình 4N3Đ cực nhẹ nhàng cho hội thích nghỉ dưỡng.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2200&auto=format&fit=crop",
    date: "2026-01-22",
    readTime: "7 min",
    tags: ["beach", "vietnam", "itinerary"],
    content: `
## Bãi biển nên đi
- Bãi Sao: nước xanh, cát mịn.
- Bãi Kem: yên tĩnh, hợp nghỉ dưỡng.
- Sunset Sanato: hoàng hôn “đỉnh”.

## Lịch trình 4N3Đ
- Ngày 1: check-in + chợ đêm.
- Ngày 2: biển + cafe view.
- Ngày 3: tour đảo (Hòn Móng Tay / Gầm Ghì).
- Ngày 4: mua quà + về.

## Tips
- Nếu đi tour đảo, chọn ngày biển êm.
- Mang kem chống nắng + áo khoác chống gió.
`,
  },

  {
    slug: "da-lat-2-ngay-1-dem-an-choi-het-nuoc-cham",
    title: "Đà Lạt 2 ngày 1 đêm: ăn chơi hết nước chấm",
    excerpt:
      "Đi Đà Lạt ngắn ngày vẫn chill được: checklist quán cafe, điểm săn mây và ăn uống.",
    image:
      "https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-02",
    readTime: "5 min",
    tags: ["vietnam", "food", "tips"],
    content: `
## Ngày 1
- Sáng: check-in + cafe trung tâm.
- Chiều: hồ Tuyền Lâm / thiền viện Trúc Lâm.
- Tối: lẩu gà lá é / nướng.

## Ngày 2
- Săn mây (đi sớm).
- Mua quà: mứt, trà, atiso.

## Tips
- Đem áo ấm vì tối lạnh.
- Nếu săn mây: canh thời tiết, đi trước 5h30.
`,
  },

  {
    slug: "bangkok-food-tour-nguoi-moi-di-nen-an-gi",
    title: "Bangkok Food Tour: người mới đi nên ăn gì?",
    excerpt:
      "Street food Bangkok không thiếu, nhưng nên bắt đầu từ đâu? Đây là list món dễ ăn + khu nên đi.",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-10",
    readTime: "6 min",
    tags: ["food", "asia", "tips"],
    content: `
## Món nên thử
- Pad Thai
- Mango Sticky Rice
- Tom Yum
- Grilled Pork Skewers

## Khu nên đi
- Chinatown (Yaowarat)
- Chatuchak (cuối tuần)

## Tips
- Đổi tiền lẻ sẵn.
- Mang khăn giấy/khăn ướt.
`,
  },

  {
    slug: "barcelona-1-ngay-di-dau-cho-dep",
    title: "Barcelona 1 ngày: đi đâu cho đẹp (và không vội)?",
    excerpt:
      "Gợi ý lịch trình 1 ngày Barcelona theo kiểu đi bộ nhẹ nhàng + check-in kiến trúc.",
    image:
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-14",
    readTime: "6 min",
    tags: ["europe", "itinerary", "city"],
    content: `
## Sáng
- Gothic Quarter
- La Rambla (đi sớm)

## Chiều
- Sagrada Família
- Park Güell (hoàng hôn)

## Tips
- Đặt vé online để khỏi xếp hàng.
`,
  },

  {
    slug: "london-mua-nao-dep-nhat-va-checklist-di-lai",
    title: "London mùa nào đẹp nhất? + checklist đi lại",
    excerpt:
      "London có nhiều vibe theo mùa. Bài này giúp bạn chọn thời điểm và chuẩn bị đi lại dễ dàng.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-18",
    readTime: "7 min",
    tags: ["europe", "tips", "city"],
    content: `
## Mùa đẹp
- Spring: trời dễ chịu, ít mưa hơn.
- Autumn: lá vàng cực đẹp.

## Đi lại
- Oyster / contactless
- Tránh giờ cao điểm (8-9h / 17-18h)

## Tips
- Mang áo mưa gấp.
`,
  },

  {
    slug: "japan-first-timer-5-loi-sai-hay-gap",
    title: "Japan First-timer: 5 lỗi sai hay gặp (và cách tránh)",
    excerpt:
      "Đi Nhật lần đầu dễ “vỡ kế hoạch” vì mấy lỗi cơ bản. Đọc trước để đi mượt hơn nhé.",
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-22",
    readTime: "8 min",
    tags: ["asia", "tips", "culture"],
    content: `
## 5 lỗi hay gặp
1) Không đặt vé sớm (JR/attractions).
2) Lịch trình dày đặc, di chuyển mệt.
3) Không chuẩn bị sim/eSIM.
4) Đổi tiền quá ít.
5) Bỏ qua các quy tắc cơ bản nơi công cộng.

## Tips
- Chừa 20-30% thời gian “buffer”.
`,
  },

  {
    slug: "italy-rome-florence-venice-di-sao-cho-hop-ly",
    title: "Italy: Rome – Florence – Venice đi sao cho hợp lý?",
    excerpt:
      "Gợi ý tuyến đi Ý classic + cách chia ngày hợp lý để không bị chạy show.",
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=2200&auto=format&fit=crop",
    date: "2026-02-26",
    readTime: "7 min",
    tags: ["europe", "itinerary", "culture"],
    content: `
## Tuyến đi gợi ý
- Rome (2-3 ngày)
- Florence (2 ngày)
- Venice (1-2 ngày)

## Tips
- Đặt vé museum/colosseum sớm.
- Đi tàu giữa các thành phố cho tiện.
`,
  },

  {
    slug: "australia-roadtrip-7-ngay-goi-y",
    title: "Australia Roadtrip 7 ngày: gợi ý cung đường dễ đi",
    excerpt:
      "Roadtrip Úc cực đã nếu bạn lên plan hợp lý. Đây là cung đường gợi ý + checklist chuẩn bị.",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad89?q=80&w=2200&auto=format&fit=crop",
    date: "2026-03-01",
    readTime: "8 min",
    tags: ["oceania", "nature", "itinerary"],
    content: `
## Gợi ý 7 ngày
- Day 1-2: Sydney
- Day 3-4: Blue Mountains
- Day 5-7: Coastal drive

## Checklist
- Bằng lái (đúng yêu cầu)
- Bảo hiểm
- Sim data / maps offline
`,
  },
];
