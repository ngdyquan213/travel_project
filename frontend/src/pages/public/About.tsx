// src/pages/About.tsx
import React from "react";
import { Link } from "react-router-dom";

const HERO_IMG =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2200&auto=format&fit=crop";

function StatMini({
  label,
  value,
}: {
  label: string;
  value: string;
}): JSX.Element {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/70 px-4 py-3 ring-1 ring-black/5 backdrop-blur">
      <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
        {label}
      </div>
      <div className="text-base font-extrabold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

function ValueCard({
  title,
  desc,
  icon,
}: {
  title: string;
  desc: string;
  icon: string;
}): JSX.Element {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-50 text-xl ring-1 ring-orange-200">
          {icon}
        </div>
        <div>
          <div className="text-base font-extrabold tracking-tight text-slate-900">
            {title}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function TeamCard({
  name,
  role,
  avatar,
}: {
  name: string;
  role: string;
  avatar: string;
}): JSX.Element {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="h-12 w-12 rounded-2xl object-cover ring-1 ring-black/5"
          loading="lazy"
        />
        <div className="min-w-0">
          <div className="truncate text-sm font-extrabold text-slate-900">
            {name}
          </div>
          <div className="text-xs font-semibold text-slate-600">{role}</div>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-600">
        Focus: <span className="font-semibold text-slate-800">UX</span> •{" "}
        <span className="font-semibold text-slate-800">Data</span> •{" "}
        <span className="font-semibold text-slate-800">Itinerary</span>
      </div>
    </div>
  );
}

export default function About(): JSX.Element {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO (cleaner) */}
      <section className="relative overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="About Tourvisto"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          {/* nhẹ thôi, đừng làm tối mù */}
          <div className="absolute inset-0 bg-black/30" />
          {/* gradient blend xuống nền trang */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-slate-50" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            {/* Left: content in a light panel to read clean */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/20 backdrop-blur">
                ✨ About Tourvisto
              </div>

              <div className="mt-4 max-w-3xl rounded-3xl bg-white/90 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur sm:p-8">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Lên kế hoạch đi chơi{" "}
                  <span className="text-orange-600">nhanh</span> và{" "}
                  <span className="text-orange-600">rõ</span>.
                </h1>
                <p className="mt-3 max-w-2xl text-slate-600">
                  Tourvisto giúp bạn chọn điểm đến, chọn sở thích, và nhận itinerary
                  gợi ý rõ ràng trong vài phút — ít rối hơn, dễ bắt đầu hơn.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/destinations"
                    className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                  >
                    Explore destinations →
                  </Link>
                  <Link
                    to="/blog"
                    className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 ring-1 ring-black/10 transition hover:bg-slate-50"
                  >
                    Read the blog →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: back button */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                to="/"
                className="inline-flex w-fit items-center justify-center rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
              >
                ← Back to Home
              </Link>
            </div>
          </div>

          {/* stats strip (không còn 3 card trắng to đùng) */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <StatMini label="Destinations" value="80+ curated" />
            <StatMini label="Itineraries" value="1,200+ plans" />
            <StatMini label="Users" value="10k+ travelers" />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* left main */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Our story
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Nhiều người “kẹt” ở bước lên lịch trình: không biết đi đâu trước,
              ghép điểm nào chung ngày, thời gian di chuyển ra sao.
            </p>
            <p className="mt-3 leading-relaxed text-slate-700">
              Tourvisto sinh ra để biến chuyện đó thành trải nghiệm gọn gàng — bạn
              chọn vài thứ bạn thích, còn lại hệ thống đề xuất lộ trình thực tế.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "✅ Clear planning",
                "✅ Realistic itinerary",
                "✅ Clean UX",
                "✅ Less decision fatigue",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-black/5"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* what we build - not card, just clean list */}
            <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
              <h3 className="text-lg font-extrabold tracking-tight text-slate-900">
                What we build
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3">
                <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-black/5">
                  <div className="text-sm font-extrabold text-slate-900">
                    🧭 Discover
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Lọc điểm đến theo khu vực, ngân sách, loại hình.
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-black/5">
                  <div className="text-sm font-extrabold text-slate-900">
                    🗺️ Itinerary
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Gợi ý lịch trình theo ngày, có buffer hợp lý.
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-black/5">
                  <div className="text-sm font-extrabold text-slate-900">
                    ⭐ Must-do
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Hoạt động “đáng làm” dựa trên trải nghiệm thực.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* right sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
              <h3 className="text-lg font-extrabold tracking-tight text-slate-900">
                Our promise
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Ít bối rối hơn. Ít thao tác hơn. Mọi gợi ý đều hướng đến việc bạn
                đi chơi thoải mái và chủ động.
              </p>
              <div className="mt-5 flex gap-2">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                  Simple
                </span>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                  Practical
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-black/5">
                  Trustworthy
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
              <h3 className="text-xl font-extrabold tracking-tight">
                Ready to plan?
              </h3>
              <p className="mt-2 text-white/80">
                Bắt đầu từ một điểm đến — phần còn lại để Tourvisto lo.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/destinations"
                  className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Get started →
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex items-center justify-center rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
                >
                  FAQ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Values we care about
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            3 nguyên tắc để sản phẩm luôn “dễ dùng – hữu ích – đáng tin”.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <ValueCard
            icon="✨"
            title="Clarity"
            desc="Lịch trình rõ ràng, có ưu tiên, có lý do. Không lan man."
          />
          <ValueCard
            icon="🧠"
            title="Practical"
            desc="Gợi ý thực tế: khoảng cách, thời gian di chuyển, buffer."
          />
          <ValueCard
            icon="🧡"
            title="Delight"
            desc="Thiết kế tạo cảm hứng để bạn muốn xách balo lên và đi."
          />
        </div>
      </section>

      {/* TEAM */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Our team
            </h2>
            <p className="mt-2 text-slate-600">
              Một team nhỏ, nhưng “máu” trải nghiệm.
            </p>
          </div>
          <Link
            to="/contact"
            className="text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            Contact us →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <TeamCard
            name="Quan Nguyen"
            role="Product & Engineering"
            avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
          />
          <TeamCard
            name="Linh Tran"
            role="Design & Research"
            avatar="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop"
          />
          <TeamCard
            name="Minh Pham"
            role="Content & Partnerships"
            avatar="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop"
          />
        </div>
      </section>
    </main>
  );
}
