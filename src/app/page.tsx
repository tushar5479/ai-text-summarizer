"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSummarize = async () => {
    if (!text.trim()) {
      setSummary("Please enter some text first.");
      return;
    }

    setLoading(true);
    setSummary("");
    setCopied(false);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSummary(data.error || "Something went wrong.");
        return;
      }

      setSummary(data.summary || "No summary received.");
    } catch (error) {
      setSummary("Failed to connect with API route.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!summary) return;

    await navigator.clipboard.writeText(summary);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-zinc-900 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold mb-2">AI Text Summarizer</h1>

        <p className="text-zinc-400 mb-6">
          Paste your text and generate AI summaries instantly.
        </p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          className="w-full h-60 bg-zinc-800 border border-zinc-700 rounded-xl p-4 outline-none resize-none mb-4"
        />

        <button
          onClick={handleSummarize}
          disabled={loading}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate Summary"}
        </button>

        {summary && (
          <div className="mt-6 bg-zinc-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold">Summary</h2>

              <button
                onClick={handleCopy}
                className="bg-zinc-700 hover:bg-zinc-600 px-3 py-1 rounded-lg text-sm transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <p className="text-zinc-300 leading-7 whitespace-pre-wrap">
              {summary}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}