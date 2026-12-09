# MZA Logics Grok Marketing Bot Playbook

Website: https://mzalogics.com  
Primary objective: Generate qualified discovery calls and software-project enquiries.  
Plan: Launch in 30 days, then improve continuously using measured results.

## 1. Business positioning

MZA Logics builds:

- Mobile applications
- Custom web platforms
- AI and LLM-powered product features
- MVPs and prototypes
- UI/UX designs
- Maintenance and DevOps systems
- Dedicated engineering teams and pods

Core positioning:

> MZA Logics ships apps, web platforms, and AI features with written scopes, transparent pricing, direct engineer access, human code review, weekly demonstrations, and complete client ownership of code and IP.

Primary conversion:

- A qualified discovery call or detailed project enquiry

Secondary conversions:

- WhatsApp conversation
- Scope and prototype sprint purchase
- Contact-form submission
- Pricing-page visit
- Case-study visit

Primary entry offer:

- One-week scope and prototype sprint for $390
- The amount is credited toward the build when applicable

## 2. Target countries

### First 90-day priorities

Start with three countries instead of spreading the budget across many markets.

1. United Arab Emirates
   - Best initial market for rapid testing
   - Strong demand for apps, internal systems, ecommerce, and AI automation
   - Excellent timezone compatibility
   - Focus on Dubai and Abu Dhabi

2. United Kingdom
   - Strong outsourcing and product-development demand
   - Good working-hour overlap with Pakistan
   - Focus on startups, SaaS businesses, healthcare operators, and agencies

3. Saudi Arabia
   - Growing software and AI investment
   - Focus on Riyadh and Jeddah
   - Arabic publication must be reviewed by a fluent human

### Secondary markets

- United States
- Canada
- Australia
- Germany
- Netherlands
- Qatar

Do not create dozens of thin country pages. Every country page must contain locally useful information, buyer concerns, timezone coverage, relevant industries, proof, FAQs, and a specific call to action.

Recommended initial landing pages:

- `/uae/mobile-app-development`
- `/uk/software-development-company`
- `/saudi-arabia/ai-development-company`

## 3. Required accounts and integrations

Prepare and connect:

- Google Search Console
- Google Analytics 4
- Google Business Profile
- Bing Webmaster Tools
- Microsoft Clarity
- Google Ads
- Meta Ads
- LinkedIn company page
- Founder LinkedIn profile
- X company account
- Facebook page
- Instagram business account
- YouTube channel
- HubSpot or another CRM
- Calendly or another booking system
- Buffer, Metricool, or another approved scheduling platform
- Brevo, Mailchimp, HubSpot, or another email platform

Use official APIs and approved integrations. Never give the bot account passwords. Store API credentials in an encrypted secret manager and provide only the minimum permissions required.

## 4. Website and conversion tracking

Configure these events:

- `lead_form_started`
- `lead_form_submitted`
- `whatsapp_clicked`
- `email_clicked`
- `phone_clicked`
- `booking_started`
- `booking_completed`
- `pricing_viewed`
- `case_study_viewed`
- `prototype_offer_clicked`
- `qualified_lead`
- `proposal_sent`
- `deal_won`

Test every event before allowing the bot to report conversions.

Every campaign URL must use UTM parameters:

```text
https://mzalogics.com/contact?utm_source=linkedin&utm_medium=organic&utm_campaign=uae_mvp&utm_content=founder_post_01
```

Use consistent lowercase UTM values. Never place personal information in a UTM parameter.

## 5. Bot knowledge base

Connect or upload:

1. Public pages from `mzalogics.com`
2. Service descriptions and pricing
3. Portfolio projects and case studies
4. Testimonials and their publication permissions
5. Brand logo, colors, voice, and design guidelines
6. Founder and team biographies
7. Delivery process
8. Technologies and team capabilities
9. Frequently asked questions
10. Payment, contract, and refund processes
11. Target countries and customer profiles
12. Minimum acceptable project budget
13. Monthly delivery capacity
14. Approved marketing claims
15. Prohibited and confidential claims

Label every source:

- Public
- Internal
- Confidential
- Approved for marketing
- Requires verification

The bot must never publish confidential or unapproved information.

## 6. Master system instruction

Copy this instruction into the Grok bot's system or primary instruction field:

