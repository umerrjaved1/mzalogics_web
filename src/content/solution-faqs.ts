import type { FaqItem } from "@/content/faqs";
import { aiFaqs } from "@/content/faqs";
import { getServicePage } from "@/content/service-pages";

/**
 * Buyer questions for each /solutions page, picked from the retired
 * /services pages (whose content still lives in service-pages.ts, which is
 * also where their Arabic translations are keyed). Each pick is
 * [old service slug, question]; a pick that no longer matches is dropped.
 */
const picks: Record<string, [string, string][]> = {
  "app-development": [
    ["android-app-development", "Native Android, or Flutter and React Native?"],
    ["flutter-app-development", "Is performance as good as native?"],
    ["android-app-development", "Do you publish the app to Google Play for us?"],
    ["ios-app-development", "Who owns the Apple developer account?"],
    ["android-app-development", "Can you take over an existing Android app?"],
  ],
  "web-platforms": [
    ["custom-web-application-development", "Which technology will you use?"],
    ["custom-web-application-development", "Can we start with a small first release?"],
    ["custom-web-application-development", "Can you integrate with our existing systems?"],
    ["backend-api-development", "Can you work with a backend we already have?"],
    ["saas-development", "Who owns the SaaS code and data?"],
  ],
  "ai-development": [
    ["ai-product-development", "How do you handle accuracy and hallucination?"],
    ["ai-automation-agentic-ai", "What stops an agent from doing something harmful?"],
  ],
  "product-design": [
    ["ui-ux-design", "Can we hire you for design only?"],
    ["ui-ux-design", "Do you design for right-to-left languages?"],
    ["mvp-development", "Can the prototype be reused in the build?"],
  ],
  "mvp-prototyping": [
    ["mvp-development", "What is the scope and prototype sprint?"],
    ["mvp-development", "How long does an MVP take?"],
    ["saas-development", "Do you help define the product, or only build it?"],
    ["mvp-development", "Can the prototype be reused in the build?"],
  ],
  cloud: [
    ["application-maintenance-devops", "Can you maintain an application someone else built?"],
    ["application-maintenance-devops", "Do you offer uptime guarantees?"],
    ["dedicated-engineering-teams", "Can your engineers work our time zone hours?"],
  ],
  cms: [
    ["custom-web-application-development", "Can you integrate with our existing systems?"],
    ["application-maintenance-devops", "Can you maintain an application someone else built?"],
    ["custom-web-application-development", "Can we start with a small first release?"],
  ],
};

export function getSolutionFaqs(slug: string): FaqItem[] {
  const picked = (picks[slug] ?? []).flatMap(([serviceSlug, question]) => {
    const found = getServicePage(serviceSlug)?.faqs.find((faq) => faq.question === question);
    return found ? [found] : [];
  });
  return slug === "ai-development" ? [...aiFaqs, ...picked] : picked;
}
