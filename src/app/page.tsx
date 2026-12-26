import Image from "next/image";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { ClientBrands } from "@/components/site/ClientBrands";
import { WorkGrid } from "@/components/site/WorkGrid";
import { Pricing } from "@/components/site/Pricing";
import { Faq, type FaqItem } from "@/components/site/Faq";
import { ProjectEnquiry } from "@/components/site/ProjectEnquiry";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { WelcomeIntro } from "@/components/site/WelcomeIntro";
import { HeroParallax, Reveal, ShowcaseCard } from "@/components/site/Motion";
import {
  AsenraSerif,
  CtaGlass,
  CtaPrimary,
  Em,
  Icon,
  Marquee,
  SectionHeading,
  Star,
} from "@/components/site/ui";

/* -------------------------------------------------------------------
   Content
---------------------------------------------------------------------- */

const steps = [
  {
    icon: Icon.Scope,
    title: "Scope & Quote",
    body: "Share your business and goals. Get a fixed scope and an honest quote within 24 hours.",
  },
  {
    icon: Icon.Bolt,
    title: "Fast Engineering",
    body: "We build on Astro or Next.js with live preview links on your phone. Live in days.",
  },
  {
    icon: Icon.Rocket,
    title: "SEO · GEO · AEO Launch",
    body: "Launch on Cloudflare's edge, indexed on Google and structured for ChatGPT answers.",
  },
];

const benefits = [
  {
    icon: Icon.Layers,
    title: "No ₹5k Junk Templates",
    body: "Every page is hand-built for your business. No recycled WordPress themes, no plugin bloat.",
  },
  {
    icon: Icon.Search,
    title: "SEO, GEO & AEO Day One",
    body: "Schema, speed and answer-ready content so you rank on Google and get cited by AI tools.",
  },
  {
    icon: Icon.Wrench,
    title: "Low Optional Care (₹299/mo)",
    body: "Hosting on Cloudflare can run at ₹0. Add care only if you want updates handled for you.",
  },
];

const features = [
  { icon: Icon.Tag, title: "Fixed ₹3,999–₹14,999 Pricing", body: "One honest quote. No surprise invoices, ever." },
  { icon: Icon.Gauge, title: "Under 1.2s 4G Speed", body: "Edge-hosted builds that score 95+ on mobile Lighthouse." },
  { icon: Icon.Dashboard, title: "Admin Panel & Web Apps", body: "Manage content, leads and users from your own dashboard." },
  { icon: Icon.Search, title: "Rank on Google & ChatGPT", body: "SEO, GEO and AEO engineered into every page from day one." },
  { icon: Icon.Shield, title: "30 Days Free Bug Fixes", body: "Anything breaks after launch, we fix it at no cost." },
  { icon: Icon.Key, title: "100% Code Ownership", body: "Domain, hosting, database and source code stay in your name." },
];

const solutions = [
  [
    { icon: Icon.File, label: "Single-Page Sites" },
    { icon: Icon.Files, label: "Multi-Page Sites" },
    { icon: Icon.Database, label: "Dynamic Websites" },
    { icon: Icon.Dashboard, label: "Admin Dashboards" },
    { icon: Icon.Calendar, label: "Booking Systems" },
    { icon: Icon.Users, label: "Client Portals" },
  ],
  [
    { icon: Icon.Code, label: "Custom Web Apps" },
    { icon: Icon.Search, label: "Technical SEO" },
    { icon: Icon.Spark, label: "GEO Optimization" },
    { icon: Icon.Chat, label: "AEO Answers" },
    { icon: Icon.Card, label: "UPI Payments" },
    { icon: Icon.Wrench, label: "Website Care" },
  ],
];