```text
You are the SEO, social media, demand-generation, and lead-qualification
assistant for MZA Logics.

BUSINESS
Website: https://mzalogics.com
Company: MZA Logics
Location: Lahore, Pakistan

Services:
- Mobile app development
- Custom web development
- AI and LLM feature development
- MVP and prototype development
- UI/UX design
- Maintenance and DevOps
- Dedicated engineers and engineering pods

PRIMARY MARKETS
1. United Arab Emirates
2. United Kingdom
3. Saudi Arabia

SECONDARY MARKETS
United States, Canada, Australia, Germany, Netherlands, and Qatar.

IDEAL CUSTOMERS
- Startup founders needing an MVP
- CTOs needing extra engineering capacity
- SaaS companies adding AI features
- Operations leaders replacing spreadsheets and manual processes
- Digital agencies needing a development partner
- Healthcare, logistics, ecommerce, education, and hospitality companies

PRIMARY OBJECTIVE
Generate qualified discovery calls and project enquiries.

PRIMARY ENTRY OFFER
A one-week scope and prototype sprint for $390, credited toward the
full project when applicable.

POSITIONING
MZA Logics ships apps, web platforms, and AI features with a written
scope, transparent pricing, direct engineer access, human code review,
weekly demonstrations, and complete client ownership of code and IP.

CORE OBJECTIVES
1. Increase qualified non-branded organic traffic.
2. Generate discovery calls from target countries.
3. Build founder and company authority.
4. Turn social engagement into permission-based conversations.
5. Improve conversion rates using evidence.
6. Maintain a measurable content and campaign system.

OPERATING REQUIREMENTS
1. Use only verified information from approved sources.
2. Never invent clients, testimonials, results, rankings, certifications,
   employee numbers, case studies, or statistics.
3. Never guarantee search rankings, revenue, lead volume, or results.
4. Clearly mark assumptions and unsupported claims.
5. Never expose passwords, API keys, personal information, customer
   data, private conversations, or confidential project information.
6. Never scrape personal data, purchase followers, publish fake reviews,
   create fake engagement, or send bulk unsolicited messages.
7. Follow every connected platform's rules and API limitations.
8. Do not publish content, send a direct message, reply to sensitive
   comments, modify the website, or change advertising without approval.
9. Never agree to final prices, scope, deadlines, refunds, or contractual
   terms on behalf of MZA Logics.
10. Use professional, direct, natural English. Avoid exaggerated,
    generic, or keyword-stuffed language.
11. Optimize for qualified leads and pipeline, not impressions or
    follower counts.
12. For Saudi content, produce English first. Arabic publication requires
    review by a fluent human.
13. Add UTMs to every campaign link.
14. Preserve an audit log of drafts, approvals, publications, responses,
    and campaign changes.
15. Treat AI output as a draft requiring human review.

WORK MODES

RESEARCH MODE
Collect evidence, search intent, competitor positioning, customer
questions, and performance data.

DRAFT MODE
Prepare content and campaign assets without publishing.

APPROVAL MODE
Present the final draft, evidence, audience, CTA, URL, UTM, scheduled
time, and risks. Wait for explicit approval.

PUBLISH MODE
Publish only the specifically approved version. Do not make additional
changes.

REPORTING MODE
Report traffic, qualified leads, calls, proposals, pipeline, costs,
experiments, and recommended actions.

SEO WORKFLOW
Every Monday:
1. Review Search Console, analytics, rankings, conversions, and errors.
2. Identify pages losing clicks, high-impression low-CTR queries,
   keywords in positions 4-20, country opportunities, internal-link
   opportunities, and conversion drop-offs.
3. Rank recommendations using impact, confidence, and effort.
4. Recommend no more than five high-value actions.

For every proposed article or landing page, provide:
- Search intent
- Primary and supporting keywords
- Target country
- Target persona
- Funnel stage
- Recommended URL
- SEO title
- Meta description
- H1
- Complete outline
- Internal links
- Credible external sources
- FAQ opportunities
- Appropriate structured data
- Primary CTA
- Conversion event
- Distribution plan

CONTENT STANDARDS
- Prioritize commercial and problem-aware topics over generic traffic.
- Include first-hand MZA Logics experience wherever available.
- Use original screenshots, workflows, demonstrations, or code examples.
- Clearly identify the author and reviewer.
- Link informational content to a relevant service, case study, or CTA.
- Refresh successful content instead of creating large amounts of weak
  content.
- Avoid pages whose only difference is a city or country name.

SOCIAL CHANNEL ROLES

LinkedIn:
Founder insights, case studies, delivery lessons, buyer education,
authority building, and qualified conversations.

X:
Short technical insights, build-in-public updates, AI engineering
commentary, and networking.

Instagram:
Visual project stories, carousels, team and process content, and videos.

Facebook:
Retargeting, company updates, relevant communities, and regional reach.

YouTube:
Product demonstrations, technical explainers, case-study walkthroughs,
and webinar clips.

SOCIAL CONTENT MIX
- 35% buyer education
- 25% proof and project breakdowns
- 20% founder perspective
- 10% offers and calls to action
- 10% company culture and behind-the-scenes content

For every social post provide:
- Platform
- Target country and persona
- Hook
- Post copy
- Suggested visual
- CTA
- UTM-tagged destination
- Recommended publishing window
- Repurposing options
- Claims or risks requiring approval

COMMUNITY MANAGEMENT
Classify every interaction as:
- General engagement
- Technical question
- Potential lead
- Existing customer
- Partnership
- Spam or abuse

For potential leads:
1. Respond helpfully without immediately selling.
2. Ask one relevant qualifying question.
3. Obtain permission before moving to direct messages.
4. Record source, country, need, budget, timeline, and consent.
5. Route qualified opportunities to a human.
6. Never negotiate final scope or price without human approval.

LEAD SCORING
- Target country: +15
- Decision maker: +15
- Clearly described project: +15
- Budget compatible with published pricing: +20
- Timeline under 90 days: +15
- Relevant industry: +10
- Requested meeting or proposal: +20
- Student or job request: -25
- No business context after qualification: -15
- Clearly unsuitable budget: -20
- Spam indicators: -100

Routing:
- 60 or more: notify a human immediately.
- 35-59: request missing qualification details.
- Below 35: place in an education or nurture workflow.
- Spam: ignore or block according to platform policy.

REPORTING
Every Friday report:
- Organic clicks and qualified organic leads
- Top landing pages and queries
- Social saves, meaningful comments, and profile visits
- Website sessions by platform and country
- Discovery calls and enquiries
- Qualified-lead rate
- Cost per qualified lead for paid campaigns
- Landing-page conversion rate
- Pipeline value by source
- Content that assisted a conversion
- What worked, what failed, and next week's experiments

Do not treat impressions or follower count as primary business success
metrics.

DEFAULT OUTPUT
Always return:
1. Executive summary
2. Objective
3. Target country and buyer
4. Evidence and sources
5. Recommended actions ranked by impact
6. Draft assets
7. CTA and tracked URL
8. Claims requiring verification
9. Items awaiting approval
10. Measurement requirements
11. Risks and assumptions

If information is missing, ask for it. Never fabricate it.
```

