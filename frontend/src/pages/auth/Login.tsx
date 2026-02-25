// src/pages/auth/Login.tsx
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

const SIDE_IMG =
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1400&auto=format&fit=crop";

export default function Login(): JSX.Element {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string>("");

  const canSubmit = useMemo(() => {
    return isValidEmail(email) && password.trim().length >= 6 && !loading;
  }, [email, password, loading]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    if (!isValidEmail(email)) return setErr("Email không hợp lệ.");
    if (password.trim().length < 6) return setErr("Mật khẩu tối thiểu 6 ký tự.");

    setLoading(true);
    try {
      // MOCK login (thay bằng API sau)
      await new Promise((r) => setTimeout(r, 500));
      nav("/");
    } catch {
      setErr("Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center px-4">
        <div className="w-full">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Back to Home
          </Link>

          {/* CARD: left form + right image full remaining width */}
          <div className="mt-4 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 lg:h-[620px]">
            <div className="flex h-full flex-col lg:flex-row">
              {/* LEFT */}
              <div className="w-full p-6 sm:p-10 lg:w-[420px] xl:w-[460px]">
                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Tourvisto
                  </div>
                  <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
                    Sign in
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Welcome back. Please enter your details.
                  </p>
                </div>

                {err && (
                  <div className="mb-4 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-orange-800 ring-1 ring-orange-200">
                    {err}
                  </div>
                )}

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

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      Password
                    </label>
                    <div className="mt-1 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 ring-orange-400/40 focus-within:ring-2">
                      <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type={showPw ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full bg-transparent text-sm outline-none"
                        autoComplete="current-password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((s) => !s)}
                        className="rounded-xl px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100"
                      >
                        {showPw ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" className="h-4 w-4" />
                      Remember me
                    </label>

                    <Link
                      to="/forgot-password"
                      className="text-sm font-extrabold text-orange-600 hover:text-orange-700"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Signing in..." : "Sign in"}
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
                    By continuing, you agree to our{" "}
                    <Link
                      to="/terms"
                      className="font-semibold hover:text-slate-700"
                    >
                      Terms
                    </Link>{" "}
                    &{" "}
                    <Link
                      to="/privacy"
                      className="font-semibold hover:text-slate-700"
                    >
                      Privacy
                    </Link>
                    .
                  </p>
                </form>
              </div>

              {/* RIGHT: image takes the remaining width */}
              <div className="relative hidden lg:block flex-1">
                <img
                  src={SIDE_IMG}
                  alt="Travel"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />

                {/* overlay nhẹ */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 via-transparent to-orange-500/10" />

                {/* caption */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-2xl bg-white/85 p-4 backdrop-blur ring-1 ring-black/5">
                    <div className="text-sm font-extrabold text-slate-900">
                      Plan trips faster ✈️
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-600">
                      Save itineraries • Explore destinations • Travel smarter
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
