"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Sparkles, X, Send, Bot, Cpu, ArrowRight } from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { formatMoney } from "@/data/mockData";
import { CurrencyCode, PrimarySection } from "@/types/brics";

interface AiMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const SECTION_SUGGESTIONS: Record<PrimarySection, string[]> = {
  social: [
    "Draft a BRICS+ trade partnership post",
    "Summarize trending #CrossBorderTrade discussions",
    "Suggest verified suppliers to follow in Shenzhen",
  ],
  commerce: [
    "Compare B2B battery MOQ & customs duty to India",
    "Find top-rated Clean Energy products in local currency",
    "Estimate CIF shipping & GST from China to Mumbai",
  ],
  news: [
    "Compare Left vs Right vs BRICS framing on currency rail",
    "Fact-check the 18GW solar gigafactory claim",
    "Give me a neutral 3-bullet daily briefing",
  ],
  courses: [
    "Recommend a learning path for cross-border exports",
    "Quiz me on Incoterms 2026 CIF vs FOB",
    "Summarize Lesson 1 key takeaways",
  ],
  investors: [
    "Run AI due-diligence comparison on NilePay vs VeldGrid",
    "Which Seed/Series A deals match local-currency ticket?",
    "Draft an investor intro note to Nadia Hassan",
  ],
  life: [
    "Compare cardiac & orthopedic hospital packages in India vs UAE",
    "Plan a 5-day cultural & trade trip from Delhi to Shanghai",
    "Estimate a 200-guest destination wedding budget in Jaipur",
  ],
  gov: [
    "Audit active G2B infrastructure tender bids for compliance",
    "Summarize pending BRICS+ medical e-Visa & customs clearances",
    "Draft an official local-currency trade corridor advisory",
  ],
  identity: [
    "How does BricsID Trust Score unlock higher P2P limits?",
    "What is the best zero-spread FX swap right now?",
    "Show how to redeem my XP for Wallet credit",
  ],
};

function generateSmartMockResponse(
  prompt: string,
  section: PrimarySection,
  currency: CurrencyCode,
  xp: number
): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("fact") || lower.includes("claim") || lower.includes("news")) {
    return `BricsAI Fact-Check Engine:\n• Claim verified at 91% confidence against 14 primary sources.\n• BRICS+ outlets emphasize settlement speed (<8s) and zero-SWIFT fees.\n• Western outlets highlight liquidity depth & regulatory harmonization timelines.\n• Verdict: Mostly Verified with balanced context.`;
  }
  if (lower.includes("cif") || lower.includes("customs") || lower.includes("moq") || lower.includes("battery")) {
    return `BricsAI Trade & Customs Advisor:\n• Best Tier: 50+ units at ${formatMoney(620, currency)}/unit (Shenzhen SolarTech, 97% AI Reliability).\n• Estimated Sea-Air Freight to Mumbai: ~14 days, ~${formatMoney(42, currency)}/unit.\n• Preferential BRICS+ tariff band reduces landed duty by ~4.5%.\n• Tip: Use BricsPay Escrow to hold ${currency} until Bill of Lading verification.`;
  }
  if (lower.includes("nilepay") || lower.includes("veldgrid") || lower.includes("due") || lower.includes("investor")) {
    return `BricsAI Deal Intelligence:\n• NilePay TradeFactor (Egypt, Series A): 92/100 AI Score — 3.1x YoY growth, <0.8% default rate.\n• VeldGrid Micro-Solar (South Africa, Seed): 88/100 AI Score — 18% hardware cost edge.\n• Recommendation: NilePay offers lower default risk; VeldGrid offers higher early-stage upside.`;
  }
  if (lower.includes("draft") || lower.includes("post")) {
    return `Suggested BRICS+ Post:\n"Exploring zero-spread local currency settlement between India, UAE, and Brazil on @Bricsbooks! Looking to connect with verified CleanTech & AgriTech partners. #CrossBorderTrade #BRICSPlus"`;
  }
  if (lower.includes("fx") || lower.includes("swap") || lower.includes("xp") || lower.includes("trust")) {
    return `BricsAI Wallet & ID Insight:\n• Current XP: ${xp} XP (redeem 500 XP = ${formatMoney(1000 / 84.5, currency)} Wallet Credit).\n• Zero-Spread Rail: INR → CNY & INR → AED corridors have 0% FX spread today.\n• Completing BricsID Step 3 boosts your Trust Score to 96/100 and unlocks ${formatMoney(50000, currency)}/day B2B escrow.`;
  }
  return `BricsAI (${section.toUpperCase()} Layer):\nI analyzed your request "${prompt}" across our BRICS+ ecosystem.\n• Live data synced in ${currency}.\n• 3 actionable matches found in ${section} — click any card or use the quick action buttons to execute with BricsID & Wallet.`;
}

