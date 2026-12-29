import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export function PhaseTwo({ locale }: { locale: Locale }) {
  return (
    <section id="phase2" className="mx-auto max-w-6xl px-5 py-8">
      <div className="border-t border-line pt-6">
        <p className="text-xs uppercase tracking-[0.14em] text-sage">
          {t("phase", locale)}
        </p>
        <h2 className="mt-2 font-serif text-2xl font-medium">
          {t("phaseTitle", locale)}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-line p-4">
            <h3 className="font-serif text-lg font-medium">{t("guidesTitle", locale)}</h3>
            <p className="mt-1.5 text-sm leading-6 text-sage">{t("guidesBody", locale)}</p>
          </div>
          <div className="rounded-2xl border border-dashed border-line p-4">
            <h3 className="font-serif text-lg font-medium">
              {t("partnersTitle", locale)}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-sage">
              {t("partnersBody", locale)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
