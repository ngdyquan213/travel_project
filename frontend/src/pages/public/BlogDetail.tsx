import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import type { BlogPost } from "../../data/mock";
import { blogPosts } from "../../data/mock";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2200&auto=format&fit=crop";

type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

function parseToc(content: string): TocItem[] {
  const lines = content.split("\n");
  const items: TocItem[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      const text = line.replace(/^##\s+/, "").trim();
      items.push({ id: slugifyHeading(text), text, level: 2 });
    } else if (line.startsWith("### ")) {
      const text = line.replace(/^###\s+/, "").trim();
      items.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return items;
}

function MarkdownLite({ content }: { content: string }): JSX.Element {
  const blocks = useMemo(() => {
    const lines = content.split("\n");
    const out: Array<
      | { type: "h2"; text: string; id: string }
      | { type: "h3"; text: string; id: string }
      | { type: "p"; text: string }
      | { type: "ul"; items: string[] }
      | { type: "hr" }
    > = [];

    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();

      if (!line) {
        i += 1;
        continue;
      }

      if (line === "---") {
        out.push({ type: "hr" });
        i += 1;
        continue;
      }

      if (line.startsWith("## ")) {
        const text = line.replace(/^##\s+/, "").trim();
        out.push({ type: "h2", text, id: slugifyHeading(text) });
        i += 1;
        continue;
      }

      if (line.startsWith("### ")) {
        const text = line.replace(/^###\s+/, "").trim();
        out.push({ type: "h3", text, id: slugifyHeading(text) });
        i += 1;
        continue;
      }

      if (line.startsWith("- ")) {
        const items: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith("- ")) {
          items.push(lines[i].trim().replace(/^-+\s+/, "").trim());
          i += 1;
        }
        out.push({ type: "ul", items });
        continue;
      }

      // paragraph: gom nhiều dòng liên tiếp thành 1 đoạn
      const para: string[] = [line];
      i += 1;
      while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith("##") && !lines[i].trim().startsWith("###") && !lines[i].trim().startsWith("- ") && lines[i].trim() !== "---") {
        para.push(lines[i].trim());
        i += 1;
      }
      out.push({ type: "p", text: para.join(" ") });
    }

    return out;
  }, [content]);

  return (
    <div className="prose prose-slate max-w-none">
      {blocks.map((b, idx) => {
        if (b.type === "h2") {
          return (
            <h2
              key={`${b.type}-${idx}`}
              id={b.id}
              className="scroll-mt-28 text-slate-900"
            >
              {b.text}
            </h2>
          );
        }
        if (b.type === "h3") {
          return (
            <h3
              key={`${b.type}-${idx}`}
              id={b.id}
              className="scroll-mt-28 text-slate-900"
            >
              {b.text}
            </h3>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={`${b.type}-${idx}`} className="mt-3">
              {b.items.map((it, j) => (
                <li key={`${idx}-${j}`}>{it}</li>
              ))}
            </ul>
          );
        }
        if (b.type === "hr") {
          return <hr key={`${b.type}-${idx}`} className="my-8" />;
        }
        return (
          <p key={`${b.type}-${idx}`} className="leading-relaxed text-slate-700">
            {b.text}
          </p>
        );
      })}
    </div>
  );
}

function RelatedCard({ p }: { p: BlogPost }) {
  return (
    <Link
      to={`/blog/${p.slug}`}
      className="group flex gap-3 rounded-2xl p-2 transition hover:bg-slate-50"
    >
      <img
        src={p.image || FALLBACK_IMG}
        alt={p.title}
        className="h-16 w-16 rounded-xl object-cover ring-1 ring-black/5"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-extrabold text-slate-900 group-hover:text-slate-950">
          {p.title}
        </div>
        <div className="mt-1 text-xs text-slate-600">
          {p.date} • {p.readTime}
        </div>
      </div>
      <span className="text-slate-400 group-hover:text-slate-600">→</span>
    </Link>
  );
}

export default function BlogDetail(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();

  const post = useMemo(() => {
    const key = (slug ?? "").trim();
    return blogPosts.find((p) => p.slug === key);
  }, [slug]);

  const toc = useMemo(() => (post ? parseToc(post.content) : []), [post]);

  const related = useMemo(() => {
    if (!post) return [];
    const tags = new Set(post.tags);
    return blogPosts
      .filter((p) => p.slug !== post.slug)
      .map((p) => ({
        p,
        score: (p.tags ?? []).reduce((acc, t) => acc + (tags.has(t) ? 1 : 0), 0),
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.p);
  }, [post]);

  if (!post) {
    return (
      <main className="min-h-screen bg-slate-50 pt-24">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="text-xl font-extrabold text-slate-900">
              Article not found
            </div>
            <p className="mt-2 text-slate-600">
              Không tìm thấy bài viết. Quay lại danh sách blog nhé.
            </p>
            <Link
              to="/blog"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Back to Blog →
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const heroImg = post.image || FALLBACK_IMG;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-900 pt-24">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt={post.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-900/35 via-sky-900/10 to-slate-50" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-slate-50" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-10">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/85">
            <Link to="/" className="font-semibold hover:text-white">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <Link to="/blog" className="font-semibold hover:text-white">
              Blog
            </Link>
            <span className="text-white/60">/</span>
            <span className="font-semibold text-white">{post.title}</span>
          </div>

          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-3 max-w-3xl text-white/85">
            {post.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
              📅 {post.date}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
              ⏱ {post.readTime}
            </span>
            {post.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-full bg-orange-500/85 px-3 py-1 text-xs font-extrabold text-white ring-1 ring-white/15"
              >
                #{t}
              </span>
            ))}
          </div>

          {/* Jump to content */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#content"
              className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Read now ↓
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
            >
              ← Back to Blog
            </Link>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section id="content" className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Article */}
          <article className="lg:col-span-8">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
              <MarkdownLite content={post.content} />
            </div>

            {/* CTA */}
            <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="text-lg font-extrabold tracking-tight text-slate-900">
                Lên lịch trình nhanh hơn?
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Chọn điểm đến, sở thích và để hệ thống gợi ý itinerary cho bạn.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/destinations"
                  className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Explore destinations →
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* TOC */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="text-base font-extrabold tracking-tight text-slate-900">
                On this page
              </div>

              {toc.length === 0 ? (
                <div className="mt-3 text-sm text-slate-600">
                  Bài này chưa có mục lục.
                </div>
              ) : (
                <div className="mt-4 space-y-2">
                  {toc.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(t.id);
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={[
                        "w-full text-left text-sm font-semibold transition",
                        t.level === 3 ? "pl-4 text-slate-600" : "text-slate-800",
                        "hover:text-orange-600",
                      ].join(" ")}
                    >
                      {t.text}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Related */}
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center justify-between">
                <div className="text-base font-extrabold tracking-tight text-slate-900">
                  Related posts
                </div>
                <Link
                  to="/blog"
                  className="text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  View all →
                </Link>
              </div>

              <div className="mt-4 space-y-2">
                {related.length === 0 ? (
                  <div className="text-sm text-slate-600">
                    Chưa có bài liên quan.
                  </div>
                ) : (
                  related.map((p) => <RelatedCard key={p.slug} p={p} />)
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
