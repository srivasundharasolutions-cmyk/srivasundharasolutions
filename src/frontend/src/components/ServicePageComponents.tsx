import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  CheckCircle,
  ChevronRight,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laptop,
  MessageCircle,
  Phone,
  Rocket,
  ShoppingCart,
  Star,
  Store,
  TrendingUp,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import FAQItem from "./FAQItem";

/* ═══════════════════════════════════════════════════════════════════════
   THEME CONSTANTS
   ═══════════════════════════════════════════════════════════════════════ */

export const SEO_THEME = {
  primaryGradient: "linear-gradient(135deg, #4FC3C7 0%, #16A34A 100%)",
  heroGradient:
    "linear-gradient(135deg, #E6F7F8 0%, #F5F5F5 50%, #E6F7F8 100%)",
  accentColor: "#4FC3C7",
  iconBgClass: "bg-[#4FC3C7]/10",
} as const;

export const ADS_THEME = {
  primaryGradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
  heroGradient:
    "linear-gradient(135deg, #F0F4FF 0%, #F5F5F5 50%, #F0F4FF 100%)",
  accentColor: "#2962FF",
  iconBgClass: "bg-[#2962FF]/10",
} as const;

export const SMM_THEME = {
  primaryGradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
  heroGradient:
    "linear-gradient(135deg, #FFF0F5 0%, #F5F5F5 50%, #FFF0F5 100%)",
  accentColor: "#FF2D8D",
  iconBgClass: "bg-[#FF2D8D]/10",
} as const;

export const WEB_THEME = {
  primaryGradient: "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
  heroGradient:
    "linear-gradient(135deg, #E6FAFF 0%, #F5F5F5 50%, #E6FAFF 100%)",
  accentColor: "#00C2FF",
  iconBgClass: "bg-[#00C2FF]/10",
} as const;

export type ServiceTheme =
  | typeof SEO_THEME
  | typeof ADS_THEME
  | typeof SMM_THEME
  | typeof WEB_THEME;

/* ═══════════════════════════════════════════════════════════════════════
   GLASS CARD WRAPPER
   ═══════════════════════════════════════════════════════════════════════ */

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white/80 backdrop-blur-sm border border-white/40 rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   1. SERVICE HERO
   ═══════════════════════════════════════════════════════════════════════ */

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  description: string;
  theme: ServiceTheme;
  ctaPrimary?: { label: string; to: string };
  ctaSecondary?: { label: string; to: string };
}

