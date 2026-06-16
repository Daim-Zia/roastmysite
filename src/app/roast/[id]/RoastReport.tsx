"use client";

import { RoastResult } from "@/types";

const severityColors = {
  critical: "bg-red-500/10 border-red-500/20 text-red-400",
  moderate: "bg-orange-500/10 border-orange-500/20 text-orange-400",
  suggestion: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
};

const severityLabels = {
  critical: "Critical",
  moderate: "Moderate",
  suggestion: "Suggestion",
};

export default function RoastReport({ roast }: { roast: RoastResult }) {
  if (roast.status === "pending") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
            <svg className="animate-spin h-8 w-8 text-red-400" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">Cooking your roast...</h1>
          <p className="text-zinc-400">This usually takes about 60 seconds. Refresh in a moment.</p>
        </div>
      </div>
    );
  }

  if (roast.status === "failed") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">😵</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Roast failed</h1>
          <p className="text-zinc-400 mb-6">
            Something went wrong while analyzing your site. This could be because the site is behind a login, 
            blocks bots, or took too long to load.
          </p>
          <a
            href="/"
            className="inline-flex px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-semibold"
          >
            Try Again
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            Roast Complete
          </div>
          <h1 className="text-4xl font-bold mb-2">Your Website Roast</h1>
          <p className="text-zinc-400">
            <a href={roast.url} className="text-red-400 hover:text-red-300 underline underline-offset-2">
              {roast.url}
            </a>
          </p>
        </div>

        {/* Score */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-4 border-red-500/30 bg-red-500/5 mb-4">
            <span className={`text-4xl font-bold ${roast.score >= 70 ? 'text-green-400' : roast.score >= 40 ? 'text-orange-400' : 'text-red-400'}`}>
              {roast.score}
            </span>
          </div>
          <p className="text-zinc-500 text-sm">out of 100</p>
          {roast.score < 40 && (
            <p className="text-red-400 mt-2">😬 Yikes. Your site has some serious issues.</p>
          )}
          {roast.score >= 40 && roast.score < 70 && (
            <p className="text-orange-400 mt-2">🤔 Room for improvement.</p>
          )}
          {roast.score >= 70 && (
            <p className="text-green-400 mt-2">👍 Not bad! A few tweaks and you&apos;re golden.</p>
          )}
        </div>

        {/* Critiques */}
        <div className="space-y-4 mb-12">
          <h2 className="text-2xl font-bold mb-6">Issues Found</h2>
          {roast.critiques.map((critique, i) => (
            <div
              key={i}
              className={`p-5 rounded-xl border ${severityColors[critique.severity]}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium uppercase tracking-wider opacity-80">
                      {severityLabels[critique.severity]}
                    </span>
                    <span className="text-xs opacity-50">·</span>
                    <span className="text-xs opacity-60">{critique.category}</span>
                  </div>
                  <h3 className="font-semibold text-lg">{critique.title}</h3>
                  <p className="mt-1 opacity-80">{critique.description}</p>
                  <div className="mt-3 pt-3 border-t border-current/10">
                    <p className="text-sm">
                      <span className="font-medium">Fix: </span>
                      {critique.fix}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Share */}
        <div className="text-center py-8 border-t border-zinc-800">
          <p className="text-zinc-500 mb-4">Know someone who needs their site roasted?</p>
          <a
            href="/"
            className="inline-flex px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-semibold hover:from-red-500 hover:to-orange-500 transition-all"
          >
            Roast Another Site
          </a>
        </div>
      </div>
    </div>
  );
}