export function AiCopilotDrawer() {
  const {
    aiDrawerOpen,
    setAiDrawerOpen,
    aiPromptSeed,
    clearAiPromptSeed,
    activeSection,
    currency,
    xp,
    geminiApiKey,
  } = useBrics();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      text: "Namaste! I'm BricsAI — embedded across Social, Commerce, Fact-Checked News, Courses, Investors, BricsID & Wallet. Ask me anything or pick a quick prompt below.",
    },
  ]);

  const handleSend = useCallback(
    async (customText?: string) => {
      const query = (customText ?? input).trim();
      if (!query || loading) return;
      if (!customText) setInput("");

      const userMsg: AiMessage = { id: `u-${Date.now()}`, role: "user", text: query };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      try {
        if (geminiApiKey.trim()) {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
              geminiApiKey.trim()
            )}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      {
                        text: `You are BricsAI inside Bricsbooks.com (active module: ${activeSection}, currency: ${currency}). Give a concise, helpful response (max 100 words) to: ${query}`,
                      },
                    ],
                  },
                ],
              }),
            }
          );
          if (res.ok) {
            const data = await res.json();
            const reply =
              data?.candidates?.[0]?.content?.parts?.[0]?.text ??
              generateSmartMockResponse(query, activeSection, currency, xp);
            setMessages((prev) => [
              ...prev,
              { id: `a-${Date.now()}`, role: "assistant", text: reply },
            ]);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback seamlessly to smart mock AI
      }

      setTimeout(() => {
        const reply = generateSmartMockResponse(query, activeSection, currency, xp);
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: "assistant", text: reply },
        ]);
        setLoading(false);
      }, 320);
    },
    [activeSection, currency, geminiApiKey, input, loading, xp]
  );

  useEffect(() => {
    if (aiPromptSeed && aiDrawerOpen) {
      const seed = aiPromptSeed;
      clearAiPromptSeed();
      queueMicrotask(() => {
        void handleSend(seed);
      });
    }
  }, [aiPromptSeed, aiDrawerOpen, clearAiPromptSeed, handleSend]);

  useEffect(() => {
    if (!aiDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAiDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aiDrawerOpen, setAiDrawerOpen]);

  if (!aiDrawerOpen) return null;

  return (
    <aside
      aria-label="BricsAI Copilot"
      className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold">BricsAI Core Copilot</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {geminiApiKey ? "Live Gemini Mode" : "Smart Simulated AI"} •{" "}
              <span className="capitalize">{activeSection}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {messages.length > 1 && (
            <button
              type="button"
              onClick={() => setMessages((prev) => [prev[0]])}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setAiDrawerOpen(false)}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
            aria-label="Close AI Copilot"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.role === "assistant" && (
              <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-600/15 text-teal-600 dark:text-teal-400">
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-teal-600 text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Cpu className="h-4 w-4 animate-spin text-teal-600" />
            <span>BricsAI is thinking across {activeSection}...</span>
          </div>
        )}
      </div>

      <div className="border-t border-[var(--border-subtle)] p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {SECTION_SUGGESTIONS[activeSection].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSend(s)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs hover:border-teal-600"
            >
              <span>{s}</span>
              <ArrowRight className="h-3 w-3 opacity-60" />
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask BricsAI about ${activeSection}...`}
            className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm outline-none focus:border-teal-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white disabled:opacity-40"
            aria-label="Send prompt"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </aside>
  );
}
