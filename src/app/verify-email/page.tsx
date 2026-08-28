"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<VerifyEmailFallback />}> 
      <VerifyEmailContent />
    </Suspense>
  );
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    const token = searchParams.get("token") ?? "";
    if (!token) {
      setStatus("error");
      setMessage("Missing verification token.");
      return;
    }

    async function verify() {
      setStatus("loading");
      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setStatus("error");
        setMessage(data?.message ?? "Verification failed.");
        return;
      }

      setStatus("success");
      setMessage(data?.message ?? "Email verified successfully.");
    }

    void verify();
  }, [searchParams]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 text-center shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Email verification</h1>
        <p className="mt-4 text-slate-300">{message}</p>

        {status === "success" ? (
          <Link href="/login" className="mt-8 inline-flex rounded-full bg-emerald-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-emerald-300">
            Go to login
          </Link>
        ) : null}
      </div>
    </main>
  );
}

function VerifyEmailFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-12 text-white">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-800 bg-slate-900/90 p-8 text-center shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.32em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold">Email verification</h1>
        <p className="mt-4 text-slate-300">Loading verification...</p>
      </div>
    </main>
  );
}
