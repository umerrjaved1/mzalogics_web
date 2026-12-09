# MZA Logics — International Website Transformation Report

Branch: `intl-website-transformation`. Status: first implementation pass. Not every item in the brief is done; see "Not yet done".

## 1. Audit (existing site)

| # | Area | Problem | Why it matters | Recommendation | Priority | Status |
|---|------|---------|----------------|----------------|----------|--------|
| 1 | Architecture | No `/services` hub or dedicated pages for Android, iOS, Flutter, React Native, SaaS, MVP, AI automation, backend, dedicated teams. Only 7 broad `/solutions/*` pages. | Each service has distinct search intent; one page cannot rank for all. | 13 service pages under `/services/[slug]`. | Critical | **Done** |
| 2 | Architecture | No agency/partner page; no market pages. | Two of three conversion paths and the UAE/KSA/UK targeting had no landing page. | `/partners`, `/markets/{uae,saudi-arabia,uk}`. | High | **Done** |
| 3 | Navigation | No Services or Insights links; "Pricing" in main nav. | Brief's nav is Home, Services, Solutions, Work, About, Insights, Contact. | Added Services and Insights; footer links to partners and markets. | High | **Done** (Pricing kept: it hosts the published offer) |
| 4 | Analytics | Only Plausible loaded; none of the 10 required events existed. | Cannot measure the funnel. | `src/lib/analytics.ts`, GA4 via `NEXT_PUBLIC_GA_ID`, delegated click tracking, form and page events. | Critical | **Done**, untested in GA4 DebugView |
| 5 | Structured data | `serviceJsonLd` on `/solutions/*` hard-codes Offers (price 2150, etc.) that may not match visible pricing. | Brief: offer markup must match approved visible prices. | New service pages emit no offers. **Existing `/solutions/*` and `pricingJsonLd` still need a human check against the live price tables.** | High | Partly done |
| 6 | Claims | Copy states "50+ customers/products shipped", "30–40% fewer hours", "working prototype in week one", fixed "2–10 weeks" app timelines, and "$X starts" figures. | Brief forbids unverified stats and timelines before an approved scope. | Owner must confirm or remove each (see section 5). Not changed in this pass. | High | Open |
| 7 | Visual direction | Site is light-themed (paper/navy) with a dark CTA panel; brief specifies a dark #0E0926 identity. | Brand direction mismatch. | Needs a design decision; not changed. | Medium | Open |
| 8 | SEO | Sitemap lacked new pages; `serviceJsonLd` lists "Worldwide" and several countries as `areaServed`. | Accuracy of structured data. | Sitemap updated. `areaServed` left for owner review. | Medium | Partly done |
| 9 | Proof | Case studies are mostly Android apps; no project-state workflow (approved / anonymized / internal demo). | Brief requires each project labelled and gated. | Needs a `status` field on `CaseStudy` and filtering; not started. | High | Open |
| 10 | Forms | One lead form with many fields incl. file upload; no separate partner enquiry. | Brief wants three paths and minimal friction. | `/partners` currently routes to `/contact`. Add a `partner` kind to the form. | Medium | Open |
| 11 | Insights | Three articles only. | Thin for topical authority. | Content plan needed from the owner. | Low | Open |
| 12 | Accessibility / performance | Not measured in this pass. | — | Run Lighthouse and axe on the deployed build. | Medium | Open |

## 2. Recommended sitemap (implemented unless marked)

- `/` Home, `/services` and 13 `/services/*`, `/solutions` and 7 `/solutions/*` (existing)
- `/work` and `/work/*`, `/about`, `/insights`, `/contact`, `/pricing`, `/talent`, `/rescue`
- `/partners` (new), `/markets/uae`, `/markets/saudi-arabia`, `/markets/uk` (new)
- Not created: Qatar/USA/Germany/Netherlands pages, industry pages (no verified experience to base them on), hreflang (Arabic not yet human-reviewed).

## 3. Page-by-page changes

- **/services** (new): grouped hub, each card states the buyer problem.
- **/services/[slug]** (new, 13 pages): buyer problem, use cases, included, approach, technology, milestones, published work (only when an honest match exists; otherwise a stated "none yet"), unique FAQs, related services, CTA, breadcrumb/Service/FAQ JSON-LD, canonical, OG.
- **/partners** (new): agency delivery partner page. No invented rates, commissions or contract terms.
- **/markets/[slug]** (new): UAE, Saudi Arabia, UK. Contains only facts: time-zone difference, our hours, working-week note, services, honest "no local office" statement.
- **Header/footer/sitemap**: updated.
- **/pricing**: fires `pricing_viewed`. **/work/[slug]**: fires `case_study_viewed`. **LeadForm**: fires `lead_form_started` on first focus and `lead_form_submitted` on success.

## 4. Analytics events

| Event | Where | Status |
|-------|-------|--------|
| lead_form_started / lead_form_submitted | LeadForm | Implemented; not verified in GA4 |
| whatsapp_clicked / email_clicked / phone_clicked | Delegated listener on any wa.me, mailto:, tel: link | Implemented; not verified |
| pricing_viewed / case_study_viewed | Page mount | Implemented; not verified |
| prototype_offer_clicked | Links with `data-track="prototype_offer"` | Listener exists; **no link is tagged yet** |
| booking_started / booking_completed | — | **Not implemented**; no scheduler is configured (`NEXT_PUBLIC_CALENDAR_URL` empty) |
| qualified_lead / proposal_sent / deal_won | — | Needs the CRM or lead workflow to send them |

