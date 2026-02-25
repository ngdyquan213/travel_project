// src/pages/DestinationsPage.tsx
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../../data/destinations";
import type {
  Destination,
  DestinationType,
  PriceLevel,
  Region,
} from "../../types/destination";

type SortMode = "popular" | "rating" | "activities";

const REGION_OPTIONS: Array<"All" | Region> = ["All", "Asia", "Europe", "Oceania"];
const TYPE_OPTIONS: Array<"All" | DestinationType> = [
  "All",
  "beach",
  "nature",
  "city",
  "culture",
];
const PRICE_OPTIONS: Array<"All" | PriceLevel> = ["All", "budget", "mid", "luxury"];

type ChipProps = {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
};

function Chip({ active, children, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full px-3 py-1 text-sm font-semibold transition",
        "ring-1 ring-black/10",
        active
          ? "bg-slate-900 text-white"
          : "bg-white text-slate-700 hover:bg-slate-50",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

type DestinationCardProps = {
  item: Destination;
};

function DestinationCard({ item }: DestinationCardProps) {
  return (
    <Link
      to={`/destinations/${item.id}`}
      className={[
        "group overflow-hidden rounded-2xl bg-white",
        "shadow-sm ring-1 ring-black/5",
        "transition hover:-translate-y-0.5 hover:shadow-md",
        "focus:outline-none focus:ring-2 focus:ring-orange-400/70",
      ].join(" ")}
      aria-label={item.title}
    >
      <div className="relative h-44">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-900 shadow">
          ⭐ {item.rating.toFixed(1)}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-extrabold tracking-tight text-slate-900">
            {item.title}
          </h3>
          <span className="rounded-lg bg-orange-50 px-2 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
            {item.priceLevel}
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-600">
          {item.country} • {item.region}
        </p>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-slate-700">{item.activities} activities</span>
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">
            {item.type}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DestinationsPage() {
  const [q, setQ] = useState<string>("");
  const [region, setRegion] = useState<"All" | Region>("All");
  const [type, setType] = useState<"All" | DestinationType>("All");
  const [price, setPrice] = useState<"All" | PriceLevel>("All");
  const [sort, setSort] = useState<SortMode>("popular");

  const filtered = useMemo<Destination[]>(() => {
    const query = q.trim().toLowerCase();

    let items = DESTINATIONS.filter((d) => {
      const matchQuery =
        !query ||
        d.title.toLowerCase().includes(query) ||
        d.country.toLowerCase().includes(query);

      const matchRegion = region === "All" || d.region === region;
      const matchType = type === "All" || d.type === type;
      const matchPrice = price === "All" || d.priceLevel === price;

      return matchQuery && matchRegion && matchType && matchPrice;
    });

    items = [...items].sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "activities") return b.activities - a.activities;
      // popular: score giả (rating * activities)
      return b.rating * b.activities - a.rating * a.activities;
    });

    return items;
  }, [q, region, type, price, sort]);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Destinations
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Tìm điểm đến phù hợp với bạn: tìm kiếm, lọc theo khu vực, loại hình
            và mức chi phí.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search destination or country..."
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
              />
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none ring-orange-400/40 focus:ring-2"
            >
              <option value="popular">Sort: Popular</option>
              <option value="rating">Sort: Rating</option>
              <option value="activities">Sort: Activities</option>
            </select>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-slate-700">
                Region:
              </span>
              {REGION_OPTIONS.map((r) => (
                <Chip key={r} active={region === r} onClick={() => setRegion(r)}>
                  {r}
                </Chip>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-slate-700">Type:</span>
              {TYPE_OPTIONS.map((t) => (
                <Chip key={t} active={type === t} onClick={() => setType(t)}>
                  {t}
                </Chip>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-slate-700">
                Price:
              </span>
              {PRICE_OPTIONS.map((p) => (
                <Chip key={p} active={price === p} onClick={() => setPrice(p)}>
                  {p}
                </Chip>
              ))}

              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setRegion("All");
                  setType("All");
                  setPrice("All");
                  setSort("popular");
                }}
                className="ml-auto rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-700">
            Showing <span className="text-slate-900">{filtered.length}</span> results
          </div>

          <Link
            to="/"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            ← Back to Home
          </Link>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="text-lg font-extrabold text-slate-900">
              No results found
            </div>
            <p className="mt-2 text-slate-600">
              Thử đổi từ khóa hoặc reset filter nhé.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <DestinationCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
