"use client";

import { useState } from "react";

const sample =
  "Students failing to remit the prescribed fee on or before the stipulated deadline shall incur a late payment penalty of ₹500.";

export default function Home() {
  const [documentText, setDocumentText] = useState("");
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!documentText.trim()) {
      setError("Paste some text before continuing.");
      return;
    }

    setError("");
    setResult("");
    setLoading(true);

    try {
      const response = await fetch("/api/simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: documentText,
          language,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Something went wrong.");
      }

      if (!response.body) {
        throw new Error("No response received from the server.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        setResult((previous) => previous + decoder.decode(value, { stream: true }));
      }

      const remaining = decoder.decode();
      if (remaining) {
        setResult((previous) => previous + remaining);
      }
    } catch (err) {
      setError(err.message || "Unable to simplify. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#252922]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#e8e6df] px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#274c38] text-lg font-bold text-white">P</span>
          <span className="text-xl font-bold tracking-tight">plain<span className="text-[#66816b]">talk.</span></span>
        </div>
        <span className="hidden text-sm text-[#77796f] sm:block">Built for everyday understanding</span>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#66816b]">Read less. Understand more.</p>
          <h1 className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Complex words.<br /><span className="text-[#66816b]">Clear meaning.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-[#77796f]">
            Paste a complicated document and understand what it actually means, what matters, and what you need to do next.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-[#e8e6df] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Original text</h2>
                <p className="mt-1 text-sm text-[#77796f]">Paste the words you want to understand.</p>
              </div>
              <span className="rounded-full bg-[#eef2ec] px-3 py-1 text-xs font-medium text-[#66816b]">Input</span>
            </div>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <label className="text-sm font-medium">Document content</label>
              <button type="button" onClick={() => { setDocumentText(sample); setResult(""); setError(""); }} className="text-sm font-medium text-[#66816b] hover:underline">
                Try an example
              </button>
            </div>

            <textarea
              value={documentText}
              maxLength={10000}
              onChange={(e) => { setDocumentText(e.target.value); setError(""); }}
              placeholder="Paste a college circular, official notice, agreement or complicated paragraph..."
              className="min-h-64 w-full resize-y rounded-2xl border border-[#e8e6df] bg-[#faf9f6] p-4 text-sm leading-7 outline-none placeholder:text-[#a5a69c] focus:border-[#66816b]"
            />

            <div className="mt-2 flex justify-between text-xs text-[#929487]">
              <button type="button" onClick={() => { setDocumentText(""); setResult(""); setError(""); }} className="hover:text-[#252922]">Clear text</button>
              <span>{documentText.length.toLocaleString()}/10,000 characters</span>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-medium">Explain it in</p>
              <div className="grid grid-cols-2 gap-2">
                {["English", "Tanglish"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLanguage(item)}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                      language === item
                        ? "border-[#66816b] bg-[#eef2ec] text-[#274c38]"
                        : "border-[#e8e6df] text-[#77796f]"
                    }`}
                  >
                    {item === "English" ? "Simple English" : "Tanglish"}
                  </button>
                ))}
              </div>
            </div>

            {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-[#274c38] px-5 py-4 font-semibold text-white transition hover:bg-[#1c3829] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Making it simple..." : "Make it simple →"}
            </button>
          </form>

          <section className="rounded-3xl border border-[#e8e6df] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">The plain version</h2>
                <p className="mt-1 text-sm text-[#77796f]">Clarity, without the complicated words.</p>
              </div>
              <span className="rounded-full bg-[#f3eee4] px-3 py-1 text-xs font-medium text-[#9b7942]">Output</span>
            </div>

            <div aria-live="polite" className="min-h-[430px] rounded-2xl border border-dashed border-[#e8e6df] bg-[#faf9f6] p-6">
              {loading && !result && (
                <div className="flex min-h-80 flex-col items-center justify-center text-center">
                  <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#e8e6df] border-t-[#66816b]" />
                  <p className="font-medium">Understanding your document...</p>
                  <p className="mt-2 text-sm text-[#929487]">Your explanation is on its way.</p>
                </div>
              )}

              {!loading && !result && !error && (
                <div className="flex min-h-80 flex-col items-center justify-center text-center">
                  <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-[#eef2ec] text-3xl text-[#66816b]">Aa</div>
                  <h3 className="text-lg font-medium">Goodbye, confusing words.</h3>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#929487]">
                    Your simple explanation, key points, important dates and next steps will appear here.
                  </p>
                </div>
              )}

              {result && (
                <div className="whitespace-pre-wrap text-sm leading-7 text-[#42483f]">{result}</div>
              )}

              {loading && result && (
                <p className="mt-4 animate-pulse text-xs text-[#66816b]">Generating explanation...</p>
              )}
            </div>

            <p className="mt-5 text-xs leading-5 text-[#929487]">
              AI can make mistakes. Always verify important dates, amounts and decisions with the original document.
            </p>
          </section>
        </div>

        <footer className="mt-12 text-center text-xs text-[#929487]">Understanding should be for everyone.</footer>
      </div>
    </main>
  );
}
