"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import type { Lang, Region } from "./config";
import { localize, localizeDeep, type I18n } from "./localize";

type Ctx = I18n & {
  t: (text: string) => string;
  deep: <T>(value: T) => T;
};

const I18nContext = createContext<Ctx>({
  lang: "en",
  region: "intl",
  t: (text) => text,
  deep: (value) => value,
});

export function I18nProvider({ lang, region, children }: { lang: Lang; region: Region; children: ReactNode }) {
  const t = useCallback((text: string) => localize(text, { lang, region }), [lang, region]);
  const deep = useCallback(<T,>(value: T) => localizeDeep(value, { lang, region }), [lang, region]);
  const value = useMemo(() => ({ lang, region, t, deep }), [lang, region, t, deep]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  return useContext(I18nContext);
}
