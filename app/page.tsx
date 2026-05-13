"use client";

import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState(false);

  const handleAnalyze = () => {
    setResult(true);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-6xl font-bold mb-4">Rate My LinkedIn</h1>

        <p className="text-gray-400 text-lg mb-10">
          AI-powered LinkedIn profile analyzer for students, creators, and professionals.
        </p>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
          <textarea
            placeholder="Paste your LinkedIn About section or profile text here..."
            className="w-full h-48 bg-black border border-zinc-700 rounded-xl p-4 text-white outline-none resize-none"
          />

          <button
            onClick={handleAnalyze}
            className="mt-6 w-full bg-white text-black font-semibold py-4 rounded-xl hover:opacity-90 transition"
          >
            Analyze Profile
          </button>

          {result && (
            <div className="mt-6 space-y-4 text-left">
              <div className="bg-black border border-zinc-700 rounded-xl p-5">
                <p className="text-zinc-400 text-sm mb-2">Profile Score</p>
                <h2 className="text-4xl font-bold">82/100</h2>
              </div>

              <div className="bg-black border border-zinc-700 rounded-xl p-5">
                <p className="text-zinc-400 text-sm mb-2">Strengths</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Strong learning mindset</li>
                  <li>International business background</li>
                  <li>Clear motivation to grow</li>
                </ul>
              </div>

              <div className="bg-black border border-zinc-700 rounded-xl p-5">
                <p className="text-zinc-400 text-sm mb-2">Weaknesses</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Needs clearer positioning</li>
                  <li>Limited quantified achievements</li>
                </ul>
              </div>

              <div className="bg-black border border-zinc-700 rounded-xl p-5">
                <p className="text-zinc-400 text-sm mb-2">Better Headline</p>
                <h3 className="text-xl font-semibold">
                  Aspiring Digital Marketing & Business Professional
                </h3>
              </div>

              <div className="bg-black border border-zinc-700 rounded-xl p-5">
                <p className="text-zinc-400 text-sm mb-2">Recruiter Impression</p>
                <p className="leading-relaxed text-zinc-200">
                  Looks motivated and eager to grow with strong international exposure,
                  but the profile could benefit from clearer role positioning and more
                  measurable achievements.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}