import React from "react";
import { agencyPages, booking, cases, services } from "../data/agency";
const serviceDetails: Record<string, string[][]> = {
  "/ai-seo-uae": [
    [
      "Start with real buyer questions",
      "Compare how assistants answer the same UAE buyer question across tools, locations and languages. Save the wording, date, sources and brands mentioned so later checks are comparable."
    ],
    [
      "Fix the gaps the evidence supports",
      "When assistants surface outdated terms or overlook a genuine service, check the underlying pages and source material. Prioritise corrections that improve the customer’s ability to evaluate the offer."
    ]
  ],
  "/digital-marketing-agency-uae": [
    [
      "Pick the enquiries you want more of",
      "A corporate travel enquiry and a holiday package enquiry need separate content and qualification. Agree which customers, offers and routes justify the investment before planning a campaign."
    ],
    [
      "Follow the customer after the click",
      "Check the landing page, form, WhatsApp handoff and what the team receives. Use confirmed enquiries and qualification feedback to decide where to invest next."
    ]
  ],
  "/website-seo-uae": [
    [
      "Keep useful pages and give each intent a home",
      "Inventory existing URLs before proposing new ones. Where two pages answer the same question, choose which one to strengthen and plan redirects only where the old address can safely move."
    ],
    [
      "Check the finished site",
      "Review affected templates and test internal links, canonical URLs, crawlable content and the enquiry journey. Confirm that the intended changes are visible on the public pages after deployment."
    ]
  ]
};

export function AgencyPage({ path }: { path: string }) {
  const overview = path === "/";
  const portfolio = path === "/case-studies";
  const service = services.find(([url]) => url === path);
  const heading = overview ? "AI SEO and digital marketing agency in the UAE" : portfolio ? "Website and AI SEO case studies" : service?.[1];
  return <div className="agency-page">
    <section className="agency-hero"><div className="section-shell">
      <p className="agency-kicker">TRYPREZLO · UNITED ARAB EMIRATES</p>
      <h1>{heading}</h1>
      <p>{overview ? "We research how buyers find your services, fix what they encounter on your website and help turn that interest into enquiries. We are the UAE agency behind Prezlo.io." : portfolio ? "See how we applied buyer research, website structure and evidence across travel, mobility, business setup and software." : service?.[2]}</p>
      <div className="agency-actions"><a href={booking}>Book a strategy meeting</a><a href={portfolio ? "/ai-seo-uae" : "/case-studies"}>{portfolio ? "Explore our AI SEO work" : "See client work"}</a></div>
    </div></section>
    <section className="section-shell agency-section">
      <h2>{portfolio ? "The work and its evidence" : overview ? "What we can improve" : "How we approach the work"}</h2>
      <div className="agency-grid">{portfolio ? cases.map(([name, industry, summary, source]) => <article key={name}><small>{industry}</small><h3>{name}</h3><p>{summary}</p><a href={source}>Read the source ↗</a></article>) : overview ? services.map(([url, title], i) => <article key={url}><h3><a href={url}>{title}</a></h3><p>{["Review who appears in AI answers and what buyers can verify about your business.", "Connect priority offers to useful content and a measurable enquiry path.", "Plan, build and check the pages your customers need to make a decision."][i]}</p></article>) : (serviceDetails[path] ?? []).map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    {overview && <section className="section-shell agency-section"><h2>From buyer question to enquiry</h2><div className="agency-grid">{cases.slice(0,4).map(([name, industry]) => <article key={name}><small>{industry}</small><h3>{name}</h3><a href="/case-studies">Explore the work ↗</a></article>)}</div></section>}
    {overview && <section className="section-shell agency-section"><h2>What happens when we work together?</h2><div className="agency-grid">
      <article><h3>Where do we start?</h3><p>Bring a website, a priority service and the customers you want to reach. We compare the pages you already have with the questions those buyers ask and review the enquiry path.</p></article>
      <article><h3>Can you work on our current website?</h3><p>We can audit public pages and prepare a scope first. Delivery depends on the CMS or repository access available. We agree what can be edited and how you will review the changes before work begins.</p></article>
      <article><h3>How do you measure progress?</h3><p>We look at relevant search impressions and clicks, dated AI answer samples and confirmed enquiries where tracking is available. A visit, a contact click and a qualified lead are recorded separately.</p></article>
      <article><h3>Who leads the technical work?</h3><p><a href="https://loptypascal.com/">Lopty Pascal</a> co-founded Prezlo and works on AI SEO, GEO and technical website implementation. The team uses <a href="https://prezlo.io/">Prezlo.io</a> for visibility research and monitoring.</p></article>
      <article><h3>Do you cover markets outside the UAE?</h3><p>TryPrezlo focuses on UAE businesses and brands selling into the Emirates. For a US-focused engagement, see <a href="https://us.prezlo.io/">Prezlo USA</a>.</p></article>
    </div><div className="agency-actions"><a href={booking}>Book a strategy meeting</a><a href="/contact">Contact the team</a></div></section>}
    <nav className="section-shell agency-services" aria-label="Agency services">{agencyPages.filter(([url])=>url!==path).map(([url,label])=><a href={url} key={url}>{label}</a>)}</nav>
  </div>;
}
