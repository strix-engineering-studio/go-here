"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: String(form.get("email") ?? "") }),
    });

    const data = await response.json().catch(() => null);
    setMessage(data?.message ?? "If that email matches an account, a reset link is being prepared.");
    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Reset your password</h1>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Email</span>
            <input name="email" type="email" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="owner@yourbuilding.com" />
          </label>

          <button type="submit" disabled={loading} className="w-full rounded-2xl bg-emerald-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        {message ? <p className="mt-5 text-sm text-emerald-300">{message}</p> : null}

        <p className="mt-6 text-sm text-slate-400">
          Remembered your password? <Link href="/login" className="text-emerald-300 underline">Back to login</Link>
        </p>
      </div>
    </main>
  );
}
