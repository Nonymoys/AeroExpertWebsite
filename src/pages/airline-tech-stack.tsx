import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { airline_tech_stack } from 'virtual:content';

// ─── Airline colour tags ──────────────────────────────────────────────────────

const AIRLINE_TAGS: Record<string, { label: string; bgClass: string; textClass: string }> = {
  EK: { label: 'EK', bgClass: 'bg-[hsl(var(--destructive)/0.85)]', textClass: 'text-white' },
  QR: { label: 'QR', bgClass: 'bg-[hsl(var(--destructive)/0.55)]', textClass: 'text-white' },
  FZ: { label: 'FZ', bgClass: 'bg-[hsl(var(--destructive))]', textClass: 'text-white' },
  G9: { label: 'G9', bgClass: 'bg-[hsl(var(--warning))]', textClass: 'text-black' },
  YS: { label: 'YS', bgClass: 'bg-[hsl(var(--accent))]', textClass: 'text-white' },
  AX: { label: 'AX', bgClass: 'bg-[hsl(var(--info))]', textClass: 'text-white' },
  QAPCO: { label: 'QAPCO', bgClass: 'bg-[hsl(var(--success))]', textClass: 'text-white' },
};

// ─── Journey steps ────────────────────────────────────────────────────────────

const journeySteps = [
  { num: 1, label: 'SELL' },
  { num: 2, label: 'BOOK' },
  { num: 3, label: 'CHECK IN' },
  { num: 4, label: 'FLY' },
  { num: 5, label: 'MAINTAIN' },
  { num: 6, label: 'SHIP' },
  { num: 7, label: 'ACCOUNT' },
];

// ─── Tech stack cards ─────────────────────────────────────────────────────────

type System = { name: string; airlines: string[] };
type Card = { num: number; title: string; subtitle: string; systems: System[] };

