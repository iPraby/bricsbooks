"use client";

import React, { useEffect, useRef } from "react";
import { Download, Printer, ShieldCheck, X } from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS } from "@/data/mockData";
import { getTranslations } from "@/data/i18n";
import { DeterministicQrSvg } from "@/components/visuals/BricsVisuals";

export function PassVoucherModal() {
  const { activeVoucher, closeVoucher, language, showToast } = useBrics();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const t = getTranslations(language);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeVoucher && !dialog.open) {
      dialog.showModal();
    } else if (!activeVoucher && dialog.open) {
      dialog.close();
    }
  }, [activeVoucher]);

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

  const handleDownloadJson = () => {
    if (!activeVoucher) return;
    const blob = new Blob([JSON.stringify(activeVoucher, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bricsbooks-${activeVoucher.kind}-${activeVoucher.refCode}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${activeVoucher.refCode}.json`);
  };

  return (
    <dialog
      ref={dialogRef}
      data-voucher-modal="true"
      {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
      aria-labelledby="voucher-modal-title"
      onClose={() => closeVoucher()}
      className="m-auto w-full max-w-lg rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      {activeVoucher && (
        <div>
          <div className="brics-ribbon h-1.5 w-full" />
          <div className="flex items-start justify-between border-b border-[var(--border-subtle)] px-5 py-4">
            <div>
              <span className="mod-soft inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">
                <ShieldCheck className="h-3 w-3" />
                <span>BricsID Verified {activeVoucher.kind}</span>
              </span>
              <h1 id="voucher-modal-title" className="mt-1.5 text-base font-bold leading-snug">
                {activeVoucher.title}
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">{activeVoucher.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.close}
              className="no-print rounded-lg p-1.5 hover:bg-[var(--bg-elevated)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4 p-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-slate-900 to-teal-950 p-4 text-white">
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-teal-300">
                  Reference Code
                </div>
                <div className="font-mono text-base font-extrabold">{activeVoucher.refCode}</div>
                <div className="text-slate-300">
                  {COUNTRY_FLAGS[activeVoucher.country]} {activeVoucher.holderName}
                </div>
                <div className="font-mono text-[11px] text-slate-300">
                  {activeVoucher.bricsIdNumber}
                </div>
              </div>
              <DeterministicQrSvg value={`${activeVoucher.refCode}:${activeVoucher.bricsIdNumber}`} size={92} />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                <div className="text-[10px] font-semibold uppercase text-[var(--text-secondary)]">
                  Status
                </div>
                <div className="mt-0.5 font-bold text-emerald-600 dark:text-emerald-400">
                  {activeVoucher.status}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                <div className="text-[10px] font-semibold uppercase text-[var(--text-secondary)]">
                  Issued
                </div>
                <div className="mt-0.5 font-bold">{activeVoucher.issuedAt}</div>
              </div>
              {activeVoucher.amountText && (
                <div className="col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
                  <div className="text-[10px] font-semibold uppercase text-[var(--text-secondary)]">
                    Local-Currency Amount
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold mod-text">
                    {activeVoucher.amountText}
                  </div>
                </div>
              )}
              {activeVoucher.meta.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5"
                >
                  <div className="text-[10px] font-semibold uppercase text-[var(--text-secondary)]">
                    {m.label}
                  </div>
                  <div className="mt-0.5 font-semibold">{m.value}</div>
                </div>
              ))}
            </div>

            <div className="no-print flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="mod-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 font-semibold"
              >
                <Printer className="h-4 w-4" />
                <span>{t.printPdf}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 font-semibold hover:mod-border"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadJson}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
