// src/pages/DestinationDetailPage.tsx
import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { DESTINATIONS } from "../../data/destinations";
import type { Destination } from "../../types/destination";

type Activity = {
  id: string;
  title: string;
  duration: string; // e.g. "3h", "Full day"
  priceFrom: number; // USD (mock)
  tag: "Must-do" | "Food" | "Nature" | "City" | "Culture";
  rating: number;
};

function clampRating(r: number): number {
  if (Number.isNaN(r)) return 0;
  return Math.max(0, Math.min(5, r));
}

function formatPriceUSD(n: number): string {
  const safe = Number.isFinite(n) ? n : 0;
  return `$${safe.toFixed(0)}`;
}

function priceLevelLabel(level: Destination["priceLevel"]): string {
  switch (level) {
    case "budget":
      return "Budget-friendly";
    case "mid":
      return "Mid-range";
    case "luxury":
      return "Luxury";
    default:
      return "Mid-range";
  }
}

function typeLabel(t: Destination["type"]): string {
  switch (t) {
    case "beach":
      return "Beach";
    case "nature":
      return "Nature";
    case "city":
      return "City";
    case "culture":
      return "Culture";
    default:
      return "Experience";
  }
}

function Chip({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: "slate" | "orange" | "emerald";
}): JSX.Element {
  const cls =
    tone === "orange"
      ? "bg-orange-50 text-orange-700 ring-orange-200"
      : tone === "emerald"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${cls}`}>
      {children}
    </span>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}): JSX.Element {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

function ActivityCard({ a }: { a: Activity }): JSX.Element {
  const r = clampRating(a.rating);
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-extrabold tracking-tight text-slate-900">
            {a.title}
          </div>
          <div className="mt-1 text-sm text-slate-600">
            ⏱ {a.duration} • ⭐ {r.toFixed(1)}
          </div>
        </div>
        <Chip tone="orange">{a.tag}</Chip>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-700">
          from{" "}
          <span className="text-slate-900 font-extrabold">
            {formatPriceUSD(a.priceFrom)}
          </span>
        </div>

        <button
          type="button"
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Add to plan
        </button>
      </div>
    </div>
  );
}

export default function DestinationDetailPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();

  const destination = useMemo<Destination | undefined>(() => {
    if (!id) return undefined;
    return DESTINATIONS.find((d) => d.id === id);
  }, [id]);

  const activities = useMemo<Activity[]>(() => {
    // mock theo type để nhìn “thật”
    const base: Activity[] = [
      {
        id: "a1",
        title: "City highlights & hidden spots",
        duration: "3h",
        priceFrom: 29,
        tag: "City",
        rating: 4.6,
      },
      {
        id: "a2",
        title: "Food tour with locals",
        duration: "2.5h",
        priceFrom: 35,
        tag: "Food",
        rating: 4.7,
      },
      {
        id: "a3",
        title: "Sunset viewpoint experience",
        duration: "2h",
        priceFrom: 19,
        tag: "Must-do",
        rating: 4.5,
      },
      {
        id: "a4",
        title: "Culture & museum pass day",
        duration: "Full day",
        priceFrom: 49,
        tag: "Culture",
        rating: 4.4,
      },
      {
        id: "a5",
        title: "Nature escape outside the city",
        duration: "Half day",
        priceFrom: 39,
        tag: "Nature",
        rating: 4.6,
      },
    ];

    // nếu muốn, bạn có thể customize theo destination?.type
    return base;
  }, []);

  const related = useMemo<Destination[]>(() => {
    if (!destination) return [];
    return DESTINATIONS.filter(
      (d) =>
        d.id !== destination.id &&
        (d.region === destination.region || d.type === destination.type)
    ).slice(0, 3);
  }, [destination]);
  console.log("URL id =", id, "all ids =", DESTINATIONS.map(d => d.id));


  if (!destination) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="text-xl font-extrabold text-slate-900">
              Destination not found
            </div>
            <p className="mt-2 text-slate-600">
              Không tìm thấy điểm đến. Hãy quay lại danh sách.
            </p>
            <Link
              to="/destinations"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Back to Destinations →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const r = clampRating(destination.rating);

  return (
    <main className="min-h-screen bg-slate-50 ">
      {/* Hero */}
      <section className="relative">
        <div className="h-[420px] w-full overflow-hidden">
          <img
            src={destination.image}
            alt={destination.title}
            className="h-full w-full object-cover"
          />
        </div>

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/10" />

        {/* content */}
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-white/85">
              <Link to="/" className="font-semibold hover:text-white">
                Home
              </Link>
              <span className="text-white/60">/</span>
              <Link to="/destinations" className="font-semibold hover:text-white">
                Destinations
              </Link>
              <span className="text-white/60">/</span>
              <span className="font-semibold text-white">{destination.title}</span>
            </div>

            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow">
                  {destination.title}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-white/90">
                  <Chip tone="emerald">⭐ {r.toFixed(1)}</Chip>
                  <Chip>{destination.region}</Chip>
                  <Chip>{typeLabel(destination.type)}</Chip>
                  <Chip tone="orange">{priceLevelLabel(destination.priceLevel)}</Chip>
                  <span className="ml-1 text-sm text-white/85">
                    • {destination.country} • {destination.activities} activities
                  </span>
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85">
                  Khám phá {destination.title} theo phong cách của bạn: chọn hoạt
                  động, xây itinerary, và bắt đầu chuyến đi một cách dễ dàng.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
                >
                  Create my trip
                </button>
                <button
                  type="button"
                  className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/15"
                >
                  Save to wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-8 space-y-6">
            {/* Quick stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard
                label="Rating"
                value={
                  <span>
                    {r.toFixed(1)}{" "}
                    <span className="text-sm font-bold text-slate-500">/ 5</span>
                  </span>
                }
              />
              <StatCard label="Activities" value={destination.activities} />
              <StatCard label="Style" value={typeLabel(destination.type)} />
            </div>

            {/* About */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                About this destination
              </h2>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Đây là phần mô tả chi tiết. Bạn có thể thay bằng dữ liệu từ API.
                Gợi ý: nói ngắn gọn 3–5 dòng về vibe, thời điểm đẹp nhất, và
                những điểm must-do.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Chip>Best time: Mar–Sep</Chip>
                <Chip>Travel style: Couples / Friends</Chip>
                <Chip tone="orange">Top pick</Chip>
              </div>
            </div>

            {/* Activities list */}
            <div>
              <div className="mb-3 flex items-end justify-between">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                  Popular activities
                </h2>
                <span className="text-sm font-semibold text-slate-600">
                  {activities.length} options
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activities.map((a) => (
                  <ActivityCard key={a.id} a={a} />
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Booking box */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="text-lg font-extrabold tracking-tight text-slate-900">
                Plan faster
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Tạo itinerary trong vài phút: chọn ngày, số người, và sở thích.
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Travel dates
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 12/08 - 16/08"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      People
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none ring-orange-400/40 focus:ring-2">
                      <option>1</option>
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5+</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Pace
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none ring-orange-400/40 focus:ring-2">
                      <option>Relax</option>
                      <option>Balanced</option>
                      <option>Fast</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-2 w-full rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
                >
                  Generate itinerary
                </button>

                <button
                  type="button"
                  className="w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Contact support
                </button>
              </div>
            </div>

            {/* Related */}
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center justify-between">
                <div className="text-lg font-extrabold tracking-tight text-slate-900">
                  Related destinations
                </div>
                <Link
                  to="/destinations"
                  className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  View all →
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {related.length === 0 ? (
                  <div className="text-sm text-slate-600">
                    Chưa có gợi ý liên quan.
                  </div>
                ) : (
                  related.map((d) => (
                    <Link
                      key={d.id}
                      to={`/destinations/${d.id}`}
                      className="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-slate-50"
                    >
                      <img
                        src={d.image}
                        alt={d.title}
                        className="h-16 w-16 rounded-xl object-cover ring-1 ring-black/5"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-extrabold text-slate-900 group-hover:text-slate-950">
                          {d.title}
                        </div>
                        <div className="mt-1 text-xs text-slate-600">
                          ⭐ {clampRating(d.rating).toFixed(1)} • {d.country}
                        </div>
                      </div>
                      <span className="text-slate-400 group-hover:text-slate-600">
                        →
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
