"use client";

import { Check } from "lucide-react";
import { trackComparison as trackComparisonSource } from "@/content/pricing";
import { useI18n } from "@/lib/i18n/client";

export function TrackComparisonTable() {
  const { t, deep } = useI18n();
  const trackComparison = deep(trackComparisonSource);
  return (
    <>
      <div className="mt-8 grid gap-3 md:hidden">
        {trackComparison.map((row) => (
          <article key={row.dimension} className="rounded-2xl border border-black/8 bg-white p-4">
            <h3 className="text-sm font-bold text-navy">{row.dimension}</h3>
            <dl className="mt-3 grid gap-3">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-navy">{t("With AI")}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{row.ai}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-navy">{t("Without AI")}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{row.manual}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    <div
      tabIndex={0}
      role="region"
      aria-label={t("AI-assisted versus hand-crafted delivery comparison")}
      className="mt-8 hidden overflow-x-auto rounded-[28px] border border-black/8 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:block"
    >
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="px-6 py-4 font-semibold text-muted">
              &nbsp;
            </th>
            <th scope="col" className="px-6 py-4 font-bold text-navy">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-accent-2" strokeWidth={3} />
                {t("With AI")}
              </span>
            </th>
            <th scope="col" className="px-6 py-4 font-bold text-navy">
              {t("Without AI")}
            </th>
          </tr>
        </thead>
        <tbody>
          {trackComparison.map((row) => (
            <tr key={row.dimension} className="border-b border-line last:border-0">
              <th scope="row" className="px-6 py-4 align-top font-medium text-navy">
                {row.dimension}
              </th>
              <td className="px-6 py-4 align-top text-muted">{row.ai}</td>
              <td className="px-6 py-4 align-top text-muted">{row.manual}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}
