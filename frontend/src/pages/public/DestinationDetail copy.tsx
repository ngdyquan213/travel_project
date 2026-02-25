import React from "react";
import { Link, useParams } from "react-router-dom";
import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import { destinations } from "../../data/mock";

type Highlight = { title: string; desc: string };
type ItineraryItem = { day: string; title: string; desc: string };
type Review = { name: string; rating: number; text: string };
type PracticalInfo = { howToGo: string; bestTime: string; tips: string };

type Destination = {
  slug?: string;
  id?: string;
  code?: string;
  name: string;

  country?: string;
  location?: string;
  tagline?: string;
  subtitle?: string;

  heroImage?: string;
  image?: string;

  rating?: number;
  bestTime?: string;
  duration?: string;
  budget?: string;
  transport?: string;

  overview?: string;
  description?: string;

  highlights?: Highlight[];
  experiences?: Highlight[];

  gallery?: string[];
  itinerary?: ItineraryItem[];
  practical?: PracticalInfo;
  tips?: string;
  reviews?: Review[];
};

function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

function SectionNav({ items }: { items: Array<{ href: string; label: string }> }) {
  return (
    <div className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="container page py-3 flex gap-2 overflow-x-auto">
        {items.map((it) => (
          <a
            key={it.href}
            href={it.href}
            className={cn(
              "px-3 py-2 rounded-full border border-slate-200",
              "text-sm whitespace-nowrap hover:bg-slate-50"
            )}
          >
            {it.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

function Stars({ rating = 4.6 }: { rating?: number }) {
  const r = Math.max(0, Math.min(5, rating));
  const full = Math.floor(r);
  const half = r - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="inline-flex items-center gap-1">
      <span className="text-amber-500">
        {"★".repeat(full)}
        {half ? "★" : ""}
      </span>
      <span className="text-slate-300">{"★".repeat(empty)}</span>
      <span className="text-sm text-slate-600 ml-1">{r.toFixed(1)}</span>
    </div>
  );
}

export default function DestinationDetail(): JSX.Element {
  const { slug: slugRaw } = useParams<{ slug: string }>();
  const slug = decodeURIComponent(slugRaw ?? "").trim().toLowerCase();

  const list = destinations as unknown as Destination[];

  // Match mạnh: slug/id/code/name đều được
  const d = list.find((x) => {
    const s1 = String(x.slug ?? "").trim().toLowerCase();
    const s2 = String(x.id ?? "").trim().toLowerCase();
    const s3 = String(x.code ?? "").trim().toLowerCase();
    const s4 = String(x.name ?? "").trim().toLowerCase();
    return slug === s1 || slug === s2 || slug === s3 || slug === s4;
  });

  if (!d) {
    return (
      <main className="container page py-12">
        <h1 className="text-2xl font-bold">Không tìm thấy điểm đến</h1>
        <p className="mt-2 text-slate-600">
          URL slug: <span className="font-mono">{slugRaw ?? "undefined"}</span>
        </p>
        <p className="mt-2 text-slate-600">
          Available keys:{" "}
          <span className="font-mono">
            {list.map((x) => x.slug ?? x.id ?? x.code ?? x.name).join(", ")}
          </span>
        </p>
        <Link to="/destinations" className="inline-block mt-6 underline">
          ← Quay lại Destinations
        </Link>
      </main>
    );
  }

  // ===== fallback để luôn render đủ layout =====
  const heroImage = d.heroImage || d.image || "https://picsum.photos/1600/900?blur=1";
  const subtitle =
    d.subtitle || d.tagline || "Khám phá trải nghiệm, lịch trình gợi ý và các thông tin cần biết.";
  const overview =
    d.overview || d.description || d.tagline || "Chưa có mô tả chi tiết cho điểm đến này.";

  const quick = {
    location: d.location || d.country || "—",
    bestTime: d.bestTime || "Quanh năm (tuỳ thời tiết)",
    duration: d.duration || "2–4 ngày",
    budget: d.budget || "Tiết kiệm → Cao cấp",
    rating: typeof d.rating === "number" ? d.rating : 4.6,
  };

  const highlights: Highlight[] =
    d.highlights ||
    d.experiences ||
    [
      { title: "Cảnh đẹp nổi bật", desc: "Gợi ý các điểm check-in đáng thử và khung cảnh ấn tượng." },
      { title: "Ẩm thực địa phương", desc: "Những món ngon đặc trưng và nơi nên ghé." },
      { title: "Hoạt động trải nghiệm", desc: "Các hoạt động phù hợp lịch trình ngắn hoặc dài ngày." },
    ];

  const gallery: string[] =
    d.gallery ||
    [
      heroImage,
      "https://picsum.photos/1200/800?random=21",
      "https://picsum.photos/1200/800?random=22",
      "https://picsum.photos/1200/800?random=23",
      "https://picsum.photos/1200/800?random=24",
      "https://picsum.photos/1200/800?random=25",
    ];

  const itinerary: ItineraryItem[] =
    d.itinerary ||
    [
      { day: "Day 1", title: "Khám phá trung tâm", desc: "Nhận phòng, dạo phố, ăn uống, tham quan điểm nổi bật." },
      { day: "Day 2", title: "Thiên nhiên & trải nghiệm", desc: "Đi biển/núi/đảo tuỳ điểm đến; chiều chill nhẹ." },
      { day: "Day 3", title: "Mua sắm & thư giãn", desc: "Chợ địa phương, quán cà phê, chuẩn bị về." },
    ];

  const practical: PracticalInfo =
    d.practical || {
      howToGo: d.transport || "Máy bay / tàu / xe (tuỳ điểm đến)",
      bestTime: quick.bestTime,
      tips:
        d.tips ||
        "Đi sớm để tránh đông; chuẩn bị đồ phù hợp thời tiết; đặt trước nếu đi mùa cao điểm.",
    };

  const reviews: Review[] =
    d.reviews ||
    [
      { name: "Minh", rating: 5, text: "Rất đáng đi! Nhiều điểm đẹp và đồ ăn ngon." },
      { name: "Hà", rating: 4, text: "Trải nghiệm ổn, nên lên lịch trước để đi được nhiều nơi." },
    ];

  const related = list.filter((x) => x !== d).slice(0, 3);

  const sections = [
    { href: "#overview", label: "Overview" },
    { href: "#highlights", label: "Highlights" },
    { href: "#gallery", label: "Gallery" },
    { href: "#itinerary", label: "Itinerary" },
    { href: "#practical", label: "Practical info" },
    { href: "#reviews", label: "Reviews" },
    { href: "#related", label: "Related" },
  ];

  const handleBook = () => alert(`Book tour: ${d.name}`);

  return (
    <main>
      {/* HERO */}
      <section
        className="relative"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(2,6,23,.60), rgba(2,6,23,.25)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container page py-14">
          <div className="max-w-3xl">
            <Link to="/destinations" className="inline-flex items-center gap-2 text-white/90 hover:text-white">
              ← Back to Destinations
            </Link>

            <h1 className="mt-4 text-white text-4xl sm:text-5xl font-extrabold leading-tight">{d.name}</h1>
            <p className="mt-3 text-white/90 text-base sm:text-lg">{subtitle}</p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <ButtonComponent type="button" className="button-class h-11! w-full! sm:w-52!" onClick={handleBook}>
                <span className="p-16-semibold text-white">Book tour</span>
              </ButtonComponent>
              <a href="#overview" className="w-full sm:w-52">
                <ButtonComponent type="button" className="button-class h-11! w-full!">
                  <span className="p-16-semibold text-white">Explore</span>
                </ButtonComponent>
              </a>
            </div>

            {/* QUICK INFO */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
              <Pill label="Location" value={quick.location} />
              <Pill label="Best time" value={quick.bestTime} />
              <Pill label="Duration" value={quick.duration} />
              <Pill label="Budget" value={quick.budget} />
              <div className="rounded-xl border border-slate-200 bg-white px-3 py-2">
                <div className="text-xs text-slate-500">Rating</div>
                <div className="mt-0.5">
                  <Stars rating={quick.rating} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionNav items={sections} />

      {/* OVERVIEW + MAP */}
      <section id="overview" className="container page py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">{overview}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold">Map</div>
              <div className="mt-3 aspect-[16/10] rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
                Map placeholder
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section id="highlights" className="container page py-10">
        <h2 className="text-2xl font-bold">Top experiences</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((h, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-lg font-semibold">{h.title}</div>
              <p className="mt-2 text-slate-600">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="container page py-10">
        <h2 className="text-2xl font-bold">Gallery</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.slice(0, 6).map((src, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img src={src} alt={`${d.name} ${idx + 1}`} className="h-40 md:h-52 w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ITINERARY */}
      <section id="itinerary" className="container page py-10">
        <h2 className="text-2xl font-bold">Suggested itinerary</h2>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {itinerary.map((it, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="text-xs font-semibold text-slate-500">{it.day}</div>
              <div className="mt-1 text-lg font-semibold">{it.title}</div>
              <p className="mt-2 text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRACTICAL */}
      <section id="practical" className="container page py-10">
        <h2 className="text-2xl font-bold">Practical information</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="font-semibold">How to go</div>
            <p className="mt-2 text-slate-600">{practical.howToGo}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="font-semibold">Best time</div>
            <p className="mt-2 text-slate-600">{practical.bestTime}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="font-semibold">Tips</div>
            <p className="mt-2 text-slate-600">{practical.tips}</p>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="container page py-10">
        <h2 className="text-2xl font-bold">Reviews</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((r, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="font-semibold">{r.name}</div>
                <Stars rating={r.rating} />
              </div>
              <p className="mt-2 text-slate-600">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED */}
      <section id="related" className="container page py-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Related destinations</h2>
          <Link to="/destinations" className="text-sm underline text-slate-700">View all</Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {related.map((x, idx) => {
            const key = x.slug || x.id || x.code || `${x.name}-${idx}`;
            const to = x.slug ? `/destinations/${x.slug}` : `/destinations/${encodeURIComponent(x.name)}`;
            return (
              <Link key={key} to={to} className="rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-sm transition">
                <div className="text-lg font-semibold">{x.name}</div>
                <div className="mt-1 text-sm text-slate-500">{x.country}</div>
                <p className="mt-2 text-slate-600">{x.tagline}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container page pb-14">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-2xl font-extrabold">Ready to explore {d.name}?</div>
            <div className="text-slate-600 mt-1">Book your plan or start building your itinerary now.</div>
          </div>

          <ButtonComponent type="button" className="button-class h-11! w-full! sm:w-52!" onClick={handleBook}>
            <span className="p-16-semibold text-white">Book now</span>
          </ButtonComponent>
        </div>
      </section>

      {/* STICKY CTA MOBILE */}
      <div className="fixed bottom-4 left-0 right-0 z-50 sm:hidden">
        <div className="container page">
          <ButtonComponent type="button" className="button-class h-12! w-full!" onClick={handleBook}>
            <span className="p-16-semibold text-white">Book {d.name}</span>
          </ButtonComponent>
        </div>
      </div>
    </main>
  );
}