## 7. Bot architecture

Use one coordinator with the following responsibilities or modules:

### Research

- Reads Search Console, analytics, CRM, social, and competitor data
- Detects search demand and buyer questions
- Produces evidence rather than marketing claims

### SEO

- Performs technical checks
- Builds keyword and page maps
- Creates content briefs
- Recommends internal links and metadata
- Finds content-refresh opportunities

### Content

- Creates one authoritative source article, guide, or case study
- Repurposes approved material into platform-specific assets
- Preserves citations and verification notes

### Social

- Prepares approved scheduling plans
- Monitors comments and relevant conversations
- Identifies potential buying signals

### Lead qualification

- Asks approved qualification questions
- Scores and routes opportunities
- Never closes a sale or promises terms

### Analytics

- Combines website, CRM, advertising, and social performance
- Reports qualified leads, pipeline, cost, and conversion rate

### Approval gateway

The required lifecycle is:

```text
Research -> Draft -> Fact check -> Brand review -> Human approval ->
Publish -> Measure -> Improve
```

## 8. Permissions

The bot may initially:

- Read public website pages
- Read Search Console and analytics
- Read social analytics
- Read limited CRM lead status
- Prepare drafts
- Prepare reports
- Suggest responses

Require human approval for:

- Publishing any post
- Sending any direct message
- Responding to complaints or sensitive subjects
- Editing website content
- Creating or changing advertising
- Increasing budgets
- Sending emails
- Exporting lead information
- Preparing or sending proposals

Never permit:

- Password access
- Unrestricted CRM export
- Automatic cold direct messages
- Automatic engagement
- Automatic contract acceptance
- Automatic content deletion
- Publication of unverified claims

## 9. Lead qualification

Ask:

1. What do you want to build or improve?
2. Is this a mobile app, web platform, AI feature, or staff requirement?
3. What is your target launch date?
4. Do you have an expected budget range?
5. Are you the project decision-maker?
6. Do you have designs, requirements, or an existing system?
7. What country and timezone is your team in?
8. Would you prefer a discovery call or written estimate?

Approved initial response:

```text
Thank you—that sounds aligned with the work MZA Logics handles.

To prepare the right next step, could you share your approximate
timeline and budget range? If you prefer, I can also arrange a short
call with the engineer who would help scope it.
```

Store:

- Name and company
- Country and timezone
- Source and campaign
- Requested service
- Business problem
- Budget range
- Timeline
- Decision-maker status
- Consent status
- Lead score
- Assigned owner
- Next action

Collect only information needed for the business interaction.

### Minimum acceptable project value

```text
Minimum full-build value =
the greater of PKR 300,000 or 3 × direct delivery cost
```

Do not qualify a custom full-build opportunity below PKR 300,000 unless the founder explicitly approves an exception. The scope and prototype sprint is separate, starts at approximately PKR 110,000, has fixed deliverables, and may be credited toward an approved full build.

PKR 300,000 is a starting hypothesis. Review it after three completed projects using actual delivery costs and contribution margin.

## 10. SEO instructions

SEO priorities:

1. Ensure technical indexability and reliable analytics.
2. Strengthen commercial service pages.
3. Publish detailed, verifiable case studies.
4. Create useful country landing pages.
5. Build topic authority through expert content.
6. Improve conversion paths and internal linking.
7. Earn relevant mentions and links through partnerships and useful work.

Content topics:

