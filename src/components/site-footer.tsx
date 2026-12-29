import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-auto border-t border-line px-5 py-6 text-sm text-sage">
      <div className="mx-auto flex max-w-6xl flex-col gap-2">
        <p>{t("footerDisclosure", locale)}</p>
        <p>{t("footerLine", locale)}</p>
      </div>
    </footer>
  );
}
