import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import home from "../home.module.css";
import styles from "./workshop.module.css";
import { JobDemo } from "./JobDemo";
import { WORKSHOP } from "./workshop";
import { SITE_URL } from "@/config/site";

const TITLE = "Claude for Business Owners: Live Workshop, ₹299 | VamshiCreates";
const DESCRIPTION =
  "A two-hour live workshop for business owners in Telugu and English. Set up Claude, connect your files and apps, and hand over real work. Sunday, 17 January 2027, 11 am IST. ₹299.";
const EMAIL = "hello@vamshicreates.tech";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: WORKSHOP.path },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: WORKSHOP.path,
    siteName: "VamshiCreates",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/workshop/claude-workshop-share.png", width: 1200, height: 630 }],
  },
};

const outcomes = [
  {
    title: "Design",
    text: "Offer posters, menus, price lists, social posts and presentations in your colours, with your logo.",
  },
  {
    title: "Edit",
    text: "Old brochures, proposals, spreadsheets and documents, corrected without starting again.",
  },
  {
    title: "Write",
    text: "Blogs, product descriptions, customer replies and proposals that sound like your business.",
  },
  {
    title: "Build a website",
    text: "A business page with your services, photos and contact details, and changes made by asking.",
  },
];

const topics = [
  {
    term: "Setup",
    plain: "Create your account, install the desktop app and choose the settings that matter.",
    example: "I help you with the setup, so you begin with Claude working on your own laptop.",
  },
  {
    term: "Asking well",
    plain: "How to explain a job so the first result is close to what you wanted.",
    example: "“Make a poster” against “make a poster for my Sunday offer, in this size, for these customers”.",
  },
  {
    term: "Projects",
    plain: "One place for one part of your business. Claude reads your details there, so you stop repeating them.",
    example: "A “Shop” project that holds your price list, brand colours and common customer questions.",
  },
  {
    term: "Folder access",
    plain: "You pick a folder on your computer. Claude can read the files in it and save finished work there.",
    example: "“Rename these 80 bills by date and party name.”",
  },
  {
    term: "Connectors",
    plain: "Links between Claude and the apps you already use, such as Gmail, Calendar and Drive.",
    example: "“Which customers are still waiting for my reply?”",
  },
  {
    term: "MCP",
    plain: "The common standard behind connectors. It lets Claude plug in to many other tools.",
    example: "You learn what it is, when you need it and how to add one. No coding.",
  },
  {
    term: "Chrome extension",
    plain: "Claude works inside your browser: it reads pages, clicks and fills in forms while you watch.",
    example: "“Compare these five suppliers and put the prices in a table.”",
  },
  {
    term: "Computer use",
    plain: "For apps with no connector, Claude can look at your screen and use the mouse and keyboard. You approve each app.",
    example: "“Open this software and copy today’s entries into my sheet.”",
  },
  {
    term: "Handing over work",
    plain: "Give Claude a full job with several steps, check the result and ask for changes.",
    example: "Also what to check yourself, and what you should never hand over.",
  },
];

function RegisterButton({ large = false }: { large?: boolean }) {
  return (
    <a className={`${styles.register} ${large ? styles.registerLarge : ""}`} href={WORKSHOP.registerUrl}>
      Click here to register now
    </a>
  );
}

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "EducationEvent",
  name: "Claude for Business Owners",
  description: DESCRIPTION,
  startDate: WORKSHOP.startsAt,
  endDate: WORKSHOP.endsAt,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  inLanguage: ["te", "en"],
  image: `${SITE_URL}/workshop/claude-workshop-share.png`,
  location: { "@type": "VirtualLocation", url: `${SITE_URL}${WORKSHOP.path}/` },
  organizer: { "@type": "Person", name: "Vamshi Krishna", url: SITE_URL },
  performer: { "@type": "Person", name: "Vamshi Krishna" },
  offers: {
    "@type": "Offer",
    price: WORKSHOP.priceInr,
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    url: WORKSHOP.registerUrl,
  },
};