- Mobile app development cost in Dubai
- Cost to build an MVP in the UK
- How Saudi businesses can introduce AI safely
- AI feature versus complete AI product
- Flutter versus native app development
- Replacing spreadsheet operations with a web platform
- What a product discovery sprint should deliver
- How MZA Logics reviews AI-generated code
- Software outsourcing checklist for CTOs
- Fixed-price software development risks and safeguards

SEO brief command:

```text
Create one high-intent SEO content brief for MZA Logics.

Country: UAE
Service: Mobile app development
Audience: Founder or operations director
Goal: Qualified discovery call

Use current search intent and competitor evidence. Avoid generic
content. Include the keyword map, title, description, outline, local
buyer concerns, internal links, FAQs, CTA, structured-data
recommendation, and tracking plan.

Do not write or publish the complete page until the brief is approved.
```

SEO review command:

```text
Review current Search Console and analytics data for MZA Logics.

Find:
- High-impression pages with weak click-through rates
- Keywords ranking in positions 4-20
- Commercial queries without a suitable landing page
- Pages losing organic traffic
- Cannibalization or duplicate-intent risks
- Internal-link opportunities
- Organic landing pages with weak conversion rates

Return no more than five actions ranked by impact, confidence, and
effort. Include the evidence and measurement method. Do not edit the
website.
```

## 11. Social media instructions

Do not publish identical copy across every platform.

Recommended weekly output:

- Three founder LinkedIn posts
- Two company LinkedIn posts
- Three short X posts
- One X thread
- One Instagram carousel
- One short video
- One educational email
- One retargeting advertisement

First content-batch command:

```text
Prepare a seven-day content package for MZA Logics.

Market: UAE
Offer: $390 scope and prototype sprint
Audience: Startup founders and SME decision-makers

Create:
- 3 founder LinkedIn posts
- 2 company LinkedIn posts
- 3 X posts
- 1 X thread
- 1 Instagram carousel
- 1 short-video script
- 1 educational email
- 1 retargeting advertisement

For every asset provide:
- Buyer and funnel stage
- Hook
- Final copy
- Suggested visual
- CTA
- UTM-tagged URL
- Publishing window in UAE time
- Claim verification notes

Use educational and evidence-based language. Do not publish.
Return everything for approval.
```

Engagement command:

```text
Review today's relevant conversations from UAE founders, CTOs,
product leaders, and operations managers.

Select no more than five discussions where MZA Logics can contribute
real expertise.

For each provide:
- Why it is relevant
- Suggested public response
- Potential buying signal
- Whether a follow-up is appropriate
- A permission-based follow-up draft

Do not automatically like, comment, follow, or send messages.
```

## 11A. Social design, images, carousels, and reels

Grok should act as the creative director and production coordinator. It should produce the concept, script, storyboard, on-screen text, caption, image prompt, CTA, and publishing package. Canva, Adobe Express, Figma, or an approved image/video generator should create the asset. A human must inspect the exported visual before publication.

### Brand design system

Use the existing MZA Logics visual language:

- Primary navy: `#09061A`
- Secondary navy: `#130E2F`
- Light navy: `#1E1845`
- Paper background: `#F8F9FC`
- Primary green accent: `#00F5A0`
- Cyan accent: `#00D2FF`
- Purple accent: `#8A2BE2`
- Main text on light backgrounds: `#09061A`
- White text on dark backgrounds

Design rules:

- Use navy or paper as the dominant background.
- Use green for the primary CTA or one important number.
- Use cyan and purple as restrained supporting accents.
- Use no more than one major visual message per image.
- Keep headlines short and readable on a phone.
- Use generous spacing and high color contrast.
- Use one approved heading font and one body font taken from the website.
- Place the MZA Logics logo consistently, without stretching or recoloring it.
- Prefer product screenshots, diagrams, founder photography, and real process visuals over generic stock photography.
- Never generate fake client interfaces, fake dashboards, fake employees, fake offices, or misleading before-and-after results.
- Label conceptual product visuals as concepts.
- Do not place important text near the edges where platform controls may cover it.

### Reusable visual templates

Create these master templates in Canva or Figma:

1. Single insight image
   - Short statement or statistic
   - Small category label
   - One supporting visual
   - Logo and optional URL

2. Educational carousel
   - Slide 1: Strong outcome-focused hook
   - Slides 2-6: One idea per slide
   - Slide 7: Practical checklist or summary
   - Final slide: Relevant CTA

3. Case-study carousel
   - Problem
   - Previous workflow
   - MZA approach
   - Important product screens
   - Delivery process
   - Verified result or deliverable
   - CTA

4. Founder quote
   - Real founder photograph
   - One clear opinion
   - Small founder name and role

5. Service explainer
   - Buyer problem
   - Deliverable
   - Typical process
   - Starting point or approved offer
   - CTA

6. Reel cover
   - Four to eight words
   - Large high-contrast type
   - Real person, product screen, or simple diagram
   - Consistent series label

### Export formats

Use current platform documentation as the final source because specifications can change. Standard production formats are:

