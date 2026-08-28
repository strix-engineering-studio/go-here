"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Shield, LockKeyhole, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setMessage(null)

    const formData = new FormData(event.currentTarget)
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
    })

    if (response.ok) {
      router.push("/dashboard")
      router.refresh()
      return
    }

    const payload = await response.json().catch(() => null)
    setMessage(payload?.message ?? "Unable to sign in")
    setLoading(false)
  }

  return (
    <section className="flex min-h-screen items-center bg-slate-950 px-5 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.95fr]">
        <div className="space-y-6 rounded-[36px] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-400/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-emerald-300">
            <Shield className="size-3.5" />
            GoHere Owner
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">Manage the building experience.</h1>
          <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Configure your building, floors, rooms, route graph, visitor QR points, and publishing flow from a single dashboard.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoTile title="Building setup" description="Update the primary location profile and map metadata." />
            <InfoTile title="Navigation" description="Shape the route graph and accessibility flow." />
            <InfoTile title="QR access" description="Activate visitor checkpoints and destination links." />
            <InfoTile title="Publish" description="Share the final route and visitor experience." />
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 rounded-[36px] border border-slate-800 bg-[#07111f]/90 p-8 shadow-2xl">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Email</span>
            <div className="flex items-center gap-3 rounded-3xl border border-slate-700 bg-black/25 px-4 py-3">
              <Mail className="size-4 text-slate-400" />
              <input name="email" type="email" required placeholder="owner@yourbuilding.com" className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
            </div>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            <span>Password</span>
            <div className="flex items-center gap-3 rounded-3xl border border-slate-700 bg-black/25 px-4 py-3">
              <LockKeyhole className="size-4 text-slate-400" />
              <input name="password" type="password" required placeholder="••••••••" className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
            </div>
          </label>

          <Button type="submit" disabled={loading} className="w-full bg-emerald-400 px-5 py-3 text-sm font-medium text-slate-950 hover:bg-emerald-300">
            {loading ? "Signing in..." : "Open dashboard"}
          </Button>

          <div className="flex items-center justify-between text-sm text-slate-300">
            <Link href="/signup" className="text-emerald-300 underline">Create account</Link>
            <Link href="/forgot-password" className="text-slate-300 underline">Forgot password?</Link>
          </div>

          {message ? <p className="text-sm text-rose-300">{message}</p> : null}
        </form>
      </div>
    </section>
  )
}

function InfoTile({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-[28px] border border-slate-700 bg-slate-950/60 p-4">
      <p className="text-sm font-medium text-white">{title}</p>
      <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
    </div>
  )
}
