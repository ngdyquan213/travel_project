// src/pages/auth/ForgotPassword.tsx
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const SIDE_IMG =
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop";

export default function ForgotPassword(): JSX.Element {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [err, setErr] = useState<string>("");

  const canSubmit = useMemo(() => {
    return isValidEmail(email) && status !== "sending";
  }, [email, status]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    if (!isValidEmail(email)) return setErr("Email không hợp lệ.");

    setStatus("sending");
    try {
      // MOCK send (thay bằng API sau)
      await new Promise((r) => setTimeout(r, 650));
      setStatus("sent");
    } catch {
      setErr("Không gửi được email. Vui lòng thử lại.");
      setStatus("idle");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-4">
        <div className="w-full">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Back to Login
          </Link>

          <div className="mt-4 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 lg:h-[560px]">
            <div className="flex h-full flex-col lg:flex-row">
              {/* LEFT */}
              <div className="w-full p-6 sm:p-10 lg:w-[420px] xl:w-[460px]">
                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Tourvisto
                  </div>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                    Reset password
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    We’ll email you a link to reset your password.
                  </p>
                </div>

                {err && (
                  <div className="mb-4 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-orange-800 ring-1 ring-orange-200">
                    {err}
                  </div>
                )}

                {status === "sent" ? (
                  <div className="rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
                    <div className="text-lg font-extrabold text-emerald-900">
                      Sent ✅
                    </div>
                    <p className="mt-2 text-sm text-emerald-800">
                      Nếu email <b>{email}</b> tồn tại trong hệ thống, bạn sẽ nhận
                      được link reset trong vài phút.
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                      >
                        Back to Login →
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setEmail("");
                          setErr("");
                        }}
                        className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 ring-1 ring-black/10 transition hover:bg-slate-50"
                      >
                        Send again
                      </button>
                    </div>

                    <p className="mt-4 text-xs font-semibold text-emerald-900/80">
                      Tip: kiểm tra Spam/Promotions nếu chưa thấy email.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Email
                      </label>
                      <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="you@email.com"
                        className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-orange-400/40 focus:ring-2"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending..." : "Send reset link"}
                    </button>

                    <div className="text-center text-sm text-slate-600">
                      Don’t have an account?{" "}
                      <Link
                        to="/register"
                        className="font-extrabold text-orange-600 hover:text-orange-700"
                      >
                        Create one
                      </Link>
                    </div>

                    <p className="pt-2 text-center text-xs text-slate-500">
                      If you don’t see the email, check Spam/Promotions.
                    </p>
                  </form>
                )}
              </div>

              {/* RIGHT */}
              <div className="relative hidden lg:block flex-1">
                <img
                  src={SIDE_IMG}
                  alt="Travel"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 via-transparent to-orange-500/10" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/85 p-4 backdrop-blur ring-1 ring-black/5">
                    <div className="text-sm font-extrabold text-slate-900">
                      Back on track 🔐
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600">
                      Reset safely • Keep your account protected
                    </div>
                  </div>
                </div>
              </div>
              {/* end RIGHT */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
