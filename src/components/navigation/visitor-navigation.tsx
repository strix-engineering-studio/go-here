"use client";

import { useMemo, useState } from "react";

import { aStarRoute, demoDestinations, demoGraph, demoNodes, findDestinationMatches } from "@/lib/navigation";

export function VisitorNavigation() {
  const [query, setQuery] = useState("Room 105");
  const [currentLocation, setCurrentLocation] = useState("main-entrance");

  const destinationMatches = useMemo(() => {
    const matches = findDestinationMatches(demoDestinations, query);
    return matches.slice(0, 4);
  }, [query]);

  const selectedDestination = destinationMatches[0] ?? demoDestinations[0];
  const route = useMemo(() => {
    const result = aStarRoute(demoGraph, currentLocation, selectedDestination.nodeId, {
      accessible: true,
      avoidStairs: false,
      preferElevator: false,
    });

    return result ?? {
      nodes: [currentLocation, selectedDestination.nodeId],
      distance: 0,
      estimatedTime: 0,
      instructions: ["No route available."],
    };
  }, [currentLocation, selectedDestination.nodeId]);

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-emerald-400">GoHere</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Where do you want to go?</h2>
        </div>
        <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
          QR + map
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs uppercase tracking-[0.26em] text-slate-400">Destination</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-white outline-none ring-0 placeholder:text-slate-500"
          placeholder="Search destination..."
        />
      </label>

      <label className="mt-4 block">
        <span className="mb-2 block text-xs uppercase tracking-[0.26em] text-slate-400">Current location</span>
        <select
          value={currentLocation}
          onChange={(event) => setCurrentLocation(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-base text-white outline-none"
        >
          {demoNodes.slice(0, 7).map((node) => (
            <option key={node.id} value={node.id}>
              {node.label ?? node.id}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60">
        <div className="flex h-36 items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(62,170,110,0.26),_transparent_45%)]">
          <div className="relative h-24 w-52 rounded-xl border border-dashed border-slate-600 bg-slate-950/30">
            <div className="absolute left-7 top-7 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.8)]" />
            <div className="absolute left-12 top-10 h-8 w-20 border-t border-emerald-400/70" />
            <div className="absolute right-12 top-12 h-3 w-3 rounded-full bg-amber-300" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
        <span>Route</span>
        <span>{route.distance}m · {route.estimatedTime}s</span>
      </div>

      <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-slate-900/60 p-3 text-sm text-slate-200">
        {route.instructions.map((instruction) => (
          <p key={instruction}>{instruction}</p>
        ))}
      </div>

      <button className="mt-5 w-full rounded-2xl bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">
        Start navigation
      </button>
    </div>
  );
}