export function ServiceHero({
  title,
  subtitle,
  description,
  theme,
  ctaPrimary = { label: "Get Free Consultation", to: "/contact-us" },
  ctaSecondary = { label: "Talk To Expert", to: "/contact-us" },
}: ServiceHeroProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: theme.heroGradient }}
      data-ocid="service.hero.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-white"
              style={{ background: theme.primaryGradient }}
              data-ocid="service.hero.badge"
            >
              <Star className="h-3.5 w-3.5" /> {subtitle}
            </div>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              style={{ color: "#1F2937" }}
              data-ocid="service.hero.title"
            >
              {title}
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed max-w-xl"
              style={{ color: "#1F2937", opacity: 0.8 }}
              data-ocid="service.hero.description"
            >
              {description}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to={ctaPrimary.to} data-ocid="service.hero.cta_primary">
                <button
                  type="button"
                  className="text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "#DC2626",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "#15803D";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "#DC2626";
                  }}
                >
                  {ctaPrimary.label}
                </button>
              </Link>
              <Link to={ctaSecondary.to} data-ocid="service.hero.cta_secondary">
                <button
                  type="button"
                  className="font-bold px-8 py-3.5 rounded-xl text-sm border-2 transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    borderColor: theme.accentColor,
                    color: theme.accentColor,
                  }}
                  onMouseEnter={(e) => {
                    const t = e.currentTarget as HTMLButtonElement;
                    t.style.background = theme.primaryGradient;
                    t.style.color = "#fff";
                    t.style.borderColor = "transparent";
                  }}
                  onMouseLeave={(e) => {
                    const t = e.currentTarget as HTMLButtonElement;
                    t.style.background = "transparent";
                    t.style.color = theme.accentColor;
                    t.style.borderColor = theme.accentColor;
                  }}
                >
                  {ctaSecondary.label}
                </button>
              </Link>
            </div>
          </div>

          {/* Right SVG Dashboard Graphic */}
          <div
            className="relative hidden lg:flex items-center justify-center"
            data-ocid="service.hero.graphic"
          >
            <svg
              viewBox="0 0 500 400"
              className="w-full max-w-lg drop-shadow-2xl"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Dashboard analytics graphic"
              role="img"
            >
              {/* Background card */}
              <rect
                x="20"
                y="20"
                width="460"
                height="360"
                rx="24"
                fill="white"
                fillOpacity="0.9"
              />
              <rect
                x="20"
                y="20"
                width="460"
                height="360"
                rx="24"
                fill="url(#heroGrad)"
                fillOpacity="0.08"
              />

              {/* Top bar */}
              <rect
                x="50"
                y="45"
                width="120"
                height="12"
                rx="6"
                fill={theme.accentColor}
                fillOpacity="0.2"
              />
              <rect x="50" y="65" width="80" height="8" rx="4" fill="#E5E7EB" />

              {/* Chart area */}
              <rect
                x="50"
                y="100"
                width="200"
                height="140"
                rx="12"
                fill="#F9FAFB"
              />
              {/* Bar chart */}
              <rect
                x="70"
                y="190"
                width="24"
                height="40"
                rx="4"
                fill={theme.accentColor}
                fillOpacity="0.6"
              />
              <rect
                x="105"
                y="170"
                width="24"
                height="60"
                rx="4"
                fill={theme.accentColor}
                fillOpacity="0.8"
              />
              <rect
                x="140"
                y="150"
                width="24"
                height="80"
                rx="4"
                fill={theme.accentColor}
              />
              <rect
                x="175"
                y="130"
                width="24"
                height="100"
                rx="4"
                fill={theme.accentColor}
                fillOpacity="0.9"
              />
              <rect
                x="210"
                y="110"
                width="24"
                height="120"
                rx="4"
                fill={theme.accentColor}
                fillOpacity="0.7"
              />

              {/* Line chart overlay */}
              <polyline
                points="70,210 105,180 140,160 175,140 210,120"
                fill="none"
                stroke={theme.accentColor}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="70"
                cy="210"
                r="5"
                fill="white"
                stroke={theme.accentColor}
                strokeWidth="2"
              />
              <circle
                cx="105"
                cy="180"
                r="5"
                fill="white"
                stroke={theme.accentColor}
                strokeWidth="2"
              />
              <circle
                cx="140"
                cy="160"
                r="5"
                fill="white"
                stroke={theme.accentColor}
                strokeWidth="2"
              />
              <circle
                cx="175"
                cy="140"
                r="5"
                fill="white"
                stroke={theme.accentColor}
                strokeWidth="2"
              />
              <circle
                cx="210"
                cy="120"
                r="5"
                fill="white"
                stroke={theme.accentColor}
                strokeWidth="2"
              />

              {/* Stats cards right side */}
              <rect
                x="280"
                y="100"
                width="180"
                height="60"
                rx="12"
                fill="#F9FAFB"
              />
              <circle
                cx="310"
                cy="130"
                r="16"
                fill={theme.accentColor}
                fillOpacity="0.15"
              />
              <circle cx="310" cy="130" r="8" fill={theme.accentColor} />
              <rect
                x="340"
                y="118"
                width="100"
                height="10"
                rx="5"
                fill="#1F2937"
                fillOpacity="0.8"
              />
              <rect
                x="340"
                y="134"
                width="70"
                height="8"
                rx="4"
                fill="#16A34A"
              />

              <rect
                x="280"
                y="180"
                width="180"
                height="60"
                rx="12"
                fill="#F9FAFB"
              />
              <circle
                cx="310"
                cy="210"
                r="16"
                fill={theme.accentColor}
                fillOpacity="0.15"
              />
              <circle cx="310" cy="210" r="8" fill={theme.accentColor} />
              <rect
                x="340"
                y="198"
                width="100"
                height="10"
                rx="5"
                fill="#1F2937"
                fillOpacity="0.8"
              />
              <rect
                x="340"
                y="214"
                width="70"
                height="8"
                rx="4"
                fill="#16A34A"
              />

              {/* Bottom metrics row */}
              <rect
                x="50"
                y="270"
                width="130"
                height="80"
                rx="12"
                fill="#F9FAFB"
              />
              <rect
                x="70"
                y="290"
                width="60"
                height="10"
                rx="5"
                fill="#1F2937"
                fillOpacity="0.6"
              />
              <rect
                x="70"
                y="310"
                width="90"
                height="20"
                rx="6"
                fill={theme.accentColor}
                fillOpacity="0.15"
              />
              <rect
                x="75"
                y="314"
                width="40"
                height="12"
                rx="4"
                fill={theme.accentColor}
              />

              <rect
                x="200"
                y="270"
                width="130"
                height="80"
                rx="12"
                fill="#F9FAFB"
              />
              <rect
                x="220"
                y="290"
                width="60"
                height="10"
                rx="5"
                fill="#1F2937"
                fillOpacity="0.6"
              />
              <rect
                x="220"
                y="310"
                width="90"
                height="20"
                rx="6"
                fill={theme.accentColor}
                fillOpacity="0.15"
              />
              <rect
                x="225"
                y="314"
                width="40"
                height="12"
                rx="4"
                fill={theme.accentColor}
              />

              <rect
                x="350"
                y="270"
                width="110"
                height="80"
                rx="12"
                fill="#F9FAFB"
              />
              <rect
                x="370"
                y="290"
                width="50"
                height="10"
                rx="5"
                fill="#1F2937"
                fillOpacity="0.6"
              />
              <rect
                x="370"
                y="310"
                width="70"
                height="20"
                rx="6"
                fill={theme.accentColor}
                fillOpacity="0.15"
              />
              <rect
                x="375"
                y="314"
                width="35"
                height="12"
                rx="4"
                fill={theme.accentColor}
              />

              <defs>
                <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop
                    offset="0%"
                    stopColor={theme.accentColor}
                    stopOpacity="0.3"
                  />
                  <stop offset="100%" stopColor="#16A34A" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   2. SERVICE WHAT IS
   ═══════════════════════════════════════════════════════════════════════ */

