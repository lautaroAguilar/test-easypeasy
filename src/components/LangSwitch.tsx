"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

type Labels = { label: string } & Record<Locale, string>;

export default function LangSwitch({
  current,
  t,
}: {
  current: Locale;
  t: Labels;
}) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
  return (
    <nav className="lang-switch" aria-label={t.label}>
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? "page" : undefined}
          aria-label={t[l]}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
