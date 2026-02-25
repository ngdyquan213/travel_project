import React, { useState } from "react";
import { Link } from "react-router-dom";

const HERO_IMG =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2200&auto=format&fit=crop";

type FormState = {
  name: string;
  email: string;
  topic: "General" | "Support" | "Partnership" | "Feedback";
  message: string;
};

function InfoCard({
  title,
  lines,
  icon,
}: {
  title: string;
  lines: string[];
  icon: string;
}): JSX.Element {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-xl ring-1 ring-orange-200">
          {icon}
        </div>
        <div>
          <div className="text-lg font-extrabold tracking-tight text-slate-900">
            {title}
          </div>
          <div className="mt-2 space-y-1 text-sm text-slate-600">
            {lines.map((l, idx) => (
              <div key={idx}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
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
    <details className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <div className="text-sm font-extrabold text-slate-900">{q}</div>
        <div className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 group-open:bg-orange-50 group-open:text-orange-700 group-open:ring-1 group-open:ring-orange-200">
          +
        </div>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
    </details>
  );
}

export default function Contact(): JSX.Element {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    topic: "General",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Mock submit: bạn có thể thay bằng API call sau
    // await fetch("/api/contact", { method:"POST", body: JSON.stringify(form) })
    setStatus("sent");

    // reset nhẹ
    setTimeout(() => {
      setForm({ name: "", email: "", topic: "General", message: "" });
      setStatus("idle");
    }, 1400);
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-900 pt-24">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Contact"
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
            <span className="font-semibold text-white">Contact</span>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
                Contact us
              </h1>
              <p className="mt-2 max-w-2xl text-white/85">
                Có câu hỏi, góp ý, hoặc cần hỗ trợ? Nhắn tụi mình nhé — trả lời nhanh và rõ.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  ⚡ Response within 24h
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  🧡 Friendly support
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                  🤝 Partnerships welcome
                </span>
              </div>
            </div>

            <Link
              to="/faq"
              className="inline-flex w-fit items-center justify-center rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
            >
              View FAQ →
            </Link>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Send us a message
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Điền form bên dưới — tụi mình sẽ phản hồi sớm.
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Your name
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Email
                    </label>
                    <input
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="you@email.com"
                      type="email"
                      className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Topic
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => update("topic", e.target.value as FormState["topic"])}
                    className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 outline-none ring-orange-400/40 focus:ring-2"
                  >
                    <option value="General">General</option>
                    <option value="Support">Support</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="Bạn cần hỗ trợ gì? (ví dụ: lỗi khi tạo itinerary, góp ý UI, hợp tác...)"
                    className="mt-1 min-h-[140px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
                    required
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs text-slate-500">
                    Bấm gửi nghĩa là bạn đồng ý với{" "}
                    <Link to="/privacy" className="font-semibold text-orange-600 hover:text-orange-700">
                      Privacy Policy
                    </Link>
                    .
                  </div>

                  <button
                    type="submit"
                    className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:opacity-60"
                    disabled={status === "sent"}
                  >
                    {status === "sent" ? "Sent ✅" : "Send message"}
                  </button>
                </div>
              </form>
            </div>

            {/* Mini CTA */}
            <div className="mt-6 rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
              <h3 className="text-xl font-extrabold tracking-tight">
                Want faster planning?
              </h3>
              <p className="mt-2 text-white/80">
                Khám phá destinations và tạo itinerary trong vài phút.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/destinations"
                  className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Explore destinations →
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
                >
                  Read blog →
                </Link>
              </div>
            </div>
          </div>

          {/* Right column */}
          <aside className="lg:col-span-5 space-y-6">
            <InfoCard
              icon="📩"
              title="Email"
              lines={["support@tourvisto.com", "partners@tourvisto.com"]}
            />
            <InfoCard
              icon="📍"
              title="Location"
              lines={["Ho Chi Minh City, Vietnam", "Remote-friendly team"]}
            />
            <InfoCard
              icon="⏰"
              title="Working hours"
              lines={["Mon–Fri • 9:00–18:00", "Reply within 24h"]}
            />

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="text-lg font-extrabold tracking-tight text-slate-900">
                Quick FAQ
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Mấy câu hỏi thường gặp (đỡ phải chờ).
              </p>

              <div className="mt-4 space-y-3">
                <FAQItem
                  q="Mất bao lâu để nhận phản hồi?"
                  a="Thông thường trong 24h (Mon–Fri). Nếu cần gấp, ghi rõ trong message nhé."
                />
                <FAQItem
                  q="Mình muốn hợp tác content/affiliate?"
                  a="Chọn Topic = Partnership và gửi kèm đề xuất, tụi mình sẽ phản hồi sớm."
                />
                <FAQItem
                  q="Mình gặp lỗi khi sử dụng?"
                  a="Chọn Topic = Support, mô tả bước tái hiện + ảnh chụp màn hình (nếu có)."
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
