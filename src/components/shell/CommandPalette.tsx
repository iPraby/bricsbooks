"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, RETAIL_PRODUCTS } from "@/data/mockData";
import { DeepLinkTarget, PrimarySection } from "@/types/brics";

interface CommandHit {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  section: PrimarySection;
  target: DeepLinkTarget;
}

export function CommandPalette({
  openRef,
}: {
  openRef: React.MutableRefObject<(() => void) | null>;
}) {
  const {
    posts,
    wholesaleListings,
    news,
    courses,
    jobs,
    deals,
    govTenders,
    govClearances,
    navigateTo,
    setSearchQuery,
  } = useBrics();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    openRef.current = () => {
      setQuery("");
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openRef.current?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      openRef.current = null;
    };
  }, [openRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const allHits = useMemo<CommandHit[]>(() => {
    const items: CommandHit[] = [];
    for (const p of posts) {
      items.push({
        id: `p-${p.id}`,
        group: "BricsStream Posts",
        title: `${COUNTRY_FLAGS[p.country]} ${p.author} (${p.channel})`,
        subtitle: p.content.slice(0, 72),
        section: "social",
        target: { socialTab: "feed" },
      });
    }
    for (const prod of RETAIL_PRODUCTS) {
      items.push({
        id: `b2c-${prod.id}`,
        group: "BricsMart Retail",
        title: `${COUNTRY_FLAGS[prod.country]} ${prod.title}`,
        subtitle: `${prod.category} • ${prod.seller}`,
        section: "commerce",
        target: { commerceTab: "b2c" },
      });
    }
    for (const w of wholesaleListings) {
      items.push({
        id: `b2b-${w.id}`,
        group: "BricsTrade Wholesale",
        title: `${COUNTRY_FLAGS[w.country]} ${w.title}`,
        subtitle: `${w.category} • ${w.supplier}`,
        section: "commerce",
        target: { commerceTab: "b2b" },
      });
    }
    for (const n of news) {
      items.push({
        id: `n-${n.id}`,
        group: "BricsPulse News",
        title: n.title,
        subtitle: `${n.category} • ${n.factCheck.verdict} (${n.factCheck.confidence}%)`,
        section: "news",
        target: {},
      });
    }
    for (const c of courses) {
      items.push({
        id: `c-${c.id}`,
        group: "BricsLearn Courses",
        title: c.title,
        subtitle: `${c.school} • ${c.credentialType} • ${c.instructor}`,
        section: "courses",
        target: { coursesTab: "catalog", selectedCourseId: c.id },
      });
    }
    for (const j of jobs) {
      items.push({
        id: `j-${j.id}`,
        group: "BRICS+ Talent Jobs",
        title: `${COUNTRY_FLAGS[j.country]} ${j.title}`,
        subtitle: `${j.company} • ${j.mode} • ${j.requiredSchool}`,
        section: "courses",
        target: { coursesTab: "talent" },
      });
    }
    for (const d of deals) {
      items.push({
        id: `d-${d.id}`,
        group: "BricsVentures Deals",
        title: `${COUNTRY_FLAGS[d.country]} ${d.startupName}`,
        subtitle: `${d.sector} • ${d.stage} • ${d.founder}`,
        section: "investors",
        target: {},
      });
    }
    for (const t of govTenders) {
      items.push({
        id: `gt-${t.id}`,
        group: "BricsGov Tenders",
        title: `${COUNTRY_FLAGS[t.country]} ${t.title}`,
        subtitle: t.agency,
        section: "gov",
        target: { govTab: "tenders" },
      });
    }
    for (const cl of govClearances) {
      items.push({
        id: `gc-${cl.id}`,
        group: "BricsGov Clearances",
        title: `${cl.type}: ${cl.applicant}`,
        subtitle: `${cl.ref} • ${cl.status}`,
        section: "gov",
        target: { govTab: "clearances" },
      });
    }
    return items;
  }, [posts, wholesaleListings, news, courses, jobs, deals, govTenders, govClearances]);

  const groupedHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? allHits.filter(
          (h) =>
            h.title.toLowerCase().includes(q) ||
            h.subtitle.toLowerCase().includes(q) ||
            h.group.toLowerCase().includes(q)
        )
      : allHits.slice(0, 14);
    const map = new Map<string, CommandHit[]>();
    for (const hit of matched.slice(0, 28)) {
      const arr = map.get(hit.group) ?? [];
      arr.push(hit);
      map.set(hit.group, arr);
    }
    return Array.from(map.entries());
  }, [allHits, query]);

  const totalCount = groupedHits.reduce((s, [, list]) => s + list.length, 0);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="cmd-palette-title"
      className="m-auto mt-16 w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
        <label htmlFor="cmd-palette-input" id="cmd-palette-title" className="visually-hidden">
          Cross-module BRICSbooks search
        </label>
        <input
          ref={inputRef}
          id="cmd-palette-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts, products, news, courses, jobs, deals, tenders..."
          className="flex-1 bg-transparent text-sm outline-none"
        />
        <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
          ESC
        </span>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close Command Search"
          className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-96 space-y-3 overflow-y-auto p-3">
        {totalCount === 0 ? (
          <p className="py-8 text-center text-xs text-[var(--text-secondary)]">
            No matches across all 8 BRICSbooks modules for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          groupedHits.map(([group, hits]) => (
            <div key={group}>
              <div className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {group} ({hits.length})
              </div>
              <div className="space-y-1">
                {hits.map((hit) => (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => {
                      navigateTo(hit.section, hit.target);
                      if (query.trim()) setSearchQuery(query.trim());
                      dialogRef.current?.close();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs transition hover:bg-[var(--bg-elevated)]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{hit.title}</div>
                      <div className="truncate text-[11px] text-[var(--text-secondary)]">
                        {hit.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </dialog>
  );
}
