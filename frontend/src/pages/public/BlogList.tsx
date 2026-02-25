import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../../data/mock";

type BlogPost = {
  slug: string;
  title: string;
  excerpt?: string;
  image?: string;
  date?: string;     // "2026-01-20" hoặc "Jan 20, 2026"
  readTime?: string; // "5 min"
  tags?: string[];   // ["tips","food"]
};

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2200&auto=format&fit=crop";

function TagChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full px-3 py-1 text-sm font-semibold transition",
        "ring-1 ring-black/10",
        active
          ? "bg-slate-900 text-white shadow-sm"
          : "bg-white text-slate-700 hover:bg-slate-50",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function PostCard({ p }: { p: BlogPost }) {
  const img = p.image || FALLBACK_IMG;

  return (
    <Link
      to={`/blog/${p.slug}`}
      className={[
        "group overflow-hidden rounded-2xl bg-white",
        "shadow-sm ring-1 ring-black/5",
        "transition hover:-translate-y-0.5 hover:shadow-md",
        "focus:outline-none focus:ring-2 focus:ring-orange-400/70",
      ].join(" ")}
      aria-label={p.title}
    >
      <div className="relative h-44">
        <img
          src={img}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
      </div>

      <div className="p-4">
        <div className="text-base font-extrabold tracking-tight text-slate-900 line-clamp-2">
          {p.title}
        </div>

        <p className="mt-2 text-sm text-slate-600 line-clamp-2">
          {p.excerpt || "Bài viết chia sẻ tips và kinh nghiệm du lịch hữu ích."}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
          {p.date && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1">
              📅 {p.date}
            </span>
          )}
          {p.readTime && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1">
              ⏱ {p.readTime}
            </span>
          )}
          {p.tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full bg-orange-50 px-2.5 py-1 font-bold text-orange-700 ring-1 ring-orange-200"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

function FeaturedCard({ p }: { p: BlogPost }) {
  const img = p.image || FALLBACK_IMG;

  return (
    <Link
      to={`/blog/${p.slug}`}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 focus:outline-none focus:ring-2 focus:ring-orange-400/70"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="relative md:col-span-7 h-64 md:h-[340px]">
          <img
            src={img}
            alt={p.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
          <div className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-slate-900 shadow">
            ⭐ Featured
          </div>
        </div>

        <div className="md:col-span-5 p-6 md:p-8">
          <div className="text-2xl font-extrabold tracking-tight text-slate-900">
            {p.title}
          </div>
          <p className="mt-3 text-slate-600 line-clamp-4">
            {p.excerpt || "Bài viết nổi bật trong tuần – tips du lịch cực hữu ích."}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
            {p.date && (
              <span className="rounded-full bg-slate-100 px-3 py-1">
                📅 {p.date}
              </span>
            )}
            {p.readTime && (
              <span className="rounded-full bg-slate-100 px-3 py-1">
                ⏱ {p.readTime}
              </span>
            )}
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition group-hover:bg-orange-600">
            Read article →
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BlogList(): JSX.Element {
  const posts = blogPosts as BlogPost[];

  const [q, setQ] = useState<string>("");
  const [tag, setTag] = useState<string>("All");
  const [visible, setVisible] = useState<number>(9);

  const allTags = useMemo<string[]>(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo<BlogPost[]>(() => {
    const query = q.trim().toLowerCase();
    let list = posts.filter((p) => {
      const matchQ =
        !query ||
        p.title.toLowerCase().includes(query) ||
        (p.excerpt ?? "").toLowerCase().includes(query);

      const matchTag = tag === "All" || (p.tags ?? []).includes(tag);
      return matchQ && matchTag;
    });

    // sort nhẹ: nếu có date string dạng ISO thì bạn có thể sort thật; ở đây giữ nguyên
    return list;
  }, [posts, q, tag]);

  const featured = filtered[0];
  const rest = filtered.slice(1, visible);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-900 pt-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2200&auto=format&fit=crop"
            alt="Blog hero"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-900/35 via-sky-900/10 to-slate-50" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-slate-50" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
                Blog
              </h1>
              <p className="mt-2 max-w-2xl text-white/85">
                Tips, kinh nghiệm, và lịch trình mẫu — đọc nhanh, áp dụng liền.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  ✍️ <span>{filtered.length}</span> posts
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  🔥 Weekly picks
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  🧭 Itinerary ideas
                </span>
              </div>
            </div>

            <Link
              to="/"
              className="inline-flex w-fit items-center justify-center rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Search */}
          <div className="mt-6">
            <div className="flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-sm ring-1 ring-black/5 backdrop-blur">
              <span className="text-slate-400">🔎</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              {q.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="rounded-xl px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Tag filter */}
          <div className="mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-black/5 backdrop-blur">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-slate-800">Tags:</span>
              {allTags.map((t) => (
                <TagChip key={t} label={t} active={tag === t} onClick={() => setTag(t)} />
              ))}

              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setTag("All");
                  setVisible(9);
                }}
                className="ml-auto rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="text-lg font-extrabold text-slate-900">
              No results found
            </div>
            <p className="mt-2 text-slate-600">
              Thử đổi từ khóa hoặc tag khác nhé.
            </p>
          </div>
        ) : (
          <>
            {/* Featured */}
            {featured && <FeaturedCard p={featured} />}

            <div className="mt-8 mb-4 flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-700">
                Showing{" "}
                <span className="text-slate-900">{Math.min(visible, filtered.length) - 1}</span>{" "}
                posts
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.slug} p={p} />
              ))}
            </div>

            {/* Load more */}
            {visible < filtered.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + 6)}
                  className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