export default function ClaudeWorkshopPage() {
  return (
    <div className={`${home.page} ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }} />
      <a href="#main" className={home.skipLink}>Skip to content</a>

      <div className={home.container}>
        <header className={`${home.navigation} ${styles.navigation}`}>
          <Link className={home.brand} aria-label="VamshiCreates home" href="/">
            <img alt="" width={36} height={36} className={home.brandMark} src="/journey/main-dp-icon.jpg" />
            VamshiCreates
          </Link>
          <nav aria-label="Workshop" className={`${home.navLinks} ${styles.navLinks}`}>
            <a href="#learn">What you’ll learn</a>
            <a href="#cost">Cost</a>
            <a href="#questions">Questions</a>
          </nav>
          <a href={WORKSHOP.registerUrl} className={styles.navRegister}>Register, ₹{WORKSHOP.priceInr}</a>
        </header>

        <main id="main">
          <section className={styles.hero} aria-labelledby="workshop-title">
            <h1 id="workshop-title">Make your posters, price lists and website with Claude</h1>
            <img
              className={styles.heroImage}
              src="/workshop/claude-workshop-hero.webp"
              srcSet="/workshop/claude-workshop-hero-720.webp 720w, /workshop/claude-workshop-hero.webp 1080w"
              sizes="(max-width: 960px) calc(100vw - 36px), 560px"
              alt="A shop owner’s request, “Make a poster for my shop offer”, next to finished work: an offer poster, a price list, a blog and a shop website on a laptop. Vamshi Krishna, who teaches the workshop, sits in the middle."
              width={1080}
              height={1080}
              fetchPriority="high"
            />
            <div className={styles.heroDetails}>
              <p className={styles.lead}>
                A live workshop for business owners. I help you set up Claude, then you learn to get this work done by
                asking for it. No coding.
              </p>
              <dl className={styles.facts}>
                <div><dt>When</dt><dd>{WORKSHOP.dayMonth}<br />{WORKSHOP.time}</dd></div>
                <div><dt>Where</dt><dd>{WORKSHOP.place}</dd></div>
                <div><dt>Language</dt><dd>{WORKSHOP.language}</dd></div>
                <div><dt>Fee</dt><dd>₹{WORKSHOP.priceInr}</dd></div>
              </dl>
              <RegisterButton large />
            </div>
          </section>

          <section className={`${styles.section} ${styles.ask}`} aria-labelledby="outcomes-title">
            <div>
              <h2 id="outcomes-title">You ask. Claude makes it.</h2>
              <dl className={styles.outcomes}>
                {outcomes.map((item) => (
                  <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>
                ))}
              </dl>
            </div>
            <JobDemo />
          </section>

          <section id="learn" className={styles.section} aria-labelledby="learn-title">
            <div className={styles.sectionIntro}>
              <h2 id="learn-title">What you’ll learn, in plain words</h2>
              <p>These words sound technical. Each one is simple once you see it used on a real job.</p>
            </div>
            <dl className={styles.topics}>
              {topics.map((topic) => (
                <div key={topic.term}>
                  <dt>{topic.term}</dt>
                  <dd>{topic.plain}</dd>
                  <dd className={styles.example}>{topic.example}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="cost" className={styles.section} aria-labelledby="cost-title">
            <div className={styles.sectionIntro}>
              <h2 id="cost-title">What it costs</h2>
              <p>Two separate payments: one to me for the workshop, one to Anthropic if you take a paid Claude plan.</p>
            </div>
            <div className={styles.costs}>
              <div className={styles.costMain}>
                <h3>Workshop</h3>
                <p className={styles.amount}>₹{WORKSHOP.priceInr}</p>
                <p>One payment for the two-hour live session on {WORKSHOP.date}.</p>
                <RegisterButton />
                <p className={styles.payNote}>You pay on SuperProfile. The page shows the name Ee Line Chusava, my brand for filmmakers.</p>
              </div>
              <div className={styles.costSide}>
                <h3>Claude Pro plan</h3>
                <p className={styles.amount}>₹2,399 <span>a month</span></p>
                <p>
                  Paid directly to Anthropic, not included in the workshop fee. This was the monthly price on Claude’s
                  website in India, with GST, when checked on 2 January 2027. See{" "}
                  <a href="https://claude.com/pricing">today’s price</a>.
                </p>
                <p>
                  The free plan covers chat, connectors and up to five projects. Computer use and the Chrome extension need
                  a paid plan, so take Pro if you want to try everything along with me.
                </p>
              </div>
            </div>
          </section>

          <section className={`${styles.section} ${styles.host}`} aria-labelledby="host-title">
            <img
              src="/journey/mallareddy/class-3.jpg"
              alt="Vamshi teaching a class on AI in content creation"
              width={1200}
              height={800}
              loading="lazy"
            />
            <div>
              <h2 id="host-title">Your teacher, Vamshi Krishna</h2>
              <p>
                I build websites, AI tools and automations. I have taught AI in content creation to Malla Reddy
                engineering students, helped take aha’s YouTube channel past 10 lakh subscribers, and I’m co-founding
                mylogline, a writing tool for filmmakers.
              </p>
              <p>I use these tools in my own work, so the workshop is built around real jobs.</p>
              <Link className={home.textLink} href="/projects">
                See what I’ve built <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section id="questions" className={styles.section} aria-labelledby="questions-title">
            <h2 id="questions-title">Before you register</h2>
            <div className={`${home.faqList} ${styles.faq}`}>
              <details>
                <summary>What should I keep ready?<span aria-hidden="true">+</span></summary>
                <p>A Windows or Mac laptop, Google Chrome and a steady internet connection. Keep a folder with a few of your own business files, such as a logo, a price list or an old brochure, so you can practise on them.</p>
              </details>
              <details>
                <summary>Can I join from my phone?<span aria-hidden="true">+</span></summary>
                <p>You can watch on a phone, but folder access, the Chrome extension and computer use need a laptop or desktop.</p>
              </details>
              <details>
                <summary>I use Codex or ChatGPT. Is this still useful?<span aria-hidden="true">+</span></summary>
                <p>Yes. I teach mostly on Claude. Codex is OpenAI’s tool for the same style of working, and I’ll show where it fits. Explaining a job, sharing the right files and checking the result work the same way in both.</p>
              </details>
              <details>
                <summary>Is it safe to give Claude my files?<span aria-hidden="true">+</span></summary>
                <p>You choose which folders and apps it can open, and you can take that access back. In the workshop I also cover what to keep away from it, such as passwords and bank details, and why you should check its work before you use it.</p>
              </details>
              <details>
                <summary>How do I get the Google Meet link?<span aria-hidden="true">+</span></summary>
                <p>It goes to the email address you enter while paying, before the workshop. If you don’t see it, write to <a href={`mailto:${EMAIL}?subject=Claude%20workshop`}>{EMAIL}</a>.</p>
              </details>
            </div>
          </section>

          <section className={styles.closing} aria-labelledby="closing-title">
            <h2 id="closing-title">Bring one job you’re tired of doing</h2>
            <p>{WORKSHOP.date}, {WORKSHOP.time}. {WORKSHOP.place}. ₹{WORKSHOP.priceInr}.</p>
            <RegisterButton large />
          </section>
        </main>

        <footer className={home.footer}>
          <p className={styles.disclaimer}>
            An independent workshop by VamshiCreates. Not run or endorsed by Anthropic or OpenAI. Claude is a product of
            Anthropic; Codex is a product of OpenAI.
          </p>
          <div className={home.footerLinks}>
            <Link href="/">Home</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </footer>
      </div>

      <div className={styles.mobileBar}>
        <span><strong>₹{WORKSHOP.priceInr}</strong>{WORKSHOP.shortDate}, 11 am</span>
        <a className={styles.register} href={WORKSHOP.registerUrl}>Register now</a>
      </div>
    </div>
  );
}