const cards: Card[] = [
  {
    num: 1,
    title: 'Reservations & PSS',
    subtitle: 'Booking, inventory and sales channels',
    systems: [
      { name: 'AeroCRS / GO7 PSS', airlines: ['YS'] },
      { name: 'IBE airarabia.com', airlines: ['G9'] },
      { name: 'XBE', airlines: ['G9'] },
      { name: 'Booking engine & app', airlines: ['YS'] },
      { name: 'Pricing & group booking', airlines: ['G9'] },
    ],
  },
  {
    num: 2,
    title: 'Distribution & NDC',
    subtitle: 'Selling through agents, GDS and partners',
    systems: [
      { name: 'Nuflights NDC', airlines: ['YS'] },
      { name: 'Amadeus GDS', airlines: ['YS'] },
      { name: 'WorldTicket GDS', airlines: ['YS'] },
      { name: 'Agents API', airlines: ['G9'] },
      { name: 'GDS integration', airlines: ['G9'] },
      { name: 'Cozmo ancillaries', airlines: ['G9'] },
      { name: 'Arcube ancillaries', airlines: ['YS'] },
    ],
  },
  {
    num: 3,
    title: 'Revenue Management & Accounting',
    subtitle: 'Forecast, price and account for every sale',
    systems: [
      { name: 'RAPID, 21 airlines', airlines: ['AX'] },
      { name: 'Proration & fare audit', airlines: ['AX'] },
      { name: 'SkyTRAACS', airlines: ['YS'] },
      { name: 'Revenue management', airlines: ['G9'] },
      { name: 'PAX & cargo accounting', airlines: ['G9'] },
    ],
  },
  {
    num: 4,
    title: 'Customer & Contact Centre',
    subtitle: 'Every channel to the passenger',
    systems: [
      { name: 'Ameyo omnichannel', airlines: ['YS'] },
      { name: 'IRROPS campaigns', airlines: ['YS'] },
      { name: 'Cisco contact centre', airlines: ['G9'] },
      { name: 'Falcon social', airlines: ['G9'] },
      { name: 'Fruit campaigns', airlines: ['G9'] },
      { name: 'Tag Manager & Quantum', airlines: ['G9'] },
    ],
  },
  {
    num: 5,
    title: 'Departure Control & Ground',
    subtitle: 'Check-in to boarding and load control',
    systems: [
      { name: 'Abomis DCS', airlines: ['YS'] },
      { name: 'Amadeus DCS link', airlines: ['G9'] },
      { name: 'Baggage reconciliation', airlines: ['YS'] },
      { name: 'Electronic load sheet', airlines: ['G9', 'YS'] },
      { name: 'W&B automation', airlines: ['YS'] },
    ],
  },
  {
    num: 6,
    title: 'Flight Operations',
    subtitle: 'Planning, dispatch and the flight deck',
    systems: [
      { name: 'AIMS', airlines: ['FZ', 'G9'] },
      { name: 'LIDO', airlines: ['G9'] },
      { name: 'NetLine', airlines: ['G9'] },
      { name: 'AZAERO OFP & EFB', airlines: ['YS'] },
      { name: 'FlySmart', airlines: ['G9', 'YS'] },
      { name: 'AvioBook EFB', airlines: ['G9'] },
      { name: 'mPilot', airlines: ['G9'] },
      { name: 'Aerodata TLR', airlines: ['G9'] },
      { name: 'AIRCOM ACARS', airlines: ['G9', 'YS'] },
      { name: 'Global Beacon', airlines: ['G9'] },
      { name: 'Flightradar', airlines: ['YS'] },
      { name: 'Disruption management', airlines: ['FZ', 'G9'] },
    ],
  },
  {
    num: 7,
    title: 'Crew Management',
    subtitle: 'Rostering, briefing and legality',
    systems: [
      { name: 'AeroOps crew', airlines: ['G9'] },
      { name: 'FLYPAL crew rostering', airlines: ['YS'] },
      { name: 'Lido crew briefing', airlines: ['G9'] },
    ],
  },
  {
    num: 8,
    title: 'Maintenance & Engineering',
    subtitle: 'Airworthiness, records and reliability',
    systems: [
      { name: 'AMOS', airlines: ['FZ', 'G9'] },
      { name: 'TRAX', airlines: ['QR'] },
      { name: 'AixNXT', airlines: ['YS'] },
      { name: 'Nvable ETLB', airlines: ['G9'] },
      { name: 'AirNavX', airlines: ['G9', 'YS'] },
      { name: 'Skywise', airlines: ['G9', 'YS'] },
      { name: 'Aviatar', airlines: ['G9', 'YS'] },
      { name: '737 MAX LSAP', airlines: ['FZ'] },
      { name: 'RFID AeroCheck/Track', airlines: ['FZ'] },
      { name: 'E-tech & cabin logs', airlines: ['QR'] },
    ],
  },
  {
    num: 9,
    title: 'Safety & Quality',
    subtitle: 'SMS, audits and flight data',
    systems: [
      { name: 'QAMS', airlines: ['QR'] },
      { name: 'Aerobytes', airlines: ['FZ'] },
      { name: 'IQSMS', airlines: ['G9'] },
      { name: 'Q-Pulse', airlines: ['G9'] },
      { name: 'AirFASE', airlines: ['G9'] },
      { name: 'FLYPAL SMS/QMS', airlines: ['YS'] },
      { name: 'Nest Digital FDM', airlines: ['YS'] },
      { name: 'FOS / SPS', airlines: ['YS'] },
    ],
  },
  {
    num: 10,
    title: 'Cargo',
    subtitle: 'Booking, handling, customs and B2B',
    systems: [
      { name: 'SkyChain', airlines: ['EK', 'FZ'] },
      { name: 'skycargo.com + FreightWorks', airlines: ['EK'] },
      { name: 'Staff Cargo', airlines: ['EK'] },
      { name: 'UK/US customs', airlines: ['EK'] },
      { name: 'e-cargoware', airlines: ['YS'] },
      { name: 'Kago B2B portal', airlines: ['YS'] },
      { name: 'Safiri parcel app', airlines: ['YS'] },
    ],
  },
  {
    num: 11,
    title: 'Data & AI',
    subtitle: 'Turning data into decisions',
    systems: [
      { name: 'Snowflake BI', airlines: ['YS'] },
      { name: 'Claude AI (W&B)', airlines: ['YS'] },
      { name: 'Corporate KPI scorecard', airlines: ['EK'] },
      { name: 'Central One DB', airlines: ['G9'] },
      { name: 'SkyBreathe AI fuel', airlines: ['G9'] },
      { name: 'Strokejet AI fuel', airlines: ['YS'] },
    ],
  },
  {
    num: 12,
    title: 'Foundation: ERP, Cloud & Security',
    subtitle: 'The layer everything runs on',
    systems: [
      { name: 'Oracle Fusion & EPM', airlines: ['G9'] },
      { name: 'SAP', airlines: ['QAPCO'] },
      { name: 'AWS containers', airlines: ['G9'] },
      { name: 'Oracle Cloud (OCI)', airlines: ['G9'] },
      { name: 'WMS', airlines: ['QR'] },
      { name: 'Direct operating cost', airlines: ['G9'] },
      { name: 'ISO 27001 · SSO · MFA', airlines: ['EK', 'QR', 'FZ', 'G9', 'YS', 'AX', 'QAPCO'] },
    ],
  },
];