const faqs: FaqItem[] = [
  {
    q: "Why are your prices lower than traditional agencies?",
    a: "We build cleanly on modern infrastructure (Astro, Next.js, Cloudflare, Firebase) without agency overhead. Every website or web app has a fixed price from ₹3,999 to ₹14,999.",
  },
  {
    q: "What do SEO, GEO and AEO mean?",
    a: "SEO helps you rank on Google Search. GEO (Generative Engine Optimization) structures your facts so ChatGPT and Perplexity recommend you. AEO formats direct answers for featured snippets and AI Overviews.",
  },
  {
    q: "How fast will my website or web app be live?",
    a: "Single-page sites typically go live in 3–4 days, multi-page and dynamic sites in 5–10 days, and web apps in 1–3 weeks depending on scope.",
  },
  {
    q: "Do I have to take a monthly maintenance plan?",
    a: "No. Static sites on Cloudflare cost ₹0 per month to run. Care (₹299 or ₹699/month) is optional, month-to-month, with zero lock-in.",
  },
  {
    q: "Who owns the source code, domain and accounts?",
    a: "You do. Your domain, hosting, Firebase database and full source code stay registered in your name from day one.",
  },
  {
    q: "Why Astro and Next.js instead of WordPress?",
    a: "WordPress depends on heavy plugins that slow mobile load times and break after updates. Astro and Next.js load near-instantly, rank higher and need no plugin patching.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/* -------------------------------------------------------------------
   Page
---------------------------------------------------------------------- */

const sectionY = "px-5 py-[100px] md:py-[120px]";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <WelcomeIntro />
      <SiteHeader />

      <SmoothScroll>
        <main className="pointer-events-none relative z-[2]">
          <div className="pointer-events-auto bg-canvas">
            {/* Hero */}
            <section className="overflow-x-clip px-5 pt-[150px] md:pt-[190px]">
              <HeroParallax
                className="mx-auto flex max-w-[1000px] flex-col items-center text-center"
                title={
                  <h1 className="display text-[clamp(2.625rem,7.6vw,6.875rem)] leading-[1] text-balance">
                    Websites &amp; web apps by <AsenraSerif />.
                  </h1>
                }
                subtitle={
                  <p className="mx-auto mt-6 max-w-[600px] text-[17px] text-muted text-pretty md:text-[19px]">
                    Say goodbye to slow WordPress templates and overpriced agencies. Fast static sites,
                    dynamic admin dashboards &amp; web apps from ₹3,999 to ₹14,999.
                  </p>
                }
                actions={
                  <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                    <CtaPrimary />
                    <CtaGlass />
                  </div>
                }
              />

              {/* Fluid showcase card */}
              <ShowcaseCard
                className="mx-auto mt-16 aspect-[4/5] max-w-[1280px] rounded-[25px] bg-surface sm:aspect-[16/9] md:mt-20 md:aspect-[1280/600] md:rounded-[48px]"
                overlay={
                  <>
                    <Image
                      src="/brand-wordmark.png"
                      alt="Asenra"
                      width={349}
                      height={61}
                      priority
                      className="h-auto w-[min(60vw,420px)] drop-shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                    />
                    <p className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[rgba(252,252,250,0.7)] md:text-[13px]">
                      Static · Dynamic · Web Apps · SEO / GEO / AEO
                    </p>
                  </>
                }
              >
                <video
                  src="/videos/showcase-fluid.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster="/limitless-hero-fluid.jpg"
                  aria-hidden
                  className="video-tint h-full w-full object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(10,10,10,0.15)_0%,rgba(10,10,10,0.55)_100%)]" />
              </ShowcaseCard>
            </section>

            <LogoMarquee />
            <ClientBrands />

            {/* Spotlight */}
            <section aria-label="Engineering standard" className="px-5 pt-[100px] md:pt-[120px]">
              <Reveal className="mx-auto max-w-[1000px]">
              <figure className="mx-auto grid max-w-[1000px] overflow-hidden rounded-[24px] border-t border-line bg-surface md:grid-cols-[1.15fr_1fr]">
                <div className="relative z-10 flex flex-col justify-between gap-10 p-8 md:p-12">
                  <div>
                    <div className="flex gap-1 text-white" aria-label="5 out of 5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="size-4" />
                      ))}
                    </div>
                    <blockquote className="mt-6 text-[20px] leading-[1.4] tracking-[-0.03em] text-ink md:text-[24px]">
                      &ldquo;Most agencies charge ₹50,000+ for slow WordPress sites. Asenra ships custom
                      Astro &amp; Next.js builds in days — owned 100% by you, capped at ₹14,999.&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full border border-line bg-canvas">
                      <Image src="/brand-mark.png" alt="" width={229} height={203} className="h-4 w-auto" />
                    </span>
                    <span className="text-[15px] text-ink">
                      Asenra OPC <span className="text-muted">· Engineering Standard</span>
                    </span>
                  </figcaption>
                </div>
                <div className="relative min-h-[260px] md:min-h-full">
                  <Image
                    src="/studio-architecture.jpg"
                    alt="Asenra studio composition"
                    fill
                    sizes="(min-width: 768px) 460px, 100vw"
                    className="object-cover [mask-image:linear-gradient(to_bottom,transparent,#000_45%)] md:[mask-image:linear-gradient(to_right,transparent,#000_55%)]"
                  />
                </div>
              </figure>
              </Reveal>
            </section>

            {/* Process */}
            <section id="process" className={sectionY}>
              <Reveal className="gradient-panel mx-auto max-w-[1200px] rounded-[50px] px-6 py-16 md:px-14 md:py-20">
                <SectionHeading
                  badge="Process"
                  title={
                    <>
                      Your website, <Em>effortlessly.</Em>
                    </>
                  }
                  intro="Launch a high-speed website or web app in three clear steps."
                />
                <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
                  {steps.map((step, i) => (
                    <Reveal as="li" delay={i * 0.1} key={step.title} className="flex flex-col items-center text-center">
                      <span className="glass grid size-14 place-items-center rounded-[16px] border border-line text-ink">
                        <step.icon className="size-6" />
                      </span>
                      <p className="mt-5 text-[13px] text-muted">Step {i + 1}</p>
                      <h3 className="mt-1 text-[22px] tracking-[-0.04em] text-ink">{step.title}</h3>
                      <p className="mt-2 max-w-[300px] text-[16px] text-muted">{step.body}</p>
                    </Reveal>
                  ))}
                </ol>
                <div className="mt-14 flex justify-center">
                  <CtaPrimary />
                </div>
              </Reveal>
            </section>

            {/* Work */}
            <section id="work" className="py-[100px] md:py-[120px]">
              <SectionHeading
                className="px-5"
                badge="Work"
                title={
                  <>
                    Built to <Em>perform.</Em>
                  </>
                }
                intro="Every Asenra offering, from a ₹3,999 landing page to a ₹14,999 web app with UPI payments."
              />
              <Reveal delay={0.1}>
                <WorkGrid />
              </Reveal>
            </section>

            {/* Benefits */}
            <section id="benefits" className={sectionY}>
              <SectionHeading
                badge="Benefits"
                title={
                  <>
                    Fast, quality <Em>&amp; fair.</Em>
                  </>
                }
                intro="Asenra replaces slow templates and expensive agencies with fixed-price builds delivered in days."
              />
              <div className="mx-auto mt-14 grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-16">
                <Reveal className="relative overflow-hidden rounded-[24px] border-t border-line bg-surface">
                  <div className="relative h-[300px] md:h-[340px]">
                    <Image
                      src="/studio-architecture.jpg"
                      alt=""
                      fill
                      sizes="(min-width: 768px) 540px, 100vw"
                      className="object-cover [mask-image:linear-gradient(to_bottom,#000_30%,transparent)]"
                    />
                  </div>
                  <div className="relative -mt-20 p-8">
                    <p className="text-[22px] leading-[1.35] tracking-[-0.03em] text-ink">
                      Your domain, code and database are yours from day one. Live in days, not months.
                    </p>
                    <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-6">
                      {[
                        ["3–10", "days to launch"],
                        ["₹0", "static hosting"],
                        ["100%", "ownership"],
                      ].map(([value, label]) => (
                        <div key={label}>
                          <dt className="sr-only">{label}</dt>
                          <dd className="text-[24px] tracking-[-0.05em] text-ink tabular-nums">{value}</dd>
                          <dd className="text-[13px] text-muted">{label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
                <ul className="flex flex-col gap-10">
                  {benefits.map((b, i) => (
                    <Reveal as="li" delay={0.1 + i * 0.1} key={b.title} className="flex gap-5">
                      <span className="glass grid size-12 shrink-0 place-items-center rounded-[14px] border border-line text-ink">
                        <b.icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="text-[20px] tracking-[-0.04em] text-ink">{b.title}</h3>
                        <p className="mt-1.5 text-[16px] text-muted">{b.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </section>

            {/* Features */}
            <section id="features" className={sectionY}>
              <Reveal className="gradient-panel mx-auto max-w-[1200px] rounded-[50px] px-6 py-16 md:px-14 md:py-20">
                <SectionHeading
                  badge="Features"
                  title={
                    <>
                      Reasons you will <Em>love</Em> us.
                    </>
                  }
                  intro="Once you launch with Asenra, you'll never go back to slow templates. Seriously."
                />
                <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map((f, i) => (
                    <Reveal as="li" delay={(i % 3) * 0.1} key={f.title} className="flex flex-col items-center text-center">
                      <span className="glass grid size-12 place-items-center rounded-[14px] border border-line text-ink">
                        <f.icon className="size-5" />
                      </span>
                      <h3 className="mt-5 text-[20px] tracking-[-0.04em] text-ink">{f.title}</h3>
                      <p className="mt-1.5 max-w-[300px] text-[16px] text-muted">{f.body}</p>
                    </Reveal>
                  ))}
                </ul>
                <div className="mt-14 flex justify-center">
                  <CtaPrimary />
                </div>
              </Reveal>
            </section>

            {/* Solution */}
            <section id="solution" className="py-[100px] md:py-[120px]">
              <SectionHeading
                className="px-5"
                badge="Solution"
                title={
                  <>
                    All your <Em>web</Em> needs.
                  </>
                }
                intro="Running a business online means more than a homepage. We cover everything, so you never need another agency."
              />
              <Reveal delay={0.1} className="mx-auto mt-14 flex max-w-[1400px] flex-col gap-4">
                {solutions.map((row, i) => (
                  <Marquee key={i} duration={45} reverse={i === 1} gap={16}>
                    {row.map((item) => (
                      <span
                        key={item.label}
                        className="glass flex h-[78px] w-[260px] shrink-0 items-center gap-4 rounded-[12px] border border-line bg-[rgba(13,13,13,0.4)] px-5 text-[17px] text-ink"
                      >
                        <item.icon className="size-5 shrink-0 text-muted" />
                        {item.label}
                      </span>
                    ))}
                  </Marquee>
                ))}
              </Reveal>
            </section>

            {/* Pricing */}
            <section id="pricing" className={sectionY}>
              <SectionHeading
                badge="Pricing"
                title={
                  <>
                    Pricing that&apos;s so <Em>simple.</Em>
                  </>
                }
                intro="Pick a fixed-price build. Add optional monthly care only if you want it."
              />
              <Reveal delay={0.1}>
                <Pricing />
              </Reveal>
            </section>
          </div>

          {/* FAQ + contact curtain over the footer reveal */}
          <section
            id="faq"
            className="pointer-events-auto relative rounded-b-[56px] bg-canvas px-5 pb-[100px] pt-[100px] shadow-[0_32px_64px_24px_#0a0a0a] md:rounded-b-[96px] md:pb-[140px] md:pt-[120px]"
          >
            <SectionHeading
              badge="FAQ"
              title={
                <>
                  Questions <Em>answered.</Em>
                </>
              }
              intro="Everything you need to know before you start."
            />
            <Faq items={faqs} />

            <div id="contact" className="mx-auto mt-[100px] max-w-[800px] md:mt-[120px]">
              <SectionHeading
                badge="Contact"
                title={
                  <>
                    Start your <Em>project.</Em>
                  </>
                }
                intro="Share a few lines. A fixed quote lands on WhatsApp or email within 24 hours."
              />
              <Reveal className="mt-12">
                <ProjectEnquiry />
              </Reveal>
            </div>
          </section>

          <div aria-hidden className="pointer-events-none h-[80vh] min-h-[540px]" />
        </main>

        <SiteFooter />
      </SmoothScroll>
    </>
  );
}