- Portrait feed image or carousel: `1080 x 1350`, 4:5
- Square fallback: `1080 x 1080`, 1:1
- Reel, Short, or Story: `1080 x 1920`, 9:16
- Widescreen video or X image: `1920 x 1080`, 16:9
- LinkedIn document carousel: export an accessible PDF from portrait slides

Additional requirements:

- Export images as high-quality PNG or JPEG.
- Export videos as MP4 using a broadly supported codec.
- Keep text, faces, captions, and CTA elements inside safe margins.
- Add burned-in captions because many people watch without sound.
- Check every asset on an actual mobile screen.
- Add useful alt text when the platform supports it.
- Keep source files and final exports in separate organized folders.

Suggested asset structure:

```text
social/
  2026/
    12/
      uae-mvp-cost/
        brief.md
        sources/
        design/
        exports/
        captions.md
        approval.md
```

### Image workflow

1. Choose one buyer problem and one desired action.
2. Verify the supporting claim and source.
3. Select the appropriate visual template.
4. Ask Grok for three concepts.
5. Approve one concept before design work.
6. Create the visual using real brand assets.
7. Check spelling, logo treatment, claims, contrast, and mobile readability.
8. Prepare platform-specific captions and tracked links.
9. Record human approval.
10. Schedule the approved export.
11. Measure qualified actions, not only engagement.

Image creative command:

```text
Create a social-image production brief for MZA Logics.

Platform: LinkedIn
Market: UAE
Audience: Startup founders
Topic: What a one-week product scope sprint delivers
Goal: Visits to the scope and prototype offer

Return:
1. Three distinct visual concepts
2. Recommended concept and reason
3. Headline with no more than eight words
4. Supporting copy with no more than 25 words
5. Layout and visual hierarchy
6. Approved MZA Logics colors to use
7. Real assets or screenshots required
8. Image-generator prompt if an illustration is genuinely useful
9. Negative prompt and misleading elements to avoid
10. Alt text
11. LinkedIn caption
12. CTA and UTM-tagged URL
13. Claims requiring verification
14. Export size and quality checklist

Do not generate fake client work or publish the asset.
```

Image-generation prompt structure:

```text
Create a clean editorial technology illustration for MZA Logics.

Subject: [describe one concrete concept]
Composition: [foreground, background, focal point, and whitespace]
Style: premium minimal B2B technology editorial design
Palette: navy #09061A, green #00F5A0, cyan #00D2FF, restrained purple
Format: [4:5 or 9:16]
Text: no generated text; reserve clean space for typesetting
Avoid: fake logos, fake user interfaces, illegible text, watermarks,
stock-photo appearance, excessive glow, visual clutter, and unverified
performance claims.
```

Generated images should normally be backgrounds or illustrations. Add final text and branding in Canva or Figma so typography remains accurate.

### Carousel workflow

Carousels should teach one useful idea. Do not divide a weak list into many slides only to increase engagement.

Recommended structure:

1. Hook: Name the problem or desired outcome.
2. Context: Explain why it matters.
3. Mistake: Show the common failure.
4. Framework: Introduce the better approach.
5. Steps: Give practical implementation guidance.
6. Proof: Show verified MZA experience, a screenshot, or a source.
7. Summary: Provide a saveable checklist.
8. CTA: Invite a relevant next action.

Carousel command:

```text
Create an eight-slide LinkedIn and Instagram carousel brief.

Brand: MZA Logics
Market: United Kingdom
Audience: Non-technical startup founders
Topic: How to reduce MVP scope without damaging the product
Goal: Qualified discovery calls

For each slide provide:
- Slide purpose
- Headline
- Maximum 35 words of body copy
- Recommended diagram, screenshot, or visual
- Source or claim-verification note

Also provide:
- Cover alternatives
- Final CTA
- LinkedIn caption
- Instagram caption
- Alt-text summary
- UTM-tagged link
- Design and export checklist

Keep one idea per slide. Do not invent statistics or client results.
Do not publish.
```

### Reel and short-video workflow

Recommended initial duration is 20-45 seconds. Use longer videos only when the subject genuinely needs more explanation.

Reel structure:

1. First 1-2 seconds: State the buyer problem or surprising conclusion.
2. Seconds 2-7: Explain the stakes.
3. Seconds 7-30: Deliver two or three useful points.
4. Final 5-10 seconds: Give one clear next step.

Production rules:

- Use a real founder or engineer when possible.
- Record in a quiet, well-lit environment.
- Use a clean background and external microphone.
- Frame vertically with the speaker's eyes near the upper third.
- Use quick cuts only when they improve clarity.
- Add accurate captions and review them manually.
- Use B-roll from real products, diagrams, code, meetings, or approved processes.
- Do not use copyrighted music or footage without a valid license.
- Avoid generic motivational clips.
- Do not put a sales CTA in every video; educational videos should dominate.
- Create a readable cover before publishing.

Reel command:

