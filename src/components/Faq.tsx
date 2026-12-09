"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/Container";
import { homeFaqs, type FaqItem } from "@/content/faqs";
import { cn } from "@/lib/cn";
import { useI18n } from "@/lib/i18n/client";

export function Faq({ items }: { items?: FaqItem[] }) {
  const { t, deep } = useI18n();
  const list = deep(items ?? homeFaqs);
  const [open, setOpen] = useState(0);

  return (
    <Section className="pt-10 pb-10 sm:pt-12 sm:pb-12">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>{t("FAQ")}</Eyebrow>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            {t("Straight answers before you sign")}
          </h2>
          <p className="mt-4 max-w-sm text-muted">
            {t("The questions every buyer asks us — on cost, ownership, and how the work actually runs.")}
          </p>
        </div>
        <div className="divide-y divide-line">
          {list.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="text-[15px] font-semibold text-navy">
                    <span className="mr-3 text-muted">{String(index + 1).padStart(2, "0")}</span>
                    {item.question}
                  </span>
                  <ChevronDown className={cn("shrink-0 text-muted transition", isOpen && "rotate-180")} size={18} />
                </button>
                {isOpen ? <p className="pb-5 text-sm leading-7 text-muted">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
