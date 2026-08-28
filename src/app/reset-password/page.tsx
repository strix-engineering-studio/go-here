"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<ResetPasswordFallback />}>
      <ResetPasswordContent />
    </Suspense>
  );
}

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = searchParams.get("token") ?? "";
    if (!token) {
      setMessage("Missing reset token.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    setLoading(true);
    setMessage(null);

    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password, confirmPassword }),
    });

    const data = await response.json().catch(() => null);
    setMessage(data?.message ?? "Unable to reset your password.");
    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Choose a new password</h1>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">New password</span>
            <input name="password" type="password" required minLength={8} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="********" />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Confirm password</span>
            <input name="confirmPassword" type="password" required minLength={8} className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none placeholder:text-slate-500 focus:border-emerald-400" placeholder="********" />
          </label>

          <button type="submit" disabled={loading} className="w-full rounded-2xl bg-emerald-400 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Updating..." : "Update password"}
          </button>
        </form>

        {message ? <p className="mt-5 text-sm text-emerald-300">{message}</p> : null}

        <p className="mt-6 text-sm text-slate-400">
          <Link href="/login" className="text-emerald-300 underline">Back to login</Link>
        </p>
      </div>
    </main>
  );
}

function ResetPasswordFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Choose a new password</h1>
        <p className="mt-4 text-slate-300">Loading reset form...</p>
      </div>
    </main>
  );
}