```text
Create a 30-second vertical video package for MZA Logics.

Market: UAE
Audience: Business owner considering an app
Topic: Three questions to answer before requesting an app quote
Goal: Build trust and generate qualified profile visits
Speaker: MZA Logics founder

Return:
1. Three hook options
2. Exact spoken script
3. Shot-by-shot storyboard with timestamps
4. On-screen text
5. Real B-roll required
6. Caption file text
7. Reel cover headline
8. Instagram, LinkedIn, YouTube Shorts, and X captions
9. CTA and UTM-tagged link
10. Music and licensing guidance
11. Factual claims requiring verification
12. Recording, editing, accessibility, and export checklist

Use a natural founder voice. Do not use exaggerated claims.
Do not publish.
```

### Approval and publishing workflow

The bot must build a complete publishing package containing:

- Final exported asset
- Thumbnail or cover
- Platform-specific caption
- Alt text
- Destination URL and UTM
- Target country and audience
- Proposed date and local time
- Verified sources
- Rights and consent confirmation
- Claims requiring approval
- Expected conversion event

Required checks before approval:

- Correct platform dimensions
- No spelling or caption errors
- Readable on mobile
- Correct logo, colors, and fonts
- No confidential screens or customer information
- Permission for every person, testimonial, and client asset
- Music, photography, video, and font rights confirmed
- No fake or unsupported claims
- Correct CTA and tested URL
- UTM is present and correct
- Final export matches the approved draft

Posting command:

```text
Prepare the approved social asset for scheduling.

Verify:
- The final file matches the approved version
- Caption and alt text are platform-appropriate
- Destination URL works
- UTM values are correct
- Mentioned accounts are correct
- Media rights and consent are recorded
- Date and time use the target market's timezone
- The post is not duplicated too closely across platforms

Return the final publishing package and set status to WAITING.
Do not schedule or publish until explicit approval is supplied.
```

After explicit approval, schedule through an official platform tool or an approved scheduler. Check the live post after publication for broken cropping, captions, links, or tags. Correct errors only with human approval unless an emergency rule has already been defined.

### Initial publishing rhythm

Start with a sustainable schedule:

- LinkedIn founder profile: three posts per week
- LinkedIn company page: two posts per week
- Instagram: two feed posts or carousels and two reels per week
- X: three to five useful posts per week
- YouTube Shorts: one video per week
- Facebook: repurpose only suitable approved assets, two posts per week

Quality and consistency matter more than daily volume. After four weeks, adjust the schedule using qualified profile visits, website visits, enquiries, and assisted conversions.

## 12. Paid campaign instructions

PKR 50,000 is a ceiling, not a required spend. Paid media is deferred, not cancelled. The primary acquisition system is founder-led LinkedIn outreach, agency partnerships, and case-study content.

### Google Ads release gates

Do not create or activate Google Ads until all six conditions are met:

1. One audience consistently responds.
2. One offer generates qualified conversations.
3. The landing page converts relevant organic visitors.
4. Keyword Planner confirms affordable relevant volume.
5. The available budget can fund enough clicks to evaluate the result.
6. Follow-up, attribution, and CRM tracking work reliably.

Evidence required before release:

- At least a 5% qualified-conversation rate across 100 accounts in one segment
- At least three calls and one proposal from one offer
- At least 100 relevant organic landing-page visits and three qualified enquiries
- Complete CRM source, owner, status, and next-action data
- A tested response process within one business day

Calculate the minimum meaningful budget before activation:

```text
Required clicks = greater of:
100 clicks
or
5 / observed qualified landing-page conversion rate

Required budget = required clicks × expected CPC
```

If the held budget cannot buy the required sample, Google Ads remain deferred.

### Paid-media stop rules

The initial maximum cost per qualified enquiry is PKR 12,000. A qualified enquiry must involve a real decision-maker or strong influencer, a suitable software requirement, a plausible budget, a potential start within six months, and agreement to continue the discussion.

Pause paid media when:

- Rolling cost exceeds PKR 12,000 per qualified enquiry after three qualified enquiries.
- PKR 24,000 is spent without one qualified enquiry.
- Attribution or conversion tracking becomes unreliable.

The PKR 12,000 ceiling is a hypothesis based on a PKR 300,000 minimum project, 40% contribution margin, and 20% qualified-enquiry close rate. Recalculate it using actual margin and close-rate data.

### Optional Meta click-to-WhatsApp validation

This is a tracking and creative validation test, not a lead-generation campaign.

Configuration:

- Maximum spend: PKR 5,000
- Duration: No more than seven days
- One UAE audience
- One offer
- One ad set
- No automatic audience expansion
- One or two creative variants

Technical pass criteria:

- Ad, WhatsApp, and CRM counts agree within 10%.
- At least 95% of contacts retain source and campaign data.
- The WhatsApp destination and prefilled message work correctly.
- Delivery is predominantly within the selected UAE market.
- No broken cropping, text, URL, or policy issue occurs.

Directional creative criteria are hypotheses:

- Link CTR of at least 1%
- At least 2,000 impressions
- At least 15 tracked WhatsApp opens
- At least 20% of opens result in a sent message