interface ServiceWhatIsProps {
  heading: string;
  paragraphs: string[];
  bullets: { icon: React.ReactNode; title: string; text: string }[];
  theme: ServiceTheme;
}

export function ServiceWhatIs({
  heading,
  paragraphs,
  bullets,
  theme,
}: ServiceWhatIsProps) {
  return (
    <section
      className="py-16 md:py-24 bg-white"
      data-ocid="service.whatis.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text */}
          <div className="space-y-5">
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ color: "#1F2937" }}
              data-ocid="service.whatis.heading"
            >
              {heading}
            </h2>
            {paragraphs.map((p, i) => (
              <p
                key={p.substring(0, 20)}
                className="text-base leading-relaxed"
                style={{ color: "#1F2937", opacity: 0.75 }}
                data-ocid={`service.whatis.p.${i + 1}`}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Right: Icon Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {bullets.map((b, i) => (
              <GlassCard
                key={b.title}
                className="p-6 hover:border-[#4FC3C7]/30"
              >
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${theme.accentColor}15` }}
                  data-ocid={`service.whatis.icon.${i + 1}`}
                >
                  <div style={{ color: theme.accentColor }}>{b.icon}</div>
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "#1F2937" }}
                >
                  {b.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#1F2937", opacity: 0.7 }}
                >
                  {b.text}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   3. INDUSTRY CARDS
   ═══════════════════════════════════════════════════════════════════════ */

const INDUSTRIES = [
  { label: "Real Estate", icon: Building2 },
  { label: "Hospitals", icon: HeartPulse },
  { label: "Restaurants", icon: UtensilsCrossed },
  { label: "Startups", icon: Rocket },
  { label: "E-commerce", icon: ShoppingCart },
  { label: "Clinics", icon: HeartPulse },
  { label: "IT Companies", icon: Laptop },
  { label: "Educational Institutes", icon: GraduationCap },
  { label: "Lawyers", icon: Landmark },
  { label: "Local Businesses", icon: Store },
];

interface IndustryCardsProps {
  theme: ServiceTheme;
}

export function IndustryCards({ theme }: IndustryCardsProps) {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: "#E6F7F8" }}
      data-ocid="service.industries.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.industries.heading"
          >
            Industries We Serve
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#1F2937", opacity: 0.7 }}
          >
            We deliver tailored digital marketing solutions across diverse
            industries
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.label}
                className="group relative bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-default overflow-hidden"
                data-ocid={`service.industry.item.${i + 1}`}
              >
                {/* Gradient hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: theme.primaryGradient }}
                />
                <div className="relative z-10">
                  <div
                    className="h-14 w-14 mx-auto rounded-xl flex items-center justify-center mb-3 transition-colors duration-300 group-hover:bg-white/20"
                    style={{ background: `${theme.accentColor}15` }}
                  >
                    <Icon
                      className="h-7 w-7 transition-colors duration-300"
                      style={{ color: theme.accentColor }}
                    />
                  </div>
                  <p
                    className="font-semibold text-sm transition-colors duration-300 group-hover:text-white"
                    style={{ color: "#1F2937" }}
                  >
                    {ind.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   4. BENEFIT CARDS
   ═══════════════════════════════════════════════════════════════════════ */

const DEFAULT_BENEFITS = [
  {
    icon: TrendingUp,
    title: "Increase Traffic",
    description:
      "Drive more qualified visitors to your website through organic and paid channels.",
  },
  {
    icon: Users,
    title: "Generate Leads",
    description:
      "Capture high-intent prospects and convert them into paying customers.",
  },
  {
    icon: Globe,
    title: "Improve Brand Awareness",
    description:
      "Build a recognizable brand presence that stands out in your market.",
  },
  {
    icon: BarChart3,
    title: "Better ROI",
    description:
      "Maximize return on every marketing rupee with data-driven optimization.",
  },
  {
    icon: ShoppingCart,
    title: "Increase Sales",
    description:
      "Turn clicks into conversions with targeted campaigns and funnels.",
  },
  {
    icon: Rocket,
    title: "Business Growth",
    description:
      "Scale your business sustainably with proven marketing frameworks.",
  },
];

interface BenefitCardsProps {
  theme: ServiceTheme;
  benefits?: typeof DEFAULT_BENEFITS;
}

export function BenefitCards({
  theme,
  benefits = DEFAULT_BENEFITS,
}: BenefitCardsProps) {
  return (
    <section
      className="py-16 md:py-24 bg-white"
      data-ocid="service.benefits.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.benefits.heading"
          >
            Key Benefits
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#1F2937", opacity: 0.7 }}
          >
            Real results that transform your business performance
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <GlassCard
                key={b.title}
                className="p-6 group hover:border-[#4FC3C7]/30"
              >
                <div
                  className="h-14 w-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${theme.accentColor}15` }}
                  data-ocid={`service.benefit.icon.${i + 1}`}
                >
                  <Icon
                    className="h-7 w-7"
                    style={{ color: theme.accentColor }}
                  />
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "#1F2937" }}
                >
                  {b.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#1F2937", opacity: 0.7 }}
                >
                  {b.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   5. PROCESS TIMELINE
   ═══════════════════════════════════════════════════════════════════════ */

const DEFAULT_STEPS = [
  { title: "Research", description: "Deep market and competitor analysis" },
  { title: "Planning", description: "Custom strategy roadmap creation" },
  { title: "Strategy", description: "Data-driven campaign architecture" },
  { title: "Execution", description: "Precise implementation and launch" },
  { title: "Optimization", description: "Continuous performance tuning" },
  { title: "Reporting", description: "Transparent monthly analytics" },
];

interface ProcessTimelineProps {
  theme: ServiceTheme;
  steps?: typeof DEFAULT_STEPS;
}

export function ProcessTimeline({
  theme,
  steps = DEFAULT_STEPS,
}: ProcessTimelineProps) {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: "#E6F7F8" }}
      data-ocid="service.process.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.process.heading"
          >
            Our Process
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#1F2937", opacity: 0.7 }}
          >
            A proven 6-step methodology for consistent results
          </p>
        </div>

        {/* Desktop: horizontal connected timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-[28px] left-[calc(8.33%+20px)] right-[calc(8.33%+20px)] h-0.5 bg-gray-200" />
            <div className="grid grid-cols-6 gap-4">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="text-center relative"
                  data-ocid={`service.process.step.${i + 1}`}
                >
                  <div
                    className="h-14 w-14 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg transition-transform duration-300 hover:scale-110"
                    style={{ background: theme.primaryGradient }}
                  >
                    {i + 1}
                  </div>
                  <h3
                    className="font-bold text-sm mt-4 mb-1"
                    style={{ color: "#1F2937" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-xs leading-relaxed px-1"
                    style={{ color: "#1F2937", opacity: 0.65 }}
                  >
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden space-y-6">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="flex items-start gap-4"
              data-ocid={`service.process.step.${i + 1}`}
            >
              <div className="flex flex-col items-center">
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0"
                  style={{ background: theme.primaryGradient }}
                >
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 h-10 bg-gray-200 mt-1" />
                )}
              </div>
              <div className="pt-1">
                <h3
                  className="font-bold text-base mb-1"
                  style={{ color: "#1F2937" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "#1F2937", opacity: 0.7 }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   6. WHAT WE DO CARDS
   ═══════════════════════════════════════════════════════════════════════ */

interface WhatWeDoItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
}

interface WhatWeDoCardsProps {
  heading: string;
  items: WhatWeDoItem[];
  theme: ServiceTheme;
}

export function WhatWeDoCards({ heading, items, theme }: WhatWeDoCardsProps) {
  return (
    <section
      className="py-16 md:py-24 bg-white"
      data-ocid="service.whatwedo.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.whatwedo.heading"
          >
            {heading}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <GlassCard
              key={item.title}
              className="p-6 group hover:border-[#4FC3C7]/30"
            >
              <div
                className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${theme.accentColor}15` }}
                data-ocid={`service.whatwedo.icon.${i + 1}`}
              >
                <div style={{ color: theme.accentColor }}>{item.icon}</div>
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: "#1F2937" }}
              >
                {item.title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#1F2937", opacity: 0.7 }}
              >
                {item.description}
              </p>
              {item.link && (
                <Link
                  to={item.link}
                  className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:gap-2"
                  style={{ color: theme.accentColor }}
                  data-ocid={`service.whatwedo.link.${i + 1}`}
                >
                  Learn More <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   7. WHY CHOOSE US
   ═══════════════════════════════════════════════════════════════════════ */

const DEFAULT_WHY_US = [
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Certified professionals with 5+ years of hands-on industry experience.",
  },
  {
    icon: CheckCircle,
    title: "Affordable Pricing",
    description:
      "Premium services at competitive rates designed for Indian businesses.",
  },
  {
    icon: BarChart3,
    title: "AI-Powered Strategy",
    description:
      "Leverage cutting-edge AI tools for smarter campaign decisions.",
  },
  {
    icon: TrendingUp,
    title: "Transparent Reporting",
    description:
      "Real-time dashboards and detailed monthly performance reports.",
  },
  {
    icon: Rocket,
    title: "Result-Oriented Approach",
    description:
      "We focus on metrics that matter: leads, sales, and revenue growth.",
  },
  {
    icon: Laptop,
    title: "Latest Tools",
    description:
      "Access to industry-leading marketing and analytics platforms.",
  },
];

interface WhyChooseUsProps {
  theme: ServiceTheme;
  items?: typeof DEFAULT_WHY_US;
}

export function WhyChooseUs({
  theme,
  items = DEFAULT_WHY_US,
}: WhyChooseUsProps) {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: "#E6F7F8" }}
      data-ocid="service.whyus.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.whyus.heading"
          >
            Why Choose Us
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#1F2937", opacity: 0.7 }}
          >
            The partner your business needs for sustainable digital growth
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <GlassCard
                key={item.title}
                className="p-6 group hover:border-[#4FC3C7]/30"
              >
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${theme.accentColor}15` }}
                  data-ocid={`service.whyus.icon.${i + 1}`}
                >
                  <Icon
                    className="h-6 w-6"
                    style={{ color: theme.accentColor }}
                  />
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "#1F2937" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#1F2937", opacity: 0.7 }}
                >
                  {item.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   8. TESTIMONIAL CARDS
   ═══════════════════════════════════════════════════════════════════════ */

const DEFAULT_TESTIMONIALS = [
  {
    name: "Rajesh Kumar",
    position: "Owner, RK Real Estate",
    quote:
      "Sri Vasundhara Solutions transformed our online presence. We now get 3x more leads every month.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    position: "Director, HealthFirst Clinic",
    quote:
      "Professional team with transparent reporting. Our patient bookings increased by 40% in 3 months.",
    rating: 5,
  },
  {
    name: "Suresh Reddy",
    position: "Founder, TechStart India",
    quote:
      "Best digital marketing agency in Guntur. They understand startup budgets and deliver real ROI.",
    rating: 5,
  },
];

interface TestimonialCardsProps {
  testimonials?: typeof DEFAULT_TESTIMONIALS;
}

export function TestimonialCards({
  testimonials = DEFAULT_TESTIMONIALS,
}: TestimonialCardsProps) {
  return (
    <section
      className="py-16 md:py-24 bg-white"
      data-ocid="service.testimonials.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.testimonials.heading"
          >
            What Our Clients Say
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "#1F2937", opacity: 0.7 }}
          >
            Trusted by businesses across Guntur and Hyderabad
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <GlassCard
              key={t.name}
              className="p-6 flex flex-col hover:border-[#4FC3C7]/30"
            >
              {/* Stars */}
              <div
                className="flex gap-1 mb-4"
                data-ocid={`service.testimonial.stars.${i + 1}`}
              >
                {[1, 2, 3, 4, 5].map((starNum) => (
                  <Star
                    key={`star-${starNum}`}
                    className={`h-4 w-4 ${
                      starNum <= t.rating
                        ? "fill-[#FFC400] text-[#FFC400]"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p
                className="text-sm leading-relaxed flex-1 mb-4 italic"
                style={{ color: "#1F2937", opacity: 0.8 }}
                data-ocid={`service.testimonial.quote.${i + 1}`}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{
                    background: "linear-gradient(135deg, #4FC3C7, #16A34A)",
                  }}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: "#1F2937" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "#1F2937", opacity: 0.6 }}
                  >
                    {t.position}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   9. SERVICE FAQ
   ═══════════════════════════════════════════════════════════════════════ */

interface ServiceFAQProps {
  heading: string;
  items: { q: string; a: string }[];
}

export function ServiceFAQ({ heading, items }: ServiceFAQProps) {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: "#E6F7F8" }}
      data-ocid="service.faq.section"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: "#1F2937" }}
            data-ocid="service.faq.heading"
          >
            {heading}
          </h2>
          <p className="text-lg" style={{ color: "#1F2937", opacity: 0.7 }}>
            Common questions answered
          </p>
        </div>
        <div data-ocid="service.faq.list">
          {items.map((item, i) => (
            <div
              key={item.q.substring(0, 20)}
              data-ocid={`service.faq.item.${i + 1}`}
            >
              <FAQItem q={item.q} a={item.a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
   10. SERVICE CTA
   ═══════════════════════════════════════════════════════════════════════ */

interface ServiceCTAProps {
  heading?: string;
  subtext?: string;
}

export function ServiceCTA({
  heading = "Ready To Grow Your Business?",
  subtext = "Get a free consultation and discover how we can help you achieve your goals.",
}: ServiceCTAProps) {
  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1F2937 0%, #111827 100%)",
      }}
      data-ocid="service.cta.section"
    >
      {/* Decorative glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "linear-gradient(135deg, #4FC3C7, #16A34A)" }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2
          className="text-3xl md:text-5xl font-bold text-white mb-4"
          data-ocid="service.cta.heading"
        >
          {heading}
        </h2>
        <p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          {subtext}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact-us" data-ocid="service.cta.primary_button">
            <button
              type="button"
              className="text-white font-bold px-8 py-4 rounded-xl text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: "#DC2626" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "#15803D";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "#DC2626";
              }}
            >
              Get Free Consultation
            </button>
          </Link>
          <a
            href="https://wa.me/919398241974?text=Hello%20I%20want%20digital%20marketing%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
            data-ocid="service.cta.whatsapp_button"
          >
            <MessageCircle className="h-4 w-4" /> Talk To Expert
          </a>
          <a
            href="tel:+919398241974"
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-xl text-sm border-2 transition-all duration-200 hover:-translate-y-0.5 text-white border-white/30 hover:bg-white/10"
            data-ocid="service.cta.call_button"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
