import { useEffect, useMemo, useState } from "react";
import { products, engineeringProducts, trainingModules, ascendPackages, fractionalCXO, type Product } from "./data";
import {
  KingsfordLockup,
  KingsfordExecutiveLockup,
  ShieldMark,
  ShieldWatermark,
  SocialRow,
  SOCIAL_LINKS,
  LinkedInIcon,
  XIcon,
} from "./components/Brand";

/* ---------------- Diagnostic opener (global event) ---------------- */

const openDiagnostic = () =>
  window.dispatchEvent(new CustomEvent("kcg:open-diagnostic"));

/* ---------------- Shared UI ---------------- */

function Logo({ light = false, size = "sm" as "sm" | "md" }: { light?: boolean; size?: "sm" | "md" }) {
  return <KingsfordLockup variant={light ? "light" : "dark"} size={size} />;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] tracking-[0.32em] text-ink-muted uppercase font-medium">
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  italic,
  intro,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} mb-12 sm:mb-16`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] text-ink">
        {title}
        {italic && <span className="italic-serif"> {italic}</span>}
        <span className="text-accent">.</span>
      </h2>
      {intro && <p className="mt-6 text-ink-muted text-base sm:text-lg leading-relaxed">{intro}</p>}
    </div>
  );
}

/* ---------------- Header ---------------- */

const NAV = [
  { label: "About", id: "about" },
  { label: "Suite", id: "suite" },
  { label: "Academy", id: "academy" },
  { label: "Engineering", id: "engineering" },
  { label: "Executive", id: "executive" },
  { label: "Roadmap", id: "roadmap" },
  { label: "Engagement", id: "engagement" },
  { label: "Contact", id: "contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "damask-deep/95 backdrop-blur border-b border-white/10 bg-charcoal-deep/95"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#top">
          <Logo light />
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <SocialRow variant="dark" size="sm" className="hidden md:flex" />
          <button
            onClick={openDiagnostic}
            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white transition-colors"
          >
            Book Diagnostic →
          </button>
          <button
            className="lg:hidden p-2"
            onClick={() => setOpen((s) => !s)}
            aria-label="Menu"
          >
            <div className="w-5 h-px bg-white mb-1.5" />
            <div className="w-5 h-px bg-white mb-1.5" />
            <div className="w-5 h-px bg-white" />
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden damask-deep border-t border-white/10">
          <div className="px-6 py-4 flex flex-col gap-3">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="text-sm text-white/80 py-1.5"
              >
                {n.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openDiagnostic();
              }}
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 bg-accent text-charcoal-deep text-sm font-medium"
            >
              Book Diagnostic →
            </button>
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-3">
              <span className="text-[10px] tracking-[0.28em] uppercase text-white/50">Follow</span>
              <SocialRow variant="dark" size="sm" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-6 lg:px-10 damask-dark text-white overflow-hidden"
    >
      {/* Oversized translucent shield — the signature brand backdrop */}
      <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
        <ShieldWatermark className="w-[560px] h-[680px]" />
      </div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="text-[11px] tracking-[0.32em] uppercase text-accent font-medium">
            Strategy · Operations · Transformation
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[88px] leading-[0.98] mt-6 text-white">
            Advisory that
            <br />
            Drives <span className="italic-serif text-accent">Impact</span>
            <span className="text-accent">.</span>
          </h1>

          {/* Brand tagline rule — like the business card */}
          <div className="flex items-center gap-3 mt-6">
            <div className="h-px w-10 bg-white/40" />
            <div className="italic-serif text-sm tracking-wide text-white/70">
              India Advisory Practice · Est. 2026
            </div>
          </div>

          <p className="mt-7 text-white/75 text-lg max-w-xl leading-relaxed">
            India's most comprehensive MSME transformation suite — 12 signature consulting products,
            4 training academies and 3 engineering practices, purpose-built for the country's
            63&nbsp;million micro, small and medium enterprises.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#suite"
              className="inline-flex items-center px-7 py-3.5 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white transition-colors"
            >
              Explore the Suite
            </a>
            <button
              onClick={openDiagnostic}
              className="inline-flex items-center px-7 py-3.5 border border-white/40 text-white text-sm hover:bg-white hover:text-charcoal-deep transition-colors"
            >
              Schedule Diagnostic
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:flex justify-end relative">
          {/* Empty — shield watermark is positioned absolutely behind */}
          <div className="w-[360px] h-[420px]" />
        </div>
      </div>

      {/* Bottom credential strip — like business-card meta line */}
      <div className="relative max-w-7xl mx-auto mt-16 lg:mt-24 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.28em] uppercase text-white/50">
        <div>Mumbai · Delhi · Bengaluru · 40+ MSME Clusters</div>
        <div>www.kingsfordcg.com</div>
      </div>
    </section>
  );
}

/* ---------------- Stat strip ---------------- */

function StatStrip() {
  const stats = [
    { num: "12", label: "Signature Products" },
    { num: "63M+", label: "Indian MSMEs" },
    { num: "22", label: "Training Modules" },
    { num: "40+", label: "MSME Clusters Served" },
  ];
  return (
    <section className="damask-deep text-white border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-10 lg:py-12 text-center">
            <div className="font-serif text-4xl lg:text-5xl text-white">
              {s.num}
              <span className="text-accent">.</span>
            </div>
            <div className="mt-3 text-[11px] tracking-[0.28em] text-white/60 uppercase">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Executive Overview ---------------- */

function Overview() {
  const rows = [
    ["Consulting Products", "12 Signature Products — Operations, Finance, HR, Sales, Legal, Tech, Brand & Growth"],
    ["Training Programs", "4 Academies · 22 Modules — Mindset, Leadership, Sales Mastery, Financial Literacy"],
    ["Engineering Products", "3 Specialised Engineering Practices — Manufacturing, Infrastructure & Sustainability"],
    ["Engagement Models", "4 Flexible Models — Retainer · Project · Fractional CXO · Outcome-Linked"],
    ["Investment Approach", "Calibrated for every MSME segment — from early-stage to enterprise"],
    ["Delivery Model", "Onsite + Virtual Advisory · KCG Portal · Fractional Embedded Experts"],
    ["Coverage", "Tier 1, 2 & 3 — Mumbai, Delhi, Bengaluru + 40+ MSME clusters"],
    ["Governing Framework", "The KCG ASCEND Transformation Model — 6 Stages, Measurable at Every Milestone"],
  ];
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-10 bg-cream-light">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="ABOUT KCG · EXECUTIVE OVERVIEW"
          title="The MSME"
          italic="opportunity"
          intro="India is home to over 63 million MSMEs — contributing approximately 30% of GDP and employing more than 110 million people. Yet most operate without professional management systems. KCG transforms that reality with the country's most comprehensive, purpose-built MSME consulting suite."
        />
        <div className="border-t border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="grid sm:grid-cols-12 gap-4 py-5 border-b border-line">
              <div className="sm:col-span-4 text-sm font-medium text-ink tracking-wide">{k}</div>
              <div className="sm:col-span-8 text-sm text-ink-muted leading-relaxed">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Challenge Landscape ---------------- */

function Challenges() {
  const blocks = [
    {
      title: "Business Operations",
      items: [
        "Production runs on informal instructions — no SOPs, no quality checks",
        "Vendor relationships managed on trust — no contracts, no SLAs",
        "Inventory piling up or running out due to no demand planning",
        "Customer delivery delays causing repeat complaints",
        "Owner personally supervising everything — unable to step away",
        "Machine breakdowns costing lakhs — no preventive maintenance",
      ],
    },
    {
      title: "Sales & Revenue",
      items: [
        "90% of revenue from just 2–3 clients — dangerously concentrated",
        "No formal sales team, pipeline or CRM — deals tracked in notebooks",
        "Quotations sent without cost analysis or market benchmarking",
        "No structured process to convert enquiries to orders",
        "No follow-up system — repeat business missed",
        "Cannot enter B2B corporate supply chains — no documentation",
      ],
    },
    {
      title: "Human Resources",
      items: [
        "Key employees leaving suddenly with no knowledge transfer",
        "No Job Descriptions — everyone does everything",
        "Salary paid based on negotiation, not market data",
        "Family members in senior roles without accountability",
        "Labour law non-compliance — EPF, ESIC, POSH exposure",
        "Cannot attract professional managers — no formal HR policies",
      ],
    },
    {
      title: "Finance & Accounting",
      items: [
        "No Monthly MIS or P&L — profit known only at year-end",
        "Cash flow crises despite strong sales",
        "Personal & business expenses mixed; books in disarray",
        "Cannot get bank loans — financials not believable",
        "GST notices piling up, TDS defaults accumulating",
        "No budget or forecast — decisions made reactively",
      ],
    },
    {
      title: "Technology & Digital",
      items: [
        "All operations on WhatsApp, Excel and physical files",
        "No ERP, accounting software or CRM — no visibility",
        "Customers unable to place orders or track delivery online",
        "Cybersecurity threats — data lost to viruses",
        "Competitors gaining share through digital channels",
        "No data analytics to inform decisions",
      ],
    },
  ];
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="THE CHALLENGE LANDSCAPE"
          title="The real problems"
          italic="MSMEs face"
          intro="If you recognise three or more of these in your own business, KCG's consulting products are built precisely for you."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blocks.map((b) => (
            <div key={b.title} className="bg-cream-light border border-line p-7 hover:border-ink/40 transition-colors">
              <div className="text-[10px] tracking-[0.32em] text-accent uppercase">Challenge</div>
              <h3 className="font-serif text-2xl mt-3 text-ink">{b.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {b.items.map((it, i) => (
                  <li key={i} className="text-sm text-ink-muted leading-relaxed flex gap-2.5">
                    <span className="text-accent mt-1.5 shrink-0">▸</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 12 Product Suite ---------------- */

function ProductCard({ p, onOpen }: { p: Product; onOpen: (p: Product) => void }) {
  return (
    <button
      onClick={() => onOpen(p)}
      className="text-left bg-cream-light border border-line p-7 hover:border-ink/60 hover:-translate-y-0.5 transition-all group"
    >
      <div className="flex items-start justify-between">
        <div className="text-[10px] tracking-[0.32em] text-accent">{p.code}</div>
        <span className="text-ink-muted text-xs group-hover:text-ink transition-colors">View →</span>
      </div>
      <h3 className="font-serif text-2xl mt-4 text-ink">{p.name}</h3>
      <p className="text-sm text-ink-muted mt-2 leading-relaxed">{p.tagline}</p>
      <div className="mt-6 pt-5 border-t border-line flex items-center justify-between text-xs">
        <div>
          <div className="text-ink-muted">Engagement</div>
          <div className="font-medium text-ink">{p.category} Advisory</div>
        </div>
        <div className="text-right">
          <div className="text-ink-muted">Duration</div>
          <div className="font-medium text-ink">{p.duration}</div>
        </div>
      </div>
    </button>
  );
}

function Suite({ onOpen }: { onOpen: (p: Product) => void }) {
  return (
    <section id="suite" className="py-24 lg:py-32 px-6 lg:px-10 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="WHAT WE DO"
          title="12 Signature"
          italic="Consulting Products"
          intro="Six functional pillars of a professionally managed MSME — Governance, Finance, Compliance, Human Capital, Sales & Revenue, and Growth. Each product is independently deployable, with compounding value when engaged within the integrated ASCEND Programme."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.code} p={p} onOpen={onOpen} />
          ))}
          <div className="relative md:col-span-2 lg:col-span-3 damask-dark text-white p-9 sm:p-12 grid lg:grid-cols-12 gap-6 items-center overflow-hidden border border-white/10">
            <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:block opacity-20 pointer-events-none">
              <ShieldMark className="w-44 h-56 text-white" strokeWidth={1} />
            </div>
            <div className="relative lg:col-span-8">
              <div className="text-[10px] tracking-[0.32em] text-accent">P12 · FLAGSHIP</div>
              <h3 className="font-serif text-3xl sm:text-4xl mt-3 text-white">
                ASCEND Full Programme
              </h3>
              <p className="text-white/70 mt-3 max-w-2xl text-sm leading-relaxed">
                All 10 business products delivered as one integrated 12–24 month transformation,
                governed by KCG's ASCEND 6-stage methodology. Includes embedded fractional CXOs,
                quarterly board reviews, and full KCG Portal access.
              </p>
            </div>
            <div className="relative lg:col-span-4 lg:text-right">
              <div className="text-[10px] tracking-[0.32em] text-white/50">DURATION</div>
              <div className="font-serif text-4xl mt-2 text-white">12–24<span className="text-white/50 text-2xl"> months</span></div>
              <div className="text-white/60 text-sm mt-1">End-to-end transformation</div>
              <button
                onClick={openDiagnostic}
                className="inline-flex mt-5 px-6 py-3 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white transition-colors"
              >
                Discuss ASCEND →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Product Modal ---------------- */

function ProductModal({ p, onClose }: { p: Product | null; onClose: () => void }) {
  useEffect(() => {
    if (p) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [p]);

  if (!p) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-ink/70 flex items-start sm:items-center justify-center p-0 sm:p-6 overflow-y-auto" onClick={onClose}>
      <div
        className="bg-cream-light w-full max-w-4xl my-0 sm:my-10 max-h-[100vh] sm:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-cream-light border-b border-line px-6 sm:px-10 py-5 flex items-center justify-between z-10">
          <div>
            <div className="text-[10px] tracking-[0.32em] text-accent">{p.code} · {p.category.toUpperCase()}</div>
            <div className="font-serif text-xl text-ink mt-1">{p.name}</div>
          </div>
          <button onClick={onClose} className="text-ink-muted hover:text-ink text-2xl leading-none">×</button>
        </div>
        <div className="px-6 sm:px-10 py-8">
          <h3 className="font-serif text-3xl sm:text-4xl text-ink leading-tight">{p.tagline}</h3>
          <p className="text-ink-muted mt-5 leading-relaxed">{p.why}</p>

          <div className="mt-10">
            <Eyebrow>Scope & Deliverables</Eyebrow>
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {p.deliverables.map((d, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                  <span className="text-accent shrink-0 mt-0.5">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <Eyebrow>Engagement Tiers</Eyebrow>
            <div className="mt-5 border border-line">
              {p.pricing.map((pr, i) => (
                <div key={i} className="grid sm:grid-cols-12 gap-3 px-5 py-4 border-b border-line last:border-b-0 bg-white/50">
                  <div className="sm:col-span-9 text-sm font-medium text-ink">{pr.tier}</div>
                  <div className="sm:col-span-3 text-sm text-ink-muted sm:text-right">{pr.duration}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-ink-muted mt-4 italic">
              Each tier is calibrated to the client's stage, scale and complexity. Final scope and commercials are confirmed following the complimentary KCG Diagnostic Session.
            </p>
          </div>

          <div className="mt-10 pt-6 border-t border-line flex flex-wrap gap-3 justify-between items-center">
            <div className="text-sm text-ink-muted">Want a custom proposal for {p.name}?</div>
            <button
              onClick={() => {
                onClose();
                openDiagnostic();
              }}
              className="px-6 py-3 bg-ink text-cream text-sm hover:bg-ink-soft"
            >
              Schedule Diagnostic →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- MindSHIFT Academy ---------------- */

function Academy() {
  const schools = useMemo(() => {
    const s: Record<string, typeof trainingModules> = {};
    trainingModules.forEach((m) => {
      if (!s[m.school]) s[m.school] = [];
      s[m.school].push(m);
    });
    return s;
  }, []);

  const [active, setActive] = useState(Object.keys(schools)[0]);

  return (
    <section id="academy" className="py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="MINDSHIFT ACADEMY"
          title="4 Schools."
          italic="22 Modules."
          intro="The greatest barrier to MSME growth is not capital, regulation or competition — it is the mindset of the owner. MindSHIFT rewires how promoters, managers and teams think about business, leadership, finance and sales."
        />

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {Object.keys(schools).map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`px-5 py-2.5 text-xs tracking-[0.16em] uppercase border transition-colors ${
                active === s ? "bg-ink text-cream border-ink" : "border-line text-ink-soft hover:border-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {schools[active].map((m) => (
            <div key={m.code} className="bg-cream-light border border-line p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-[0.32em] text-accent">{m.code}</div>
                  <h3 className="font-serif text-xl mt-2 text-ink">{m.name}</h3>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] tracking-[0.24em] text-ink-muted">DURATION</div>
                  <div className="text-sm font-medium text-ink">{m.duration}</div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-ink-muted">
                <span>{m.audience}</span>
              </div>
              <ul className="mt-4 space-y-1.5">
                {m.topics.map((t, i) => (
                  <li key={i} className="text-xs text-ink-soft flex gap-2">
                    <span className="text-accent">✦</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 damask-deep text-white p-8 sm:p-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 border border-white/10">
          {[
            { t: "Any 3 Modules", d: "Curated learning bundle" },
            { t: "Any 6 Modules", d: "Functional capability path" },
            { t: "Full Academy (18)", d: "Enterprise-wide programme" },
            { t: "Annual Partnership", d: "Embedded learning calendar" },
          ].map((x) => (
            <div key={x.t} className="border-l border-accent/40 pl-5">
              <div className="text-[10px] tracking-[0.32em] text-accent">BUNDLE</div>
              <div className="font-serif text-xl mt-2 text-white">{x.t}</div>
              <div className="text-white/70 text-sm mt-1">{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Engineering Practice ---------------- */

function Engineering({ onOpen }: { onOpen: (p: Product) => void }) {
  return (
    <section id="engineering" className="py-24 lg:py-32 px-6 lg:px-10 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="ENGINEERING ADVISORY"
          title="3 Specialised"
          italic="Engineering Practices"
          intro="Technical advisory for industrial, manufacturing, infrastructure and sustainability MSMEs — bringing together specialists in process engineering, civil & infrastructure design, environmental compliance and industrial operations."
        />
        <div className="grid lg:grid-cols-3 gap-6">
          {engineeringProducts.map((p) => (
            <div key={p.code} className="bg-white border border-line p-8 flex flex-col">
              <div className="text-[10px] tracking-[0.32em] text-accent">{p.code}</div>
              <h3 className="font-serif text-3xl mt-3 text-ink">{p.name}</h3>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">{p.tagline}</p>
              <p className="text-sm text-ink-soft mt-5 leading-relaxed">{p.why}</p>
              <div className="mt-7 pt-6 border-t border-line">
                <div className="grid grid-cols-2 gap-4 text-xs mb-5">
                  <div>
                    <div className="text-ink-muted">Practice</div>
                    <div className="font-medium text-ink mt-1">Engineering Advisory</div>
                  </div>
                  <div>
                    <div className="text-ink-muted">Duration</div>
                    <div className="font-medium text-ink mt-1">{p.duration}</div>
                  </div>
                </div>
                <button
                  onClick={() => onOpen(p)}
                  className="text-sm text-ink underline underline-offset-4 hover:text-accent"
                >
                  View full scope →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Implementation Roadmap ---------------- */

/* ---------------- Kingsford Executive (Group Company) ---------------- */

function KingsfordExecutive() {
  const stages = [
    { letter: "P", name: "Position Blueprint", activity: "Deep-dive role brief, competency mapping, compensation benchmarking, ideal candidate profile", deliverable: "Role Specification + Comp Benchmark", days: "Days 1–5" },
    { letter: "I", name: "Intelligence Mapping", activity: "Market universe mapping, target company list, competitor analysis, talent landscape report", deliverable: "Target Universe Map", days: "Days 5–12" },
    { letter: "N", name: "Network Activation", activity: "Confidential outreach to 60–120 targeted senior candidates via KE's proprietary network", deliverable: "Search Progress Report", days: "Days 8–20" },
    { letter: "N", name: "Narrow & Qualify", activity: "KE competency interviews, screening, motivation assessment, availability confirmation", deliverable: "Long List (10–15 profiles)", days: "Days 15–30" },
    { letter: "A", name: "Assess & Validate", activity: "Structured leadership interviews, psychometric profiling, accomplishment deep-dives", deliverable: "Short List (4–6 profiles + assessments)", days: "Days 28–45" },
    { letter: "C", name: "Calibrate & Present", activity: "Comparative candidate report, KE recommendation, reference pre-checks", deliverable: "Candidate Dossiers + Recommendation", days: "Days 40–55" },
    { letter: "L", name: "Land & Integrate", activity: "Client interview coordination, offer negotiation advisory, onboarding transition support", deliverable: "Offer Advisory + 90-Day Integration Plan", days: "Days 50–75" },
    { letter: "E", name: "Evaluate & Guarantee", activity: "Post-placement check-ins at 30 / 60 / 90 days, replacement guarantee activation if required", deliverable: "90 / 180-Day Placement Report", days: "Ongoing" },
  ];

  const tiers = [
    {
      name: "KE Essential",
      tag: "VP · SVP · Director · GM",
      points: [
        "PINNACLE Stages 1–6",
        "Search universe of 50–80 targeted candidates",
        "Long list of 8–12 · short list of 3–4",
        "One psychometric tool (OPQ or equivalent)",
        "2 references per finalist",
        "Offer negotiation advisory",
        "30 & 90-day post-placement check-ins",
        "90-day replacement guarantee",
        "1 Consultant + Researcher · 45–60 days",
      ],
    },
    {
      name: "KE Premium",
      tag: "CEO · CFO · COO · CHRO · CTO · CIO",
      featured: true,
      points: [
        "Full PINNACLE methodology — all 7 stages",
        "Search universe of 80–120 targeted candidates",
        "Long list of 10–15 · short list of 4–6",
        "Two psychometric tools (OPQ + 360° optional)",
        "3 structured references per finalist",
        "Active offer negotiation support",
        "30 / 60 / 90 / 180-day check-ins",
        "180-day replacement guarantee",
        "Partner + Consultant + Researcher · 50–75 days",
      ],
    },
    {
      name: "KE Platinum",
      tag: "Board Director · Founder Hire · Group CXO",
      points: [
        "Extended PINNACLE methodology",
        "Search universe of 120–200+ candidates",
        "Long list of 12–18 · short list of 5–8",
        "Full psychometric suite incl. derailment risk",
        "4 structured + 2 discreet references",
        "End-to-end negotiation management",
        "Monthly check-ins for 12 months",
        "12-month replacement guarantee",
        "Senior Partner + Partner + 2 Researchers · 60–90 days",
      ],
    },
  ];

  const failures = [
    "The best senior leaders are not on job boards — they are passive candidates who must be approached with intelligence and personalization",
    "Standard HR teams lack the network depth, seniority credibility, and market intelligence to source C-suite talent effectively",
    "Internal hiring managers cannot objectively assess candidates who may be their future superiors",
    "Reference checks for senior hires require access to peer networks, not just HR contacts",
    "Compensation benchmarking at CXO level requires current, real-time market data that is not publicly available",
    "Cultural and leadership style fit at the C-suite level requires structured, expert behavioural assessment",
    "Confidentiality is paramount — internal handling risks market signals and candidate attrition",
  ];

  const practiceAtGlance = [
    ["Roles Exclusively Handled", "CXO · Board · VP · SVP · Director · GM — Leadership-only mandates"],
    ["Industries Served", "Financial Services · Technology · Manufacturing · Healthcare · Consumer · Real Estate · Infrastructure"],
    ["Engagement Type", "Retained Executive Search (primary) · Contingency for select roles"],
    ["Average Search Completion", "45–75 days from mandate activation"],
    ["Replacement Guarantee", "90 days (Standard) · 180 days (Premium) · 12 months (Platinum)"],
    ["Assessment Tools", "Competency Interviews · Psychometric Profiling · 360° Reference Checks"],
    ["Geographic Reach", "Pan-India · GCC · UK · SE Asia · North America Diaspora"],
  ];

  const additionalServices = [
    "Leadership Assessment Only (no search)",
    "Executive Compensation Benchmarking Report",
    "360° Leadership Reference Report (standalone)",
    "Talent Mapping / Market Intelligence Report",
    "Board Effectiveness Review",
    "Executive Onboarding Coaching (3-month)",
    "Outplacement Advisory (exited senior leader)",
  ];

  const commercialPillars = [
    {
      title: "Engagement Models",
      body: "Retained Executive Search is our primary structure for CXO and Board mandates — fees structured in three tranches tied to mandate activation, shortlist delivery, and offer/joining. Contingency engagements are accepted at KE's discretion for select roles.",
    },
    {
      title: "Strategic Partner Benefits",
      body: "Preferred Talent Partner agreements (3+ mandates/year), Exclusive Search arrangements, multi-role campaigns, and long-term 2-year partnerships unlock dedicated KE Partner assignment and priority response SLAs.",
    },
    {
      title: "Replacement Guarantees",
      body: "Every placement carries a written replacement guarantee — 90 days (Essential), 180 days (Premium), or 12 months (Platinum) — activated on voluntary resignation or termination for cause within the protection window.",
    },
    {
      title: "Confidentiality & Off-Limits",
      body: "Mandates are executed under strict confidentiality. KE-introduced candidates are protected by a 24-month non-solicitation covenant; KE reciprocally observes a 12-month off-limits commitment on the client's organisation post-engagement.",
    },
  ];

  const legalFramework = [
    { h: "Governing Law", b: "Laws of India · Mumbai jurisdiction · MCIA arbitration seat" },
    { h: "DPDP 2023 Compliance", b: "Candidate data processed as Data Fiduciary under India's DPDP Act with documented consent and secure storage" },
    { h: "GST & TDS", b: "GST at 18% (SAC 9985) under forward charge · TDS u/s 194J at 10% by eligible clients" },
    { h: "Intellectual Property", b: "PINNACLE Framework, competency models and assessment instruments remain KE proprietary; deliverables licensed to client for internal use" },
    { h: "Limitation of Liability", b: "Aggregate liability capped at fees actually paid in the 6 months preceding the claim event" },
    { h: "Professional Indemnity", b: "KE carries valid PI insurance · coverage confirmation available on request" },
  ];

  return (
    <section id="executive" className="bg-cream-light">
      {/* Brand intro band — dark damask */}
      <div className="relative damask-dark text-white px-6 lg:px-10 py-24 lg:py-32 overflow-hidden">
        <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
          <ShieldWatermark className="w-[520px] h-[620px]" />
        </div>
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="text-[10px] tracking-[0.32em] text-accent uppercase mb-4">
              Group Company · Leadership Search Practice
            </div>
            <div className="mb-6">
              <KingsfordExecutiveLockup variant="dark" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Executive Search &<br />
              <span className="italic-serif">Senior Leadership</span> Hiring
              <span className="text-accent">.</span>
            </h2>
            <p className="text-white/75 mt-6 max-w-2xl leading-relaxed text-base lg:text-lg">
              Kingsford Executive is a premier executive search firm built to serve organisations
              that demand precision, discretion, and depth in their most consequential talent
              decisions. We operate exclusively at the leadership level — placing Chief Officers,
              Board Directors, Vice Presidents, and Senior Management across industries and
              geographies.
            </p>
            <p className="text-white/60 mt-4 max-w-2xl leading-relaxed text-sm">
              We do not function as a transactional staffing agency. We function as a strategic
              talent partner — bringing the rigour of research, the reach of a global network,
              and the sensitivity required when engaging senior executives who are often not
              actively in the job market.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={openDiagnostic}
                className="inline-flex px-7 py-3.5 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white transition-colors"
              >
                Initiate a Search Mandate →
              </button>
              <a
                href="#executive-pinnacle"
                className="inline-flex px-7 py-3.5 border border-white/30 text-cream text-sm hover:bg-white/10 transition-colors"
              >
                Explore the PINNACLE Methodology
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Practice at a glance */}
      <div className="px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Our Practice at a Glance</Eyebrow>
            <h3 className="font-serif text-3xl sm:text-4xl mt-3 text-ink">
              Built for the leadership <span className="italic-serif">tier alone</span>
              <span className="text-accent">.</span>
            </h3>
          </div>
          <div className="border-t border-line">
            {practiceAtGlance.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-12 gap-4 py-5 border-b border-line">
                <div className="sm:col-span-4 text-sm font-medium text-ink tracking-wide">{k}</div>
                <div className="sm:col-span-8 text-sm text-ink-muted leading-relaxed">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Senior Hiring Fails */}
      <div className="px-6 lg:px-10 py-20 lg:py-24 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <Eyebrow>The Leadership Hiring Imperative</Eyebrow>
              <h3 className="font-serif text-3xl sm:text-4xl mt-3 text-ink leading-tight">
                Why senior hiring fails without a <span className="italic-serif">specialist partner</span>
                <span className="text-accent">.</span>
              </h3>
              <p className="text-ink-muted mt-5 text-sm leading-relaxed">
                Leadership hiring at the CXO and VP level is categorically different from
                mid-management recruitment. The stakes are existential. A misaligned CEO can
                destroy years of value creation. The right CFO can unlock capital markets.
                An exceptional CHRO can transform culture in under 18 months — yet the process
                is routinely underestimated.
              </p>
              <p className="text-ink-muted mt-4 text-sm leading-relaxed">
                Kingsford Executive eliminates every one of these failure modes through our
                proprietary <span className="text-ink font-medium">PINNACLE Search Methodology</span> —
                a structured, seven-stage executive search process designed specifically for
                leadership mandates.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {failures.map((f, i) => (
                  <li key={i} className="flex gap-4 border-b border-line pb-4">
                    <div className="text-accent font-serif text-lg leading-none mt-1">●</div>
                    <div className="text-sm text-ink-muted leading-relaxed">{f}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* PINNACLE Methodology */}
      <div id="executive-pinnacle" className="px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="The PINNACLE Search Methodology"
            title="Seven research-led"
            italic="stages to placement"
            intro="Every Kingsford Executive mandate is executed through our PINNACLE Framework — ensuring comprehensive market coverage, structured candidate assessment, and a seamless candidate experience that reflects the calibre of our clients' organisations."
          />
          <div className="grid lg:grid-cols-2 gap-5">
            {stages.map((s, i) => (
              <div
                key={i}
                className="bg-white border border-line p-7 hover:border-ink/30 transition-colors flex gap-5"
              >
                <div className="shrink-0">
                  <div className="w-14 h-16 relative flex items-center justify-center">
                    <ShieldMark className="absolute inset-0 w-full h-full text-ink/80" strokeWidth={1.4} />
                    <span className="relative font-serif text-xl text-ink">{s.letter}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <div className="font-serif text-lg text-ink">{s.name}</div>
                    <div className="text-[10px] tracking-[0.24em] text-accent uppercase whitespace-nowrap">
                      {s.days}
                    </div>
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">{s.activity}</p>
                  <div className="mt-3 pt-3 border-t border-line text-xs">
                    <span className="text-ink-muted/70">Deliverable · </span>
                    <span className="text-ink">{s.deliverable}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Tiers */}
      <div className="px-6 lg:px-10 py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Service Tiers & Scope of Engagement"
            title="Three calibrated"
            italic="leadership tiers"
            intro="All tiers are delivered through the PINNACLE methodology. The distinction lies in scope, guarantee period, dedicated team weight, and value-added services included."
          />
          <div className="grid lg:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`relative p-8 border ${
                  t.featured
                    ? "damask-deep text-white border-white/10"
                    : "bg-white border-line"
                }`}
              >
                {t.featured && (
                  <div className="absolute -top-3 left-8 bg-accent text-charcoal-deep text-[10px] tracking-[0.28em] px-3 py-1 uppercase">
                    Most Engaged
                  </div>
                )}
                <div className={`text-[11px] tracking-[0.28em] uppercase ${t.featured ? "text-accent" : "text-ink-muted"}`}>
                  {t.tag}
                </div>
                <div className={`font-serif text-3xl mt-3 ${t.featured ? "text-white" : "text-ink"}`}>
                  {t.name}
                </div>
                <div className={`h-px w-10 mt-4 mb-6 ${t.featured ? "bg-accent" : "bg-ink"}`} />
                <ul className="space-y-3">
                  {t.points.map((p, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed">
                      <span className={t.featured ? "text-accent" : "text-ink/40"}>✓</span>
                      <span className={t.featured ? "text-white/80" : "text-ink-muted"}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-ink-muted mt-8 max-w-3xl mx-auto leading-relaxed">
            Engagement structure, retainer schedule, and protection terms are detailed in the
            Executive Search Services Agreement (ESSA) provided at mandate initiation.
          </p>
        </div>
      </div>

      {/* Commercial Framework — pillars (no fees) */}
      <div className="px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Commercial Framework"
            title="Structured, transparent,"
            italic="partnership-led"
            intro="KE engagements are governed by a formal Executive Search Services Agreement — combining commercial discipline with the flexibility senior search work demands."
          />
          <div className="grid sm:grid-cols-2 gap-5">
            {commercialPillars.map((c) => (
              <div key={c.title} className="bg-white border border-line p-7">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-9 relative flex items-center justify-center shrink-0">
                    <ShieldMark className="absolute inset-0 w-full h-full text-accent" strokeWidth={1.6} />
                  </div>
                  <div className="font-serif text-xl text-ink mt-1">{c.title}</div>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Services */}
      <div className="px-6 lg:px-10 py-20 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>Beyond Search</Eyebrow>
            <h3 className="font-serif text-3xl sm:text-4xl mt-3 text-ink leading-tight">
              Specialist <span className="italic-serif">advisory</span> services
              <span className="text-accent">.</span>
            </h3>
            <p className="text-ink-muted mt-5 text-sm leading-relaxed">
              Beyond retained search, KE provides standalone leadership advisory services —
              available individually or bundled with active search mandates.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-3">
              {additionalServices.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white border border-line px-5 py-4 text-sm text-ink"
                >
                  <span className="text-accent">◆</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Compliance Framework */}
      <div className="px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Legal & Compliance Framework"
            title="Built on trust,"
            italic="bound by agreement"
            intro="Every KE engagement is executed under a formal ESSA aligned with Indian commercial law, the DPDP Act 2023, and applicable tax provisions."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {legalFramework.map((l) => (
              <div key={l.h} className="border-l-2 border-accent pl-5 py-2">
                <div className="text-sm font-medium text-ink">{l.h}</div>
                <div className="text-xs text-ink-muted mt-1.5 leading-relaxed">{l.b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Closing manifesto */}
      <div className="relative damask-deep text-white px-6 lg:px-10 py-20 lg:py-28 overflow-hidden">
        <div className="absolute left-[-80px] top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
          <ShieldWatermark className="w-[420px] h-[520px]" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-[10px] tracking-[0.32em] text-accent uppercase mb-5">
            Our Commitment
          </div>
          <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-[1.25] text-white">
            "A great leader does not just <span className="italic-serif">fill a role</span> —
            they redefine what is possible for an organisation. Our commitment is not simply
            to source candidates. It is to find the one leader who changes the
            <span className="italic-serif"> trajectory</span> of your business."
          </p>
          <div className="mt-8 inline-flex items-center gap-3 text-xs tracking-[0.28em] text-white/60 uppercase">
            <div className="h-px w-10 bg-accent" />
            Kingsford Executive · Precision Hiring for Leadership Roles
            <div className="h-px w-10 bg-accent" />
          </div>
          <div className="mt-10">
            <button
              onClick={openDiagnostic}
              className="inline-flex px-7 py-3.5 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white transition-colors"
            >
              Brief Us on Your Mandate →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  const phases = [
    {
      n: "01",
      weeks: "Weeks 1–4",
      title: "Discovery & Onboarding",
      desc: "Complimentary 90-min Diagnostic, Transformation Readiness Report, scope finalisation, ASA execution and KCG Portal activation.",
    },
    {
      n: "02",
      weeks: "Weeks 5–12",
      title: "Assessment & Architecture",
      desc: "Full business diagnostic across 8 ASCEND dimensions — legal, finance, operations, HR, sales, technology, brand, governance.",
    },
    {
      n: "03",
      weeks: "Weeks 12–24",
      title: "Design & Build",
      desc: "Parallel workstreams build the management infrastructure — corporate constitution, financial architecture, compliance system, sales engine, ops manual, digital stack.",
    },
    {
      n: "04",
      weeks: "Weeks 24–36",
      title: "Embed & Calibrate",
      desc: "Training delivery, process refinement, management cadence, KPI dashboards, internal audit, fractional CXO transition to client capability.",
    },
    {
      n: "05",
      weeks: "Months 9–24",
      title: "Growth & Scale",
      desc: "Bank credit enhancement, PE/VC outreach, market expansion, government schemes, strategic alliances, SME exchange listing readiness.",
    },
  ];
  return (
    <section id="roadmap" className="py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="IMPLEMENTATION ROADMAP"
          title="The KCG"
          italic="ASCEND Journey"
          intro="Every engagement is a time-bound, milestone-driven programme with clearly defined inputs, activities, outputs and review mechanisms."
        />
        <div className="grid lg:grid-cols-5 gap-px bg-line">
          {phases.map((p) => (
            <div key={p.n} className="bg-cream-light p-7">
              <div className="font-serif text-5xl text-accent">{p.n}</div>
              <div className="text-[10px] tracking-[0.28em] text-ink-muted mt-3 uppercase">{p.weeks}</div>
              <h3 className="font-serif text-xl mt-2 text-ink">{p.title}</h3>
              <p className="text-sm text-ink-muted mt-3 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          <div>
            <Eyebrow>Engagement Team Structure</Eyebrow>
            <div className="mt-6 border-t border-line">
              {[
                ["Engagement Principal", "20+ yrs · IIM/IIT, ex-Big4, ex-CXO"],
                ["Senior Advisor (Lead)", "15+ yrs · CA/MBA/CS, domain expert"],
                ["Domain Specialist", "10+ yrs · Finance / HR / Ops / Tech / Legal"],
                ["Associate Advisor", "5–8 yrs · CA / MBA / Engineering"],
                ["Fractional CXO", "C-level executive, 20+ yrs embedded"],
                ["Engineering Consultant", "B.E./M.Tech + domain certification"],
              ].map(([r, q]) => (
                <div key={r} className="grid grid-cols-12 gap-3 py-4 border-b border-line">
                  <div className="col-span-5 text-sm font-medium text-ink">{r}</div>
                  <div className="col-span-7 text-sm text-ink-muted">{q}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Communication & Touchpoints</Eyebrow>
            <div className="mt-6 border-t border-line">
              {[
                ["Diagnostic Session", "Once · Promoter + KCG Principal"],
                ["Weekly Work Session", "Weekly · Client team + Lead Advisor"],
                ["Monthly Progress Review", "Monthly · Promoter + specialists"],
                ["Quarterly Business Review", "Quarterly · Board-room format"],
                ["Ad-hoc Advisory", "As needed · 4-hour SLA"],
                ["Annual Programme Review", "Annual · Full-day offsite"],
              ].map(([r, q]) => (
                <div key={r} className="grid grid-cols-12 gap-3 py-4 border-b border-line">
                  <div className="col-span-5 text-sm font-medium text-ink">{r}</div>
                  <div className="col-span-7 text-sm text-ink-muted">{q}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Engagement Models ---------------- */

function Engagement() {
  return (
    <section id="engagement" className="py-24 lg:py-32 px-6 lg:px-10 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="ENGAGEMENT MODELS"
          title="How we"
          italic="work with you"
          intro="Every KCG engagement is tailored to client stage, scale and complexity. Choose a single product, a curated bundle, or our full ASCEND transformation — delivered through one of four flexible commercial models."
        />

        <div className="mb-16">
          <h3 className="font-serif text-2xl text-ink mb-5">ASCEND Bundled Programmes</h3>
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="bg-ink text-cream">
                <tr className="text-left">
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">PROGRAMME</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">PRODUCTS INCLUDED</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">CLIENT PROFILE</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">BUNDLE BENEFIT</th>
                </tr>
              </thead>
              <tbody>
                {ascendPackages.map((p) => (
                  <tr key={p.name} className="border-t border-line">
                    <td className="px-5 py-4 font-medium text-ink">{p.name}</td>
                    <td className="px-5 py-4 text-ink-muted">{p.products}</td>
                    <td className="px-5 py-4 text-ink-muted">{p.profile}</td>
                    <td className="px-5 py-4 text-accent font-medium">{p.saving}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-serif text-2xl text-ink mb-5">Fractional CXO Services</h3>
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="bg-ink text-cream">
                <tr className="text-left">
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">ROLE</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">SCOPE</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">DAYS / MONTH</th>
                  <th className="px-5 py-4 font-medium text-xs tracking-[0.16em]">MIN ENGAGEMENT</th>
                </tr>
              </thead>
              <tbody>
                {fractionalCXO.map((c) => (
                  <tr key={c.role} className="border-t border-line">
                    <td className="px-5 py-4 font-medium text-ink">{c.role}</td>
                    <td className="px-5 py-4 text-ink-muted">{c.scope}</td>
                    <td className="px-5 py-4 text-ink-muted">{c.days}</td>
                    <td className="px-5 py-4 text-ink-muted">{c.min}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="font-serif text-2xl text-ink mb-5">Four Commercial Models</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Project", d: "Fixed scope, milestone-linked engagements with defined deliverables and timelines." },
              { t: "Retainer", d: "Ongoing monthly advisory across compliance, finance, HR or operations." },
              { t: "Fractional CXO", d: "Embedded C-level leadership — 4 to 12 days per month, minimum 6 months." },
              { t: "Outcome-Linked", d: "Success-fee model for capital raise, M&A and turnaround mandates." },
            ].map((m) => (
              <div key={m.t} className="bg-white border border-line p-6">
                <div className="text-[10px] tracking-[0.28em] text-accent">MODEL</div>
                <div className="font-serif text-xl mt-3 text-ink">{m.t}</div>
                <p className="text-xs text-ink-muted mt-3 leading-relaxed">{m.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-2xl text-ink mb-5">Geographic Coverage</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { tier: "Tier 1 Metro", cities: "Mumbai · Delhi-NCR · Bengaluru · Chennai · Hyderabad · Pune", adj: "Onsite + virtual" },
              { tier: "Tier 2 Cities", cities: "Ahmedabad · Surat · Nagpur · Indore · Jaipur · Coimbatore · Ludhiana · Kochi", adj: "Calibrated for region" },
              { tier: "Tier 3 / Clusters", cities: "Tirupur · Rajkot · Moradabad · Agra · Kanpur · Bhilai · Nashik", adj: "MSME cluster outreach" },
              { tier: "Virtual-only", cities: "Any city · 100% virtual delivery", adj: "Remote advisory" },
            ].map((g) => (
              <div key={g.tier} className="bg-white border border-line p-6">
                <div className="text-[10px] tracking-[0.28em] text-accent">{g.tier.toUpperCase()}</div>
                <div className="font-serif text-lg mt-3 text-ink">{g.adj}</div>
                <p className="text-xs text-ink-muted mt-3 leading-relaxed">{g.cities}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Latest Insight ---------------- */

function Insight() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <Eyebrow>LATEST INSIGHT</Eyebrow>
        <div className="grid lg:grid-cols-12 gap-10 mt-6 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl sm:text-5xl text-ink leading-tight">
              The New Operating Model:
              <br />
              <span className="italic-serif">Resilience in an Age of Disruption</span>
            </h2>
            <p className="text-ink-muted mt-6 leading-relaxed max-w-xl">
              How Indian MSMEs are redesigning their operating models to withstand systemic
              shocks — supply chain disruption, regulatory shifts, ESG mandates and capital
              tightening — while maintaining competitive agility.
            </p>
            <button
              onClick={openDiagnostic}
              className="inline-flex mt-7 text-sm text-ink underline underline-offset-4 hover:text-accent"
            >
              Read the report →
            </button>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[5/4] border border-line bg-cream-light flex items-center justify-center">
              <svg viewBox="0 0 200 160" className="w-32 h-32 text-ink/80">
                <circle cx="100" cy="80" r="60" fill="none" stroke="currentColor" strokeWidth="0.6" />
                <circle cx="100" cy="80" r="44" fill="none" stroke="currentColor" strokeWidth="0.6" />
                <circle cx="100" cy="80" r="28" fill="none" stroke="currentColor" strokeWidth="0.6" />
                <path d="M100 20 L100 140 M40 80 L160 80" stroke="currentColor" strokeWidth="0.4" />
                <text x="100" y="86" textAnchor="middle" fontFamily="Cormorant Garamond" fontSize="22" fill="currentColor">ASCEND</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Leadership ---------------- */

function Leadership() {
  const team = [
    { name: "Kumar Gaurav", role: "Founding Partner & Head, India Practice", email: "kumar.gaurav@kingsfordcg.com" },
    { name: "Pankaj Sharma", role: "Founding Partner & Head, India Practice", email: "pankaj.sharma@kingsfordcg.com" },
    { name: "Preeti Soni", role: "Principal · India Operations", email: "preeti.soni@kingsfordcg.com" },
    { name: "Namrata Sharma", role: "Principal · Engagement", email: "namrata.sharma@kingsfordcg.com" },
  ];
  return (
    <section id="leadership" className="py-24 lg:py-32 px-6 lg:px-10 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="OUR LEADERSHIP"
          title="The people"
          italic="behind KCG India"
          intro="At KCG, senior advisors are primary delivery personnel — not pitch ornaments. Our model is deliberately different from large firms that pitch partners and deliver with junior analysts."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => (
            <div
              key={m.name}
              className="relative damask-deep text-white p-7 border border-white/10 overflow-hidden group"
            >
              {/* Shield watermark inside card — like business card */}
              <div className="absolute -right-6 -bottom-6 opacity-20 group-hover:opacity-30 transition-opacity">
                <ShieldMark className="w-32 h-40 text-white" strokeWidth={1} />
              </div>

              {/* Initials inside a small shield */}
              <div className="relative w-14 h-16 mb-6 flex items-center justify-center">
                <ShieldMark className="absolute inset-0 w-full h-full text-white/80" strokeWidth={1.4} />
                <span className="relative font-serif text-lg text-white">
                  {m.name.split(" ").map((p) => p[0]).join("")}
                </span>
              </div>

              <div className="relative font-serif text-xl text-white">{m.name}</div>
              <div className="relative text-xs text-white/65 mt-1.5 leading-relaxed">{m.role}</div>
              <div className="relative h-px w-8 bg-accent mt-4 mb-3" />
              <a
                href={`mailto:${m.email}`}
                className="relative text-xs text-accent hover:text-white transition-colors break-all"
              >
                {m.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA / Contact ---------------- */

function Contact() {
  return (
    <section id="contact" className="relative py-20 lg:py-28 px-6 lg:px-10 damask-dark text-white overflow-hidden">
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
        <ShieldWatermark className="w-[500px] h-[600px]" />
      </div>
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <Eyebrow>
            <span className="text-accent">START THE JOURNEY</span>
          </Eyebrow>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-4 leading-[1.05]">
            Ready to drive <span className="italic-serif">impact</span>
            <span className="text-accent">?</span>
          </h2>
          <p className="text-white/70 mt-5 max-w-xl leading-relaxed">
            Book your complimentary 90-minute KCG Diagnostic Session. Zero obligation —
            just a clear, candid view of your business's current position and the
            highest-impact transformation opportunities.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={openDiagnostic}
              className="inline-flex px-7 py-3.5 bg-accent text-charcoal-deep text-sm font-medium hover:bg-white"
            >
              Schedule a Consultation
            </button>
            <a href="tel:+919303334648" className="inline-flex px-7 py-3.5 border border-white/30 text-cream text-sm hover:bg-white/10">
              +91 9303334648
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 lg:pl-10 lg:border-l border-white/15">
          <div className="space-y-6">
            <div>
              <div className="text-[10px] tracking-[0.32em] text-white/50">MOBILE</div>
              <div className="font-serif text-2xl mt-2">+91 9303334648</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.32em] text-white/50">EMAIL</div>
              <div className="font-serif text-2xl mt-2">info@kingsfordcg.com</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.32em] text-white/50">WEBSITE</div>
              <div className="font-serif text-lg mt-2">www.kingsfordcg.com</div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.32em] text-white/50">OFFICES</div>
              <div className="text-sm text-white/80 mt-2 leading-relaxed">
                Mumbai · Delhi · Bengaluru · Ahmedabad<br />
                Serving 40+ MSME clusters across India
              </div>
            </div>
            <div>
              <div className="text-[10px] tracking-[0.32em] text-white/50">FOLLOW</div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/25 text-white/85 hover:text-accent hover:border-accent transition-colors"
                  aria-label="Kingsford Consulting Group on LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span className="text-xs tracking-wider">LinkedIn</span>
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-white/25 text-white/85 hover:text-accent hover:border-accent transition-colors"
                  aria-label="Kingsford Consulting Group on X (Twitter)"
                >
                  <XIcon className="w-4 h-4" />
                  <span className="text-xs tracking-wider">X (Twitter)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="damask-deep text-white/70 px-6 lg:px-10 py-14 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <KingsfordLockup variant="light" size="md" showTagline />
          <p className="text-xs mt-6 leading-relaxed max-w-sm text-white/55">
            India's purpose-built transformation suite for the country's 63 million MSMEs.
            Strategy · Operations · Transformation, delivered by senior advisors.
          </p>

          <div className="mt-8 space-y-1.5 text-xs text-white/65">
            <div><span className="text-white/40">Email · </span>info@kingsfordcg.com</div>
            <div><span className="text-white/40">Mobile · </span>+91 9303334648</div>
            <div><span className="text-white/40">Web · </span>www.kingsfordcg.com</div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-[10px] tracking-[0.28em] text-white/40">FOLLOW</span>
            <SocialRow variant="dark" size="sm" />
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
          <div>
            <div className="text-[10px] tracking-[0.28em] text-accent mb-4">SUITE</div>
            <ul className="space-y-2.5 text-white/65">
              <li><a href="#suite" className="hover:text-white">12 Products</a></li>
              <li><a href="#academy" className="hover:text-white">MindSHIFT Academy</a></li>
              <li><a href="#engineering" className="hover:text-white">Engineering Practice</a></li>
              <li><a href="#engagement" className="hover:text-white">Engagement Models</a></li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.28em] text-accent mb-4">COMPANY</div>
            <ul className="space-y-2.5 text-white/65">
              <li><a href="#leadership" className="hover:text-white">Leadership</a></li>
              <li><a href="#executive" className="hover:text-white">Kingsford Executive</a></li>
              <li><a href="#roadmap" className="hover:text-white">Methodology</a></li>
              <li>
                <button onClick={openDiagnostic} className="hover:text-white text-left">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={openDiagnostic} className="hover:text-white text-left">
                  Careers
                </button>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.28em] text-accent mb-4">LEGAL</div>
            <ul className="space-y-2.5 text-white/65">
              <li>Strictly Confidential</li>
              <li>Privacy · DPDP 2023</li>
              <li>Terms of Engagement</li>
              <li>© 2026 KCG</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Group Company strip — matches the back of the business card */}
      <div className="max-w-7xl mx-auto mt-14 pt-8 border-t border-white/10">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="text-[10px] tracking-[0.28em] text-white/40 mb-3">GROUP COMPANY</div>
            <KingsfordExecutiveLockup variant="dark" />
          </div>
          <div className="lg:col-span-7 text-xs text-white/55 leading-relaxed lg:text-right">
            Kingsford Executive — our specialist leadership-search practice, placing
            CFOs, COOs, CHROs and Independent Directors into India's growth-stage
            and mid-market enterprises.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.24em] text-white/40 uppercase">
        <div>© 2026 Kingsford Consulting Group · India Advisory Practice</div>
        <div className="flex items-center gap-5">
          <span>Mumbai · Delhi · Bengaluru · Ahmedabad</span>
          <SocialRow variant="dark" size="sm" />
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Diagnostic Form Modal ---------------- */

type FormState = {
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  city: string;
  revenue: string;
  industry: string;
  interests: string[];
  message: string;
};

const EMPTY_FORM: FormState = {
  name: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  city: "",
  revenue: "",
  industry: "",
  interests: [],
  message: "",
};

const INTEREST_OPTIONS = [
  "Operations & Process",
  "Finance & MIS / CFO",
  "Compliance & Legal",
  "HR & Talent",
  "Sales & Revenue",
  "Capital & Growth",
  "Digital & Technology",
  "Brand & Marketing",
  "Succession & Family",
  "Engineering / Manufacturing",
  "Sustainability / ESG",
  "MindSHIFT Academy",
];

function DiagnosticModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setSubmitted(false);
    };
    window.addEventListener("kcg:open-diagnostic", handler as EventListener);
    return () => window.removeEventListener("kcg:open-diagnostic", handler as EventListener);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((s) => ({ ...s, [k]: v }));

  const toggleInterest = (i: string) =>
    setForm((s) => ({
      ...s,
      interests: s.interests.includes(i)
        ? s.interests.filter((x) => x !== i)
        : [...s.interests, i],
    }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Persist locally as a backup record.
    try {
      const stored = JSON.parse(localStorage.getItem("kcg_diagnostic_requests") || "[]");
      stored.push({ ...form, ts: new Date().toISOString() });
      localStorage.setItem("kcg_diagnostic_requests", JSON.stringify(stored));
    } catch {
      /* noop */
    }

    // Route the request to info@kingsfordcg.com via the user's email client.
    const subject = `KCG Diagnostic Request — ${form.company || form.name || "New Enquiry"}`;
    const lines = [
      "A new complimentary KCG Diagnostic Session has been requested.",
      "",
      "— CONTACT —",
      `Full Name      : ${form.name}`,
      `Designation    : ${form.role}`,
      `Company        : ${form.company}`,
      `Email          : ${form.email}`,
      `Phone          : ${form.phone}`,
      "",
      "— BUSINESS CONTEXT —",
      `Industry       : ${form.industry || "—"}`,
      `City           : ${form.city || "—"}`,
      `Annual Revenue : ${form.revenue || "—"}`,
      "",
      "— AREAS OF INTEREST —",
      form.interests.length ? form.interests.map((i) => `• ${i}`).join("\n") : "—",
      "",
      "— NOTES —",
      form.message || "—",
      "",
      `Submitted at   : ${new Date().toLocaleString("en-IN")}`,
      "",
      "— Sent from kingsfordcg.com diagnostic form —",
    ];
    const body = lines.join("\n");
    const mailto = `mailto:info@kingsfordcg.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Open the mail client in a new tab/window so the modal stays put.
    try {
      window.open(mailto, "_blank");
    } catch {
      window.location.href = mailto;
    }

    setSubmitted(true);
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setForm(EMPTY_FORM);
      setSubmitted(false);
    }, 300);
  };

  return (
    <div
      className="fixed inset-0 z-[110] bg-charcoal-deep/80 backdrop-blur-sm flex items-start sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
      onClick={close}
    >
      <div
        className="relative bg-cream-light w-full max-w-3xl my-0 sm:my-10 max-h-[100vh] sm:max-h-[92vh] overflow-y-auto border border-line"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 damask-deep text-white px-6 sm:px-10 py-6 flex items-start justify-between border-b border-white/10">
          <div>
            <div className="text-[10px] tracking-[0.32em] text-accent">COMPLIMENTARY · 90 MINUTES</div>
            <div className="font-serif text-2xl sm:text-3xl mt-1.5">Book Your KCG Diagnostic</div>
            <div className="text-xs text-white/65 mt-1.5">
              Zero obligation · Senior advisor session · Transformation Readiness Report follows
            </div>
          </div>
          <button
            onClick={close}
            className="text-white/70 hover:text-white text-3xl leading-none -mr-1"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div className="px-6 sm:px-10 py-14 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-accent/15 border border-accent flex items-center justify-center text-accent text-3xl">
              ✓
            </div>
            <h3 className="font-serif text-3xl text-ink mt-6">Request Received</h3>
            <p className="text-ink-muted mt-3 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="text-ink font-medium">{form.name || "there"}</span>.
              Your details have been routed to{" "}
              <a href="mailto:info@kingsfordcg.com" className="text-ink underline underline-offset-2 hover:text-accent">
                info@kingsfordcg.com
              </a>
              . A KCG Principal Advisor will reach out within{" "}
              <span className="text-ink">5 business days</span> to schedule your complimentary
              90-minute Diagnostic Session.
            </p>
            <div className="mt-6 text-[11px] text-ink-muted/80 max-w-md mx-auto leading-relaxed">
              If your email client did not open automatically, please write to us directly at
              <a href="mailto:info@kingsfordcg.com" className="text-ink ml-1 underline underline-offset-2">
                info@kingsfordcg.com
              </a>{" "}
              or call <a href="tel:+919303334648" className="text-ink underline underline-offset-2">+91 9303334648</a>.
            </div>
            <button
              onClick={close}
              className="mt-10 inline-flex px-7 py-3 bg-ink text-cream text-sm hover:bg-ink-soft"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="px-6 sm:px-10 py-8 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name" required>
                <input
                  required
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Rajesh Mehta"
                />
              </Field>
              <Field label="Designation / Role" required>
                <input
                  required
                  value={form.role}
                  onChange={(e) => set("role", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Founder / Managing Director"
                />
              </Field>
              <Field label="Company" required>
                <input
                  required
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                  className={inputCls}
                  placeholder="Company name"
                />
              </Field>
              <Field label="Industry / Sector">
                <input
                  value={form.industry}
                  onChange={(e) => set("industry", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Auto components, Pharma, Textiles"
                />
              </Field>
              <Field label="Email" required>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  className={inputCls}
                  placeholder="you@company.com"
                />
              </Field>
              <Field label="Phone" required>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputCls}
                  placeholder="+91 ..."
                />
              </Field>
              <Field label="City">
                <input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  className={inputCls}
                  placeholder="e.g. Ahmedabad"
                />
              </Field>
              <Field label="Annual Revenue">
                <select
                  value={form.revenue}
                  onChange={(e) => set("revenue", e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select range</option>
                  <option>Under ₹2 Cr</option>
                  <option>₹2 Cr – ₹10 Cr</option>
                  <option>₹10 Cr – ₹50 Cr</option>
                  <option>₹50 Cr – ₹250 Cr</option>
                  <option>Above ₹250 Cr</option>
                </select>
              </Field>
            </div>

            <Field label="Areas of Interest" hint="Select all that apply">
              <div className="flex flex-wrap gap-2 mt-2">
                {INTEREST_OPTIONS.map((opt) => {
                  const active = form.interests.includes(opt);
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => toggleInterest(opt)}
                      className={`text-xs px-3 py-2 border transition-colors ${
                        active
                          ? "bg-ink text-cream border-ink"
                          : "bg-white border-line text-ink-soft hover:border-ink"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Anything we should know before the session?">
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                className={`${inputCls} resize-none`}
                placeholder="Briefly share your context, current challenges, or what success looks like…"
              />
            </Field>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-line">
              <div className="text-xs text-ink-muted leading-relaxed max-w-md">
                By submitting you agree to KCG contacting you about this request. We handle
                your data per India's DPDP Act 2023.
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={close}
                  className="px-5 py-3 text-sm text-ink-soft border border-line hover:border-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 bg-accent text-charcoal-deep text-sm font-medium hover:bg-ink hover:text-cream transition-colors"
                >
                  Submit Request →
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "w-full bg-white border border-line px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-ink transition-colors";

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] tracking-[0.2em] uppercase text-ink-muted font-medium">
          {label}
          {required && <span className="text-accent ml-1">*</span>}
        </span>
        {hint && <span className="text-[10px] text-ink-muted/70 italic">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

/* ---------------- App ---------------- */

export default function App() {
  const [openProduct, setOpenProduct] = useState<Product | null>(null);
  return (
    <div className="bg-cream-light text-ink min-h-screen">
      <Header />
      <Hero />
      <StatStrip />
      <Overview />
      <Challenges />
      <Suite onOpen={setOpenProduct} />
      <Academy />
      <Engineering onOpen={setOpenProduct} />
      <KingsfordExecutive />
      <Roadmap />
      <Engagement />
      <Insight />
      <Leadership />
      <Contact />
      <Footer />
      <ProductModal p={openProduct} onClose={() => setOpenProduct(null)} />
      <DiagnosticModal />
    </div>
  );
}