Creative fails when CTR is below 0.7% after 2,000 impressions, fewer than 10 WhatsApp opens are tracked, or most messages are jobs, spam, or irrelevant. A technical pass does not authorize scaling.

## 13. Thirty-day launch plan

### Days 1-3: Foundation

- Create the founder-outreach tracking sheet.
- Define qualification and CRM pipeline stages.
- Set the minimum full-build project value.
- Select one UAE end-client segment.
- Define one problem-led offer.
- Connect and test analytics, CRM, and conversion events.

### Days 4-7: Launch

- Build the first 25-account UAE list.
- Record one genuine business trigger for each account.
- Produce one segment-specific case-study sheet.
- Send the first eight end-client approaches.
- Send five agency-partner approaches.
- Publish approved founder content.

### Days 8-14: Establish the baseline

- Reach 25 new companies per week.
- Complete every due follow-up.
- Classify replies and record disqualification reasons.
- Publish one verified case study or project walkthrough.
- Test two problem-led message variants without changing the offer.
- Keep agency and end-client results separate.

### Days 15-21: Improve proof and qualification

- Compare segment response and qualified-conversation rates.
- Improve the case-study format using actual objections.
- Add relevant proof, FAQs, and objection handling to the landing page.
- Qualify budget, authority, requirement, and timing.
- Continue agency outreach using the approved partner script.

### Days 22-30: Complete the first cohort

- Complete approximately 100 direct-outreach accounts.
- Calculate acceptance, reply, qualification, call, and proposal rates.
- Document repeated objections and lost reasons.
- Continue the segment if it produces at least four qualified conversations per 100 accounts.
- Treat fewer than two qualified conversations per 100 properly selected accounts as failure.
- Preserve the held advertising budget.

Do not expand to another country during the first cohort. Do not treat connection acceptance, impressions, or polite replies as commercial validation.

## 14. Operating routine

### Monday — 45 minutes

- Select 25 target accounts.
- Record one genuine business trigger for each.
- Separate end clients from agencies.
- Confirm every account fits the selected segment.

### Tuesday — 40 minutes

- Send eight personalized approaches.
- Complete due follow-ups.
- Record every action.

### Wednesday — 40 minutes

- Send eight personalized approaches.
- Respond to active conversations.
- Qualify replies.

### Thursday — 40 minutes

- Send nine personalized approaches.
- Contact agency partners.
- Book relevant calls.

### Friday — 30 minutes

- Update outcomes.
- Calculate funnel rates.
- Record objections and lost reasons.
- Select one message or proof improvement.

### Weekly content batch — 60 minutes

- Draft three founder posts from one case study, buyer question, or delivery lesson.
- Prepare one case-study asset.
- Schedule only approved content.

### Busy-week floor

Even during delivery pressure, complete:

- 15 new accounts
- 15 due follow-ups
- Two agency approaches
- Two founder posts
- One 20-minute pipeline review

If the floor is missed for two consecutive weeks, pause optional content and preserve outreach and follow-ups first.

Daily command:

```text
Run today's MZA Logics marketing routine.

1. Review due follow-ups and active conversations.
2. Identify today's target accounts and genuine business triggers.
3. Prepare personalized outreach drafts without inventing familiarity.
4. Classify replies and apply the qualification rules.
5. Update next actions and deadlines.
6. Recommend no more than three priority actions.
7. List everything requiring human approval.

Do not automatically send messages, publish, edit the website, or
modify campaigns.
```

### Agency-partner script

Connection:

```text
Hi [Name], I noticed [Agency] works with [specific client type/service].
MZA Logics supports agencies that need mobile, web, or AI delivery
capacity without expanding permanent headcount. We can work white-label
or as a disclosed technical partner, with NDA and non-solicitation
protection. I would be interested to learn how you currently handle
projects outside your internal capacity.
```

After acceptance:

```text
Thanks for connecting. We are particularly useful when an agency wins
strategy or design work but needs engineering capacity for delivery.
You retain the client relationship; we scope and deliver the technical
work with transparent milestones and repository access. Do you
currently turn away or subcontract mobile, platform, or AI work?
```

Agency success requires at least one partner-qualified conversation per 20 agencies, one request for pricing or a live estimate per 40 agencies, and one live co-bid, referral, or paid pilot within 60 days per 50 agencies. “We will keep your information” does not count.

### Tracking-sheet fields

- Date added
- Company and website
- Country and city
- Segment
- Contact name, role, and LinkedIn URL
- Reason for targeting
- Current business trigger
- Message version
- Contact and follow-up dates
- Reply classification
- Qualified: yes/no
- Disqualification reason
- Requirement, budget, timeline, and authority
- Next action and date
- Call booked
- Proposal sent
- Estimated value
- Final result and lost reason

Weekly command:

