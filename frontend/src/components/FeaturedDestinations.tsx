// src/components/FeaturedDestinations.tsx
import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { DESTINATIONS } from "../data/destinations";
import type { Destination } from "../types/destination";

type BadgeProps = {
  children: React.ReactNode;
};

function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow">
      {children}
    </span>
  );
}

type ImgCardProps = {
  item: Destination;
  className?: string;
};

function ImgCard({ item, className = "" }: ImgCardProps) {
  return (
    <Link
      to={`/destinations/${item.id}`}
      className={[
        "group relative overflow-hidden rounded-2xl",
        "shadow-sm ring-1 ring-black/5",
        "focus:outline-none focus:ring-2 focus:ring-orange-400/70",
        className,
      ].join(" ")}
      aria-label={item.title}
    >
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      <div className="absolute left-4 top-4">
        <Badge>⭐ {item.rating.toFixed(1)}</Badge>
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="text-xl font-extrabold tracking-tight text-white drop-shadow">
          {item.title}
        </div>
        <div className="mt-1 flex items-center gap-2 text-sm text-white/90">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            {item.activities} activities
          </span>
          <span className="text-white/60">•</span>
          <span className="text-white/85">{item.country}</span>
        </div>
      </div>
    </Link>
  );
}

export default function FeaturedDestinations() {
  const featured = useMemo(() => DESTINATIONS.slice(0, 6), []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Featured Travel Destinations
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Check out some of the best places you can visit around the world.
          </p>
        </div>

        <Link
          to="/destinations"
          className="mt-4 inline-flex w-fit items-center justify-center rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 sm:mt-0"
        >
          Explore all destinations →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ImgCard item={featured[0]} className="h-[320px] md:h-[360px]" />
        </div>

        <div className="lg:col-span-4 grid gap-5">
          <ImgCard item={featured[1]} className="h-[170px]" />
          <ImgCard item={featured[2]} className="h-[170px]" />
        </div>

        <div className="lg:col-span-4">
          <ImgCard item={featured[3]} className="h-[260px]" />
        </div>
        <div className="lg:col-span-5">
          <ImgCard item={featured[4]} className="h-[260px]" />
        </div>
        <div className="lg:col-span-3">
          <ImgCard item={featured[5]} className="h-[260px]" />
        </div>
      </div>
    </section>
  );
}
