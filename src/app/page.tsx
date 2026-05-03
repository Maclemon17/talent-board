"use client";

import { useState } from "react";
import { ApplicationForm } from "@/components/ApplicationForm";
import { CandidateList } from "@/components/CandidateList";

type View = "apply" | "applications";

export default function HomePage() {
  const [activeView, setActiveView] = useState<View>("apply");
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setRefreshKey((k) => k + 1);
    // Optionally switch to the applications view after submit
    setTimeout(() => setActiveView("applications"), 500);
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans">
      {/* ── Nav ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-10 border-b border-neutral-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
              <span className="text-sm text-white">✦</span>
            </div>
            <span className="text-sm font-semibold tracking-tight text-neutral-900">
              TalentBoard
            </span>
          </div>

          {/* Tab switcher */}
          <nav className="flex items-center gap-1 rounded-xl bg-neutral-100 p-1">
            {(["apply", "applications"] as View[]).map((view) => (
              <button
                key={view}
                onClick={() => setActiveView(view)}
                className={[
                  "rounded-lg px-4 py-1.5 text-xs font-medium capitalize transition-all duration-150",
                  activeView === view
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700",
                ].join(" ")}
              >
                {view === "apply" ? "Apply" : "Applications"}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Main ──────────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        {activeView === "apply" ? (
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            {/* Left: context panel */}
            <aside className="flex flex-col gap-6">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-500">
                  We're hiring
                </p>
                <h1 className="text-2xl font-bold leading-snug tracking-tight text-neutral-900">
                  Join our team.
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  We're building tools that help teams work better. Tell us who
                  you are and why you're the right fit.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  ["⚡", "Fast review", "We respond to all applications within 5 business days."],
                  ["🌍", "Remote-first", "Work from anywhere. We have folks across 12 countries."],
                  ["📈", "Grow fast", "Ship real products, get real feedback, grow quickly."],
                ].map(([icon, title, desc]) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-xl border border-neutral-100 bg-white p-4"
                  >
                    <span className="text-xl" aria-hidden>{icon}</span>
                    <div>
                      <p className="text-xs font-semibold text-neutral-800">{title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-neutral-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right: form */}
            <section className="rounded-2xl border border-neutral-100 bg-white p-8 shadow-sm">
              <div className="mb-7">
                <h2 className="text-lg font-semibold text-neutral-900">
                  Your application
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  All fields marked <span className="text-rose-400">*</span> are required.
                </p>
              </div>
              <ApplicationForm onSuccess={handleSuccess} />
            </section>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                Applications
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Manage and review incoming candidate applications.
              </p>
            </div>
            <CandidateList refreshKey={refreshKey} />
          </div>
        )}
      </main>
    </div>
  );
}