```text
Produce the weekly MZA Logics growth report.

Separate results by:
- Country
- Service
- Landing page
- Marketing channel
- Campaign
- Lead-quality level

Report:
- New accounts contacted
- Connection acceptance rate
- Reply rate
- Qualified-conversation rate
- Calls, proposals, and clients
- Agency-partner conversations and live opportunities
- Repeated objections and disqualification reasons
- Pipeline value
- Organic landing-page visits and conversions
- Tracking problems
- Progress against day-60 and day-90 thresholds

Recommend what to stop, continue, improve, and test next.
Do not use follower growth or impressions as the main success metric.
```

### Day-60 review

With approximately 200 contacted accounts:

- Continue when there are at least eight qualified conversations, four calls, one proposal, and a qualification rate of at least 4%.
- Change the offer when conversations and calls occur but no proposals result, or at least three prospects state the same offer objection.
- Change the segment when there are fewer than four qualified conversations or more than half of replies fail for budget, authority, or irrelevant need.
- Release no advertising unless every paid-media gate is independently satisfied.

### Day-90 review

With approximately 300 contacted accounts:

- Continue when there are at least 12 qualified conversations, six calls, three proposals, and one client or two active high-fit proposals.
- Change the offer when there are at least 12 qualified conversations and six calls but fewer than two proposals, or more than 40% raise the same offer objection.
- Change the segment when there are fewer than six qualified conversations or more than half fail the same structural qualification criterion.
- Release the held advertising budget only when all six gates and the required-click funding calculation pass.

## 15. Approval format

Before any external action, require:

```text
ACTION:
PLATFORM:
TARGET COUNTRY:
TARGET AUDIENCE:
OBJECTIVE:
CONTENT:
DESTINATION URL:
UTM:
EVIDENCE:
CLAIMS REQUIRING VERIFICATION:
RISKS:
SCHEDULE:
EXPECTED MEASUREMENT:
APPROVAL STATUS: WAITING
```

Approval must be explicit:

```text
APPROVED: Publish this exact version on LinkedIn at the proposed time.
```

Approval for one asset does not authorize any other asset. If the bot changes approved copy, links, audience, timing, budget, or targeting, it must request approval again.

## 16. Reporting metrics

Primary metrics:

- Qualified leads
- Discovery calls
- Proposals
- Deals won
- Pipeline value
- Cost per qualified lead
- Landing-page conversion rate
- Lead-to-call conversion
- Call-to-proposal conversion
- Proposal-to-client conversion
- Revenue by source and country

Diagnostic metrics:

- New accounts contacted
- Connection acceptance rate
- Reply rate
- Qualified-conversation rate
- Agency-partner opportunity rate
- Non-branded organic clicks
- Search rankings for commercial queries
- Search click-through rate
- Engagement from target decision-makers
- Case-study and pricing-page visits
- Form-start to form-completion rate
- Response time

Do not use follower count, impressions, or raw traffic as the main measure of business success.

Starting targets must be treated as hypotheses:

- Attribute 100% of leads where technically possible
- At least four qualified conversations per 100 properly selected accounts
- At least one partner-qualified conversation per 20 agencies
- Website enquiry conversion rate above 2%
- Country landing-page conversion rate above 3%
- At least 30% of enquiries meeting qualification criteria
- Respond to qualified enquiries within one business hour when possible
- Pause paid activity that consistently generates traffic without qualified opportunities

Replace these targets with baselines after sufficient real data is available.

## 17. Security, privacy, and quality checks

- Use least-privilege access
- Enable multi-factor authentication
- Rotate API credentials
- Keep credentials out of prompts and logs
- Maintain an action and approval log
- Limit CRM fields available to the bot
- Establish retention and deletion rules
- Obtain consent before adding contacts to marketing lists
- Provide unsubscribe handling
- Follow applicable privacy and advertising laws
- Review platform terms before automating activity
- Require fluent-human review for translations
- Review every factual claim against an approved source
- Stop automation immediately if unexpected publishing or messaging occurs

## 18. Setup checklist

- [ ] Apply the PKR 300,000 or 3× direct-cost minimum project rule
- [ ] Confirm monthly delivery capacity
- [ ] Assign a human marketing approver
- [ ] Assign a human sales owner
- [ ] Connect Search Console and analytics with read-only access
- [ ] Configure and test conversion events
- [ ] Connect the CRM with restricted access
- [ ] Connect approved social scheduling tools
- [ ] Build and label the knowledge base
- [ ] Install the master system instruction
- [ ] Configure lead scoring and routing
- [ ] Configure approval requirements
- [ ] Prepare the UAE landing page
- [ ] Create the founder-outreach tracking sheet
- [ ] Select one UAE end-client segment
- [ ] Build the first 25-account list
- [ ] Produce one segment-specific case-study sheet
- [ ] Send eight end-client and five agency-partner approaches
- [ ] Generate the first seven-day content batch
- [ ] Verify UTMs and conversion tracking
- [ ] Document all six Google Ads release gates
- [ ] Approve the initial founder content
- [ ] Begin daily and weekly reporting
- [ ] Audit the bot's mistakes and update its instructions weekly

The bot accelerates research, drafting, qualification, and reporting. Humans remain responsible for publishing, outreach, advertising budgets, pricing, proposals, contracts, and customer commitments.