const legendItems = [
  { code: 'EK', name: 'Emirates Group' },
  { code: 'QR', name: 'Qatar Airways' },
  { code: 'FZ', name: 'flydubai' },
  { code: 'G9', name: 'Air Arabia' },
  { code: 'YS', name: 'Flightlink' },
  { code: 'AX', name: 'Accelya (RAPID)' },
  { code: 'QAPCO', name: 'QAPCO' },
];

// ─── Fade-in variant ──────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AirlineTechStackPage() {
  const siteUrl = 'https://aeroexpertconsulting.com';
  const pageUrl = `${siteUrl}/airline-tech-stack`;
  const title = 'Airline Tech Stack – 69 Systems & 52 Integrations | AeroExpert';
  const description =
    'A first-hand view of 69 airline IT systems and 52 integrations across reservations, flight ops, MRO, cargo, data and more — built across 5 airlines over 28 years.';

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${pageUrl}#webpage`,
            name: title,
            url: pageUrl,
            description,
            isPartOf: { '@id': `${siteUrl}/#website` },
            about: { '@id': `${siteUrl}/#organization` },
          }).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden py-20 md:py-28 bg-background">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(hsl(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="pill-blue inline-block mb-5"
            >
              Aviation IT · First-hand experience
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {airline_tech_stack.hero.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-lg md:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto"
            >
              {airline_tech_stack.hero.subtitle}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="text-sm text-muted-foreground/70"
            >
              {airline_tech_stack.hero.byline}
            </motion.p>
          </div>
        </section>

        {/* ── Journey Strip ── */}
        <section className="py-10 border-y border-border bg-card">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col sm:flex-row items-center justify-center">
              {journeySteps.map((step, i) => (
                <div key={step.num} className="flex flex-col sm:flex-row items-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg bg-[hsl(var(--journey-circle))]">
                      {step.num}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                      {step.label}
                    </span>
                  </div>
                  {i < journeySteps.length - 1 && (
                    <div className="hidden sm:block w-8 h-px mx-1 mt-[-1.2rem] bg-accent/40" />
                  )}
                  {i < journeySteps.length - 1 && (
                    <div className="sm:hidden w-px h-5 my-1 bg-accent/40" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats Bar ── */}
        <section className="py-12 border-b border-border bg-secondary">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
              {airline_tech_stack.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col items-center gap-1">
                  <span
                    className="text-3xl md:text-4xl font-bold text-accent"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Delivered At ── */}
        <section className="py-10 border-b border-border bg-card">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-6">
              Delivered at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {airline_tech_stack.deliveredAt.map((org) => (
                <span
                  key={org.id}
                  className="px-4 py-2 rounded-full border border-accent/20 text-sm font-medium text-foreground bg-muted"
                >
                  {org.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── 12-Card Grid ── */}
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-foreground mb-10 text-center"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              The Full Stack
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {cards.map((card, idx) => (
                <motion.div
                  key={card.num}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 3) * 0.07 }}
                  className="card-glass rounded-xl p-5 flex flex-col gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 bg-[hsl(var(--card-badge))]">
                      {card.num}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{card.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {card.systems.map((sys) => (
                      <span
                        key={sys.name}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium border border-accent/15 bg-muted text-foreground"
                      >
                        {sys.name}
                        <span className="flex gap-0.5 ml-0.5">
                          {sys.airlines.map((code) => {
                            const tag = AIRLINE_TAGS[code];
                            if (!tag) return null;
                            return (
                              <span
                                key={code}
                                className={`inline-block px-1 rounded text-[8px] font-bold leading-4 ${tag.bgClass} ${tag.textClass}`}
                              >
                                {tag.label}
                              </span>
                            );
                          })}
                        </span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Legend ── */}
        <section className="py-10 border-t border-border bg-card">
          <div className="max-w-4xl mx-auto px-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-5 text-center">
              Airline key
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {legendItems.map((item) => {
                const tag = AIRLINE_TAGS[item.code];
                return (
                  <div key={item.code} className="flex items-center gap-2">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${tag.bgClass} ${tag.textClass}`}>
                      {item.code}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2
                className="text-2xl md:text-3xl font-bold text-foreground mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Ready to modernise your airline IT?
              </h2>
              <p className="text-muted-foreground mb-8">
                We bring first-hand experience across every layer of the airline tech stack — from PSS selection to ERP integration.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-colors duration-150 shadow-lg"
              >
                <span>{airline_tech_stack.cta.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
