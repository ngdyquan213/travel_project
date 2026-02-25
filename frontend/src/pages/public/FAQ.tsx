import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const HERO_IMG =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2200&auto=format&fit=crop";

type FaqCategory = "General" | "Planning" | "Account" | "Pricing" | "Support";

type FaqItem = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
};

const FAQS: FaqItem[] = [
  {
    id: "g1",
    category: "General",
    question: "Tourvisto là gì?",
    answer:
      "Tourvisto là web/app giúp bạn khám phá điểm đến và tạo lịch trình (itinerary) nhanh theo sở thích, thời gian và ngân sách.",
  },
  {
    id: "g2",
    category: "General",
    question: "Mình có cần tài khoản để dùng không?",
    answer:
      "Bạn có thể xem destinations/blog mà không cần tài khoản. Nếu muốn lưu wishlist/itinerary, bạn nên đăng nhập để đồng bộ dữ liệu.",
  },
  {
    id: "p1",
    category: "Planning",
    question: "Tạo itinerary mất bao lâu?",
    answer:
      "Thông thường chỉ vài phút: chọn điểm đến, thời gian, kiểu đi (relax/balanced/fast) và sở thích. Bạn có thể chỉnh tay lại bất cứ lúc nào.",
  },
  {
    id: "p2",
    category: "Planning",
    question: "Itinerary có tính thời gian di chuyển không?",
    answer:
      "Có. Gợi ý được thiết kế theo hướng thực tế: ưu tiên điểm gần nhau, chừa buffer thời gian và tránh lịch trình quá dày.",
  },
  {
    id: "p3",
    category: "Planning",
    question: "Mình muốn đi theo ngân sách (budget/mid/luxury) thì sao?",
    answer:
      "Bạn có thể lọc destinations theo price level. Ngoài ra khi tạo itinerary, hệ thống sẽ ưu tiên gợi ý hoạt động phù hợp ngân sách bạn chọn.",
  },
  {
    id: "a1",
    category: "Account",
    question: "Quên mật khẩu thì làm sao?",
    answer:
      "Ở trang đăng nhập, chọn “Forgot password” và làm theo hướng dẫn gửi về email. Nếu không thấy email, kiểm tra Spam/Promotions.",
  },
  {
    id: "a2",
    category: "Account",
    question: "Có thể xoá tài khoản không?",
    answer:
      "Có. Vào phần Account → Settings → Delete account. Nếu bạn cần hỗ trợ, hãy liên hệ Contact để tụi mình hướng dẫn nhanh.",
  },
  {
    id: "pr1",
    category: "Pricing",
    question: "Tourvisto có miễn phí không?",
    answer:
      "Hiện tại các tính năng cơ bản là miễn phí. Trong tương lai có thể có gói nâng cao (premium) như itinerary nâng cấp, export PDF, v.v.",
  },
  {
    id: "pr2",
    category: "Pricing",
    question: "Có hoàn tiền không?",
    answer:
      "Nếu sau này có gói trả phí, chính sách hoàn tiền sẽ được công bố rõ trong Terms. Bạn luôn có thể liên hệ Support để được hỗ trợ.",
  },
  {
    id: "s1",
    category: "Support",
    question: "Mình gặp lỗi, báo ở đâu?",
    answer:
      "Bạn vào Contact → chọn Topic = Support và gửi kèm mô tả bước tái hiện + ảnh chụp màn hình (nếu có).",
  },
  {
    id: "s2",
    category: "Support",
    question: "Bao lâu thì nhận phản hồi?",
    answer:
      "Thông thường trong 24h (Mon–Fri). Trường hợp gấp, bạn ghi rõ “urgent” ở đầu message nhé.",
  },
];

const CATEGORIES: Array<"All" | FaqCategory> = [
  "All",
  "General",
  "Planning",
  "Account",
  "Pricing",
  "Support",
];

function Chip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}): JSX.Element {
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

function FAQItem({
  q,
  a,
}: {
  q: string;
  a: string;
}): JSX.Element {
  return (
    <details className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <div className="text-sm font-extrabold text-slate-900 sm:text-base">
          {q}
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-sm font-extrabold text-slate-700 transition group-open:bg-orange-50 group-open:text-orange-700 group-open:ring-1 group-open:ring-orange-200">
          +
        </div>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
    </details>
  );
}

export default function FAQ(): JSX.Element {
  const [q, setQ] = useState<string>("");
  const [cat, setCat] = useState<"All" | FaqCategory>("All");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return FAQS.filter((f) => {
      const matchQ =
        !query ||
        f.question.toLowerCase().includes(query) ||
        f.answer.toLowerCase().includes(query);

      const matchCat = cat === "All" || f.category === cat;
      return matchQ && matchCat;
    });
  }, [q, cat]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-900 pt-24">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="FAQ"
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
            <span className="font-semibold text-white">FAQ</span>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
                FAQ
              </h1>
              <p className="mt-2 max-w-2xl text-white/85">
                Những câu hỏi thường gặp về Tourvisto — tìm nhanh bằng search hoặc filter.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  💡 {filtered.length} answers
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  ⚡ Quick & clear
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  🧭 Travel planning help
                </span>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex w-fit items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Contact support →
            </Link>
          </div>

          {/* Search */}
          <div className="mt-6">
            <div className="flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-sm ring-1 ring-black/5 backdrop-blur">
              <span className="text-slate-400">🔎</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search questions..."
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

          {/* Categories */}
          <div className="mt-5 rounded-2xl bg-white/80 p-4 ring-1 ring-black/5 backdrop-blur">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-bold text-slate-800">
                Category:
              </span>
              {CATEGORIES.map((c) => (
                <Chip key={c} label={c} active={cat === c} onClick={() => setCat(c)} />
              ))}

              <button
                type="button"
                onClick={() => setCat("All")}
                className="ml-auto rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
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
              Thử đổi từ khóa hoặc category khác nhé.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filtered.map((f) => (
              <FAQItem key={f.id} q={f.question} a={f.answer} />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-10 rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <h3 className="text-2xl font-extrabold tracking-tight">
                Still need help?
              </h3>
              <p className="mt-2 text-white/80">
                Nếu câu hỏi của bạn chưa có trong FAQ, cứ nhắn tụi mình — trả lời nhanh.
              </p>
            </div>
            <div className="md:col-span-4 flex gap-3 md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Contact →
              </Link>
              <Link
                to="/destinations"
                className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                Explore →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