No personal data is sent: parameters are page path, form kind, project type and slug only. Set `NEXT_PUBLIC_GA_ID` to enable. Do not mark any event as a GA4 conversion until it has been confirmed in DebugView.

## 5. Missing content and owner confirmations

1. Is the "50+ customers" figure verifiable? Which can be named publicly?
2. Source for "30–40% fewer hours" and the "week-one prototype" claim.
3. The $390 scope-and-prototype sprint: approved terms, exclusions, conditions, what is and is not included. (Brief says do not invent screens, meetings, revisions or credits.)
4. Which projects are actual-client, anonymized or internal demos; written client permission for any named client.
5. Whether any iOS, Flutter, React Native, SaaS or agentic-AI project may be shown publicly. Those service pages currently list no proof.
6. Approved technology list (the pages list stacks the site already named; confirm the team can deliver each).
7. Real team information and photos (the team section is switched off).
8. Terms and privacy text review; any data-processing agreement template.
9. Arabic: fluent human reviewer before publication.
10. Whether a scheduler (Calendly or similar) will be used; GA4 and Search Console property IDs.
11. Public company email: currently a Gmail address.
12. Confirm Saturday/Sunday availability and any overlap-hour commitments stated on market pages.

## 6. Not yet done (honest list)

Dark-theme redesign, project-state workflow for case studies, industry and solution pages, partner-specific form fields, structured-data review of existing offers, hreflang, Lighthouse/axe/responsive QA, browser testing of the new pages and GA4 DebugView testing. The production build and type-check pass; the new pages have not yet been viewed in a browser.

## 7. QA checklist

- [x] `tsc --noEmit` clean; `next build` passes with all new routes
- [ ] View each new route at mobile, tablet and desktop widths
- [ ] Click every CTA on new pages
- [ ] Submit the lead form; confirm events in GA4 DebugView
- [ ] Validate JSON-LD in Google's Rich Results Test
- [ ] Verify sitemap lists all new URLs and robots allows them
- [ ] Lighthouse and axe on home, a service page and contact
- [ ] Review pricing JSON-LD against visible prices

## 8. Homepage update

Hero rewritten to the brief (new headline, copy, "Discuss Your Project" / "Explore Our Work"); unverified "50+ products shipped" stat removed from the hero. New sections in `src/components/home/IntlSections.tsx`: trust and positioning, 8 capabilities linking to service pages, problems we solve, 7-step process, why MZA Logics, grouped technology, final CTA. Kept: selected work, $390 deal strip, FAQ, lead form. **Still needs owner review:** the Testimonials section ("People who shipped with us") and the DealStrip copy, which I could not verify; new homepage strings have no Arabic translation yet and fall back to English.

## 9. Second pass (requirements re-check)

Done in this pass:
- **"Based in Lahore" removed** from all marketing copy, page titles, meta descriptions, the share image, the hero, the market pages, the About page and the homepage sections. Market pages say only that MZA Logics works remotely and has no local office. **Kept on purpose:** the postal address (contact page, footer, About "Visit", privacy policy, Organization schema), job locations on /careers, and the hidden team profiles. Tell me if those should go too.
- **Homepage Section 9:** scope and prototype sprint section, using the published price and credit terms from `starterSprint`, with the required "not a complete software development project" statement. The "Not included" list is my inference from the offer definition and **needs owner confirmation**.
- **Homepage Section 10:** new `buyerFaqs` answering the nine objections in the brief, with no guarantees.
- **Testimonials:** hidden. None is attributed, so a visitor cannot verify any of them. Set `showUnattributedTestimonials = true` in `src/content/testimonials.ts` once they are confirmed genuine and approved.
- **Case-study workflow:** `ReviewStatus` (all 8 states) and `ProjectOrigin` labels. Only approved states render. Legacy entries default to `approved-public` so the site does not change. Apps published under `com.mzalogics.*` are labelled "MZA Logics product". **Critical:** the source comments say many projects come from team members' CVs. The owner must confirm MZA Logics' role on each one, then set `status`, `origin` and `role`.
- **Form:** added country, preferred contact method, a required consent checkbox linking to the privacy policy, and a note not to include confidential details. Added a `partner` lead kind; /partners now has its own enquiry form (Path C).
- **Analytics:** `booking_started` fires on any call-booking link. `booking_completed` fires on Calendly's scheduled-event message, if a Calendly embed is used. `prototype_offer_clicked` fires on sprint links.
- **Structured data:** removed hard-coded Offer prices (2150/3250) from the /solutions Service schema, because they did not match visible pricing. `areaServed` is now the priority markets. Pricing schema is still generated from the visible price tables.

Still open: dark-theme visual redesign (touches every component), industry and solution pages (no evidence yet), Arabic translations for new strings, GA4 DebugView testing, Lighthouse/axe.
