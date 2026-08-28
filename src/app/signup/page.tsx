"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      confirmPassword: String(form.get("confirmPassword") ?? ""),
    };

    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage(data?.message ?? "Unable to create your account.");
      setLoading(false);
      return;
    }

    setMessage(data?.message ?? "Account created.");
    setLoading(false);
    setTimeout(() => router.push("/login"), 700);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-emerald-950/30">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Create your owner account</h1>
        <p className="mt-2 text-sm text-slate-300">Set up the building dashboard and begin publishing visitor routes.</p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Name</span>
            <input name="name" type="text" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-400" placeholder="Alex Johnson" />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Email</span>
            <input name="email" type="email" required className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="owner@yourbuilding.com" />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Password</span>
            <input name="password" type="password" required minLength={8} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="********" />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Confirm password</span>
            <input name="confirmPassword" type="password" required minLength={8} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="********" />
          </label>

          <button type="submit" disabled={loading} className="w-full rounded-2xl bg-emerald-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Creating account..." : "Create account"}
          </button>

          {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
        </form>

        <p className="mt-6 text-sm text-slate-400">
          Already have an account? <Link href="/login" className="text-emerald-300 underline">Sign in</Link>
        </p>
      </div>
    </main>
  );
}
