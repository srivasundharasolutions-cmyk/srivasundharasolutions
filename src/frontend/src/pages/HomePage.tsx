import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  GraduationCap,
  Heart,
  Info,
  Laptop,
  Layers,
  LineChart,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  Search,
  Settings2,
  Share2,
  ShoppingCart,
  Star,
  Target,
  TrendingUp,
  Users,
  Utensils,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import ContactForm from "../components/ContactForm";

// ─── DATA ───────────────────────────────────────────────────────────────────

const services = [
  {
    icon: Search,
    title: "SEO Services",
    desc: "Rank higher on Google with keyword research, on-page optimization, technical SEO, and quality link building that drives real organic traffic.",
    to: "/seo-services",
    gradient: "from-[#2962FF] to-[#00C2FF]",
    glow: "shadow-blue-200",
  },
  {
    icon: Target,
    title: "Google Ads",
    desc: "Generate high-quality leads fast with targeted Search, Display, and Remarketing campaigns that maximize return on your ad spend.",
    to: "/google-ads-services",
    gradient: "from-[#FF7A00] to-[#FFC400]",
    glow: "shadow-orange-200",
  },
  {
    icon: Monitor,
    title: "Website Design",
    desc: "Professional, mobile-responsive, SEO-friendly websites that convert visitors into leads and reflect your brand quality perfectly.",
    to: "/website-design",
    gradient: "from-[#8A2BE2] to-[#2962FF]",
    glow: "shadow-purple-200",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Build brand awareness and generate qualified leads on Facebook and Instagram with creative content and targeted ad campaigns.",
    to: "/social-media-marketing",
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
    glow: "shadow-pink-200",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: "Dominate local search in Guntur and Hyderabad. We optimize your Google Business Profile and build authoritative local citations.",
    to: "/local-seo-services",
    gradient: "from-[#4CCB3B] to-[#00C2FF]",
    glow: "shadow-green-200",
  },
  {
    icon: TrendingUp,
    title: "Lead Generation",
    desc: "Drive consistent, qualified leads through SEO, Google Ads, social media, and high-converting landing pages tailored to your goals.",
    to: "/lead-generation",
    gradient: "from-[#00C2FF] to-[#8A2BE2]",
    glow: "shadow-cyan-200",
  },
];

const whyChooseUs = [
  {
    icon: BarChart2,
    title: "ROI-Focused Strategies",
    desc: "Every campaign is built around measurable business outcomes — traffic, leads, and revenue growth.",
    gradient: "from-[#2962FF] to-[#00C2FF]",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Competitive packages designed for small and medium businesses without compromising on execution quality.",
    gradient: "from-[#4CCB3B] to-[#00C2FF]",
  },
  {
    icon: LineChart,
    title: "Transparent Reporting",
    desc: "Monthly reports showing keyword rankings, traffic, leads, and cost-per-conversion so you always know your ROI.",
    gradient: "from-[#FF7A00] to-[#FFC400]",
  },
  {
    icon: Zap,
    title: "AI-Powered Marketing",
    desc: "Leverage data intelligence and AI tools to optimize campaigns faster and outperform the competition.",
    gradient: "from-[#8A2BE2] to-[#2962FF]",
  },
  {
    icon: Users,
    title: "Expert Execution",
    desc: "Experienced specialists in SEO, PPC, social media, and web design handle your campaigns with precision.",
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
  },
  {
    icon: MessageCircle,
    title: "Fast Communication",
    desc: "Dedicated point of contact, quick response times, and regular check-ins so you're never left waiting.",
    gradient: "from-[#00C2FF] to-[#4CCB3B]",
  },
];

const industries = [
  { icon: Building2, label: "Real Estate" },
  { icon: Heart, label: "Healthcare" },
  { icon: GraduationCap, label: "Education" },
  { icon: Utensils, label: "Restaurants" },
  { icon: DollarSign, label: "Finance" },
  { icon: ShoppingCart, label: "E-commerce" },
  { icon: Laptop, label: "Startups" },
  { icon: Settings2, label: "IT Companies" },
];

const processSteps = [
  {
    num: "01",
    title: "Research",
    desc: "Deep-dive into your industry, competitors, and target audience.",
    gradient: "from-[#2962FF] to-[#00C2FF]",
  },
  {
    num: "02",
    title: "Planning",
    desc: "Build a customized roadmap with goals, channels, and timelines.",
    gradient: "from-[#8A2BE2] to-[#2962FF]",
  },
  {
    num: "03",
    title: "Strategy",
    desc: "Create data-backed campaigns for SEO, ads, and content.",
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
  },
  {
    num: "04",
    title: "Execution",
    desc: "Launch campaigns with precision and full attention to detail.",
    gradient: "from-[#FF7A00] to-[#FFC400]",
  },
  {
    num: "05",
    title: "Optimization",
    desc: "Monitor, A/B test, and continuously improve performance.",
    gradient: "from-[#4CCB3B] to-[#00C2FF]",
  },
  {
    num: "06",
    title: "Reporting",
    desc: "Deliver transparent reports showing real business outcomes.",
    gradient: "from-[#00C2FF] to-[#8A2BE2]",
  },
];

const portfolio = [
  {
    type: "SEO",
    client: "Real Estate Business",
    metric: "3x Organic Traffic",
    result:
      "Ranked on page 1 for 40+ keywords in Guntur within 90 days, tripling monthly website visitors.",
    gradient: "from-[#2962FF] to-[#00C2FF]",
  },
  {
    type: "Google Ads",
    client: "Healthcare Clinic",
    metric: "68% Lower Cost Per Lead",
    result:
      "Restructured ad campaigns reduced wasted spend and doubled monthly appointment bookings.",
    gradient: "from-[#FF7A00] to-[#FFC400]",
  },
  {
    type: "Website Design",
    client: "E-commerce Store",
    metric: "2.4x Conversion Rate",
    result:
      "Rebuilt with SEO-optimized structure and mobile-first UX, lifting sales conversions significantly.",
    gradient: "from-[#8A2BE2] to-[#2962FF]",
  },
  {
    type: "Social Media",
    client: "Restaurant Chain",
    metric: "10k+ New Followers",
    result:
      "Instagram and Facebook campaigns built a loyal local audience and drove consistent walk-in traffic.",
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "₹8,999",
    period: "/month",
    desc: "Perfect for small businesses and local shops starting their digital journey.",
    features: [
      "SEO Audit & On-Page Optimization",
      "Google My Business Setup",
      "5 Social Media Posts/Month",
      "Monthly Performance Report",
      "Email Support",
    ],
    cta: "Get Started",
    popular: false,
    gradient: "from-[#2962FF] to-[#00C2FF]",
  },
  {
    name: "Growth",
    price: "₹17,999",
    period: "/month",
    desc: "For growing businesses ready to scale leads and dominate local search.",
    features: [
      "Full SEO Campaign Management",
      "Google Ads Management (up to ₹30k budget)",
      "15 Social Media Posts/Month",
      "Lead Generation Landing Page",
      "Bi-Weekly Reporting",
      "Priority Phone & WhatsApp Support",
    ],
    cta: "Most Popular",
    popular: true,
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
  },
  {
    name: "Premium",
    price: "₹29,999",
    period: "/month",
    desc: "Full-scale digital marketing for established businesses aiming for market leadership.",
    features: [
      "Advanced SEO + Link Building",
      "Multi-Channel Ad Campaigns",
      "Social Media Management (all platforms)",
      "Website Design & CRO",
      "Content Marketing (4 blogs/month)",
      "Weekly Reporting & Strategy Calls",
      "Dedicated Account Manager",
    ],
    cta: "Get Premium",
    popular: false,
    gradient: "from-[#8A2BE2] to-[#2962FF]",
  },
];

const blogPreviews = [
  {
    cat: "SEO",
    catColor: "#2962FF",
    title: "What is SEO and How Does It Work in 2026?",
    excerpt:
      "Learn how to rank your business on Google with modern SEO strategies tailored for businesses in Guntur and Hyderabad.",
    to: "/what-is-seo",
  },
  {
    cat: "Google Ads",
    catColor: "#FF7A00",
    title: "Google Ads vs SEO – Which is Better for Your Business?",
    excerpt:
      "Compare paid and organic strategies to decide what drives faster results for your business goals and budget.",
    to: "/google-ads-guide",
  },
  {
    cat: "Social Media",
    catColor: "#FF2D8D",
    title: "Social Media Tips for Small Businesses in Hyderabad",
    excerpt:
      "Practical social media strategies to grow your local business, increase engagement, and generate consistent leads.",
    to: "/social-media-tips",
  },
];

const faqs = [
  {
    q: "How do you rank businesses on Google?",
    a: "We use a combination of on-page SEO, technical optimization, high-quality backlinks, and Google Business Profile optimization. For local businesses in Guntur and Hyderabad, local SEO signals and citation building are critical for ranking in local search results.",
  },
  {
    q: "What digital marketing services do you offer?",
    a: "We provide SEO, Google Ads and PPC management, social media marketing, website design, local SEO, and lead generation. Every service is customized to your industry, target market, and growth goals.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. We work with businesses of all sizes — from local shops and clinics in Guntur to startups and established companies in Hyderabad. Our packages start at ₹8,999/month and are priced to be accessible for small and medium businesses.",
  },
  {
    q: "How long does it take to see results?",
    a: "Google Ads can generate leads within days. SEO typically shows initial improvement in 3–4 months with significant results in 6–12 months. We provide monthly reporting so you can track progress from day one.",
  },
  {
    q: "What is your pricing for digital marketing?",
    a: "Our plans start at ₹8,999/month for the Starter package, ₹17,999/month for Growth, and ₹29,999/month for Premium. We also offer custom quotes for specific campaigns. Contact us for a free consultation and tailored recommendation.",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Restaurant Owner, Guntur",
    text: "After working with SVS for 3 months, our restaurant appeared at the top of local searches. Online orders increased noticeably. Real results, not promises.",
    initials: "RK",
    gradient: "from-[#2962FF] to-[#00C2FF]",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "Clothing Boutique, Hyderabad",
    text: "Their social media team transformed our Instagram presence. We get regular inquiries from new customers every week. Highly professional.",
    initials: "PS",
    gradient: "from-[#FF2D8D] to-[#FF7A00]",
    stars: 5,
  },
  {
    name: "Suresh Reddy",
    role: "Real Estate Consultant, Guntur",
    text: "Google Ads campaigns managed by SVS brought qualified leads within the first two weeks. Cost-per-lead is far lower than before. Very happy.",
    initials: "SR",
    gradient: "from-[#4CCB3B] to-[#00C2FF]",
    stars: 5,
  },
];

// ─── FLOATING DASHBOARD CARDS ────────────────────────────────────────────────

function DashboardCard() {
  return (
    <div className="relative w-full max-w-md mx-auto lg:mx-0">
      {/* Glow blobs */}
      <div
        className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "linear-gradient(135deg,#FF2D8D,#2962FF)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "linear-gradient(135deg,#4CCB3B,#00C2FF)" }}
        aria-hidden="true"
      />

      {/* Main stats card */}
      <div
        className="relative rounded-2xl p-5 shadow-2xl border border-white/30 backdrop-blur-sm"
        style={{ background: "rgba(255,255,255,0.92)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Campaign Overview
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: "#e8f5e9", color: "#4CCB3B" }}
          >
            Live
          </span>
        </div>
        {/* Mini bar chart */}
        <div className="flex items-end gap-1.5 h-16 mb-4" aria-hidden="true">
          {[40, 55, 45, 70, 65, 80, 72, 90, 85, 95, 88, 100].map((h, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static decorative bar chart array
              key={`bar-${i}`}
              className="flex-1 rounded-sm transition-all"
              style={{
                height: `${h}%`,
                background: "linear-gradient(to top, #2962FF, #00C2FF)",
                opacity: i === 11 ? 1 : 0.5 + i * 0.04,
              }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div
            className="rounded-xl p-3"
            style={{ background: "linear-gradient(135deg,#f0f4ff,#e8f0ff)" }}
          >
            <p className="text-xs text-muted-foreground mb-1">
              Organic Traffic
            </p>
            <p
              className="text-xl font-bold font-display"
              style={{ color: "#2962FF" }}
            >
              +250%
            </p>
            <p className="text-xs" style={{ color: "#4CCB3B" }}>
              vs last quarter
            </p>
          </div>
          <div
            className="rounded-xl p-3"
            style={{ background: "linear-gradient(135deg,#fff0f5,#ffe8f0)" }}
          >
            <p className="text-xs text-muted-foreground mb-1">
              Leads Generated
            </p>
            <p
              className="text-xl font-bold font-display"
              style={{ color: "#FF2D8D" }}
            >
              1,240
            </p>
            <p className="text-xs" style={{ color: "#4CCB3B" }}>
              this month
            </p>
          </div>
        </div>
      </div>

      {/* Floating card 1 — Projects */}
      <div
        className="absolute -top-8 -right-6 rounded-xl p-3 shadow-xl border border-white/40 backdrop-blur-sm flex items-center gap-3"
        style={{ background: "rgba(255,255,255,0.95)", minWidth: 160 }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg,#4CCB3B,#00C2FF)" }}
        >
          <TrendingUp className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Projects Done</p>
          <p className="font-bold text-sm font-display">50+</p>
        </div>
      </div>

      {/* Floating card 2 — ROI */}
      <div
        className="absolute -bottom-6 -right-4 rounded-xl p-3 shadow-xl border border-white/40 backdrop-blur-sm flex items-center gap-3"
        style={{ background: "rgba(255,255,255,0.95)", minWidth: 160 }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg,#FF7A00,#FFC400)" }}
        >
          <BarChart2 className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Avg. ROI</p>
          <p
            className="font-bold text-sm font-display"
            style={{ color: "#FF7A00" }}
          >
            4.8x
          </p>
        </div>
      </div>

      {/* Floating card 3 — Happy clients */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -left-8 rounded-xl p-3 shadow-xl border border-white/40 backdrop-blur-sm flex items-center gap-3"
        style={{ background: "rgba(255,255,255,0.95)", minWidth: 150 }}
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "linear-gradient(135deg,#FF2D8D,#FF7A00)" }}
        >
          <Users className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Happy Clients</p>
          <p className="font-bold text-sm font-display">20+</p>
        </div>
      </div>
    </div>
  );
}

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = "Digital Marketing Agency in Guntur & Hyderabad | SVS";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Best digital marketing agency in Guntur & Hyderabad. Expert SEO, Google Ads, and website design services. Get your free consultation today — call +91 9398241974.",
      );
  }, []);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36"
        style={{
          background:
            "linear-gradient(135deg, #f8f6ff 0%, #fef2f8 35%, #f0f7ff 70%, #f0fffc 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* Background mesh blobs */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-25"
            style={{
              background: "radial-gradient(circle,#FF2D8D,transparent)",
            }}
          />
          <div
            className="absolute top-10 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-20"
            style={{
              background: "radial-gradient(circle,#2962FF,transparent)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-20"
            style={{
              background: "radial-gradient(circle,#4CCB3B,transparent)",
            }}
          />
          <div
            className="absolute bottom-10 right-0 w-72 h-72 rounded-full blur-3xl opacity-15"
            style={{
              background: "radial-gradient(circle,#8A2BE2,transparent)",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <div>
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 border"
                style={{
                  background: "rgba(41,98,255,0.08)",
                  borderColor: "rgba(41,98,255,0.2)",
                  color: "#2962FF",
                }}
              >
                <Zap className="w-3.5 h-3.5" />
                India's Growing Digital Marketing Agency
              </div>

              <h1
                className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-tight mb-6 font-display"
                style={{ color: "#1a1a2e" }}
              >
                Best Digital Marketing Agency in{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg,#FF2D8D,#FF7A00,#FFC400)",
                  }}
                >
                  Guntur &amp; Hyderabad
                </span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Sri Vasundhara Solutions helps businesses grow online with
                result-driven SEO, high-ROI Google Ads, and conversion-focused
                website design. Serving Guntur, Hyderabad, and all of Andhra
                Pradesh.
              </p>

              {/* CTAs */}
              <div
                className="flex flex-wrap gap-3"
                data-ocid="hero.cta_buttons"
              >
                <Link to="/contact-us">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: "linear-gradient(135deg,#FF2D8D,#FF7A00)",
                      boxShadow: "0 4px 20px rgba(255,45,141,0.35)",
                    }}
                    data-ocid="hero.primary_button"
                  >
                    Get Free Consultation <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
                <Link to="/contact-us">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      borderColor: "#2962FF",
                      color: "#2962FF",
                      background: "rgba(41,98,255,0.05)",
                    }}
                    data-ocid="hero.secondary_button"
                  >
                    Grow My Business <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
                <Link to="/contact-us">
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:opacity-80"
                    style={{ color: "#8A2BE2" }}
                    data-ocid="hero.tertiary_button"
                  >
                    Request Pricing <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>

              {/* Trust row */}
              <div className="flex flex-wrap items-center gap-5 mt-8">
                {[
                  { val: "50+", label: "Projects" },
                  { val: "20+", label: "Happy Clients" },
                  { val: "4.8x", label: "Avg. ROI" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <span
                      className="text-xl font-bold font-display"
                      style={{ color: "#2962FF" }}
                    >
                      {s.val}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Dashboard cards */}
            <div className="hidden lg:flex justify-end pr-8 pt-12">
              <DashboardCard />
            </div>
          </div>
        </div>
      </section>

      {/* ── ONLINE CONSULTANCY NOTICE ─────────────────────────────────────── */}
      <section className="py-6 px-4" data-ocid="notice.section">
        <div className="max-w-4xl mx-auto">
          <div
            className="flex items-start gap-4 rounded-2xl p-5 border backdrop-blur-sm"
            style={{
              background:
                "linear-gradient(135deg,rgba(41,98,255,0.06),rgba(0,194,255,0.06))",
              borderColor: "rgba(41,98,255,0.2)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: "linear-gradient(135deg,#2962FF,#00C2FF)" }}
            >
              <Info className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold mb-0.5" style={{ color: "#2962FF" }}>
                Fully Online Consultancy
              </p>
              <p className="text-sm text-muted-foreground">
                This is a fully online digital marketing consultancy. No
                physical office visits required. All services are delivered
                remotely across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ─────────────────────────────────────────────── */}
      <section
        id="services"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="services.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
              style={{
                background: "rgba(255,45,141,0.07)",
                borderColor: "rgba(255,45,141,0.2)",
                color: "#FF2D8D",
              }}
            >
              <Layers className="w-3.5 h-3.5" />
              What We Do
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Our Digital Marketing Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions designed to grow your business online —
              from search visibility to social media and beyond.
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="services.list"
          >
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="group relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
                  style={{
                    background: "#fff",
                    borderColor: "rgba(0,0,0,0.08)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                  data-ocid={`services.item.${i + 1}`}
                >
                  {/* Hover gradient border overlay */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}
                  />
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${svc.gradient}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className="font-bold text-lg font-display mb-2"
                    style={{ color: "#1a1a2e" }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {svc.desc}
                  </p>
                  <Link
                    to={svc.to}
                    className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:gap-2"
                    style={{ color: "#2962FF" }}
                    data-ocid={`services.link.${i + 1}`}
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <button
                type="button"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm border-2 transition-all duration-200 hover:-translate-y-0.5"
                style={{ borderColor: "#2962FF", color: "#2962FF" }}
                data-ocid="services.view_all_button"
              >
                View All Services <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
      <section
        id="why-choose-us"
        className="py-24"
        style={{
          background:
            "linear-gradient(135deg, #f8f6ff 0%, #fef2f8 50%, #f0f7ff 100%)",
        }}
        data-ocid="why_choose.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
              style={{
                background: "rgba(138,43,226,0.07)",
                borderColor: "rgba(138,43,226,0.2)",
                color: "#8A2BE2",
              }}
            >
              <Star className="w-3.5 h-3.5" />
              Why SVS
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Why Choose Sri Vasundhara Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver results through transparent, data-driven, and
              result-focused digital marketing strategies.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    borderColor: "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(12px)",
                  }}
                  data-ocid={`why_choose.item.${i + 1}`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${item.gradient}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3
                    className="font-bold font-display mb-2"
                    style={{ color: "#1a1a2e" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ────────────────────────────────────────────────────── */}
      <section
        id="industries"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="industries.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Industries We Serve
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              We bring specialized digital marketing expertise to a wide range
              of industries across Guntur and Hyderabad.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              const gradients = [
                "from-[#2962FF] to-[#00C2FF]",
                "from-[#FF2D8D] to-[#FF7A00]",
                "from-[#4CCB3B] to-[#00C2FF]",
                "from-[#8A2BE2] to-[#2962FF]",
                "from-[#FF7A00] to-[#FFC400]",
                "from-[#00C2FF] to-[#4CCB3B]",
                "from-[#FF2D8D] to-[#8A2BE2]",
                "from-[#2962FF] to-[#4CCB3B]",
              ];
              return (
                <div
                  key={ind.label}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl border text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
                  style={{
                    background: "#fff",
                    borderColor: "rgba(0,0,0,0.07)",
                  }}
                  data-ocid={`industries.item.${i + 1}`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradients[i]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span
                    className="font-semibold text-sm font-display"
                    style={{ color: "#1a1a2e" }}
                  >
                    {ind.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── OUR PROCESS ───────────────────────────────────────────────────── */}
      <section
        id="process"
        className="py-24"
        style={{
          background: "linear-gradient(135deg,#f0f7ff,#f8f6ff,#fff0f5)",
        }}
        data-ocid="process.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
              style={{
                background: "rgba(0,194,255,0.07)",
                borderColor: "rgba(0,194,255,0.25)",
                color: "#00C2FF",
              }}
            >
              <Settings2 className="w-3.5 h-3.5" />
              How We Work
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Our Proven Growth Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A structured, transparent approach that ensures every campaign
              delivers measurable results for your business.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "rgba(255,255,255,0.85)",
                  borderColor: "rgba(255,255,255,0.7)",
                }}
                data-ocid={`process.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${step.gradient}`}
                >
                  <span className="text-white font-bold text-sm font-display">
                    {step.num}
                  </span>
                </div>
                <h3
                  className="font-bold font-display mb-2"
                  style={{ color: "#1a1a2e" }}
                >
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
                {i < processSteps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-10 -right-3 w-6 h-0.5"
                    style={{
                      background: "linear-gradient(90deg,#2962FF,#00C2FF)",
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ─────────────────────────────────────────────────────── */}
      <section
        id="portfolio"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="portfolio.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
              style={{
                background: "rgba(76,203,59,0.07)",
                borderColor: "rgba(76,203,59,0.25)",
                color: "#4CCB3B",
              }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Case Studies
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Portfolio &amp; Results
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Real campaigns, real outcomes — see how we've helped businesses
              across Guntur and Hyderabad grow online.
            </p>
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            data-ocid="portfolio.list"
          >
            {portfolio.map((p, i) => (
              <div
                key={p.type + p.client}
                className="relative rounded-2xl p-6 overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  borderColor: "rgba(0,0,0,0.06)",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                }}
                data-ocid={`portfolio.item.${i + 1}`}
              >
                {/* Gradient accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.gradient}`}
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${p.gradient} text-white`}
                  >
                    {p.type}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {p.client}
                  </span>
                </div>
                <p
                  className="text-2xl font-extrabold font-display mb-2 bg-clip-text text-transparent bg-gradient-to-r"
                  style={{
                    backgroundImage: `linear-gradient(to right,${p.gradient.includes("2962FF") ? "#2962FF,#00C2FF" : p.gradient.includes("FF7A00") ? "#FF7A00,#FFC400" : p.gradient.includes("8A2BE2") ? "#8A2BE2,#2962FF" : "#FF2D8D,#FF7A00"})`,
                  }}
                >
                  {p.metric}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────────────────────── */}
      <section
        id="pricing"
        className="py-24"
        style={{
          background: "linear-gradient(135deg,#fef2f8,#f8f6ff,#f0f7ff)",
        }}
        data-ocid="pricing.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
              style={{
                background: "rgba(255,122,0,0.07)",
                borderColor: "rgba(255,122,0,0.25)",
                color: "#FF7A00",
              }}
            >
              <DollarSign className="w-3.5 h-3.5" />
              Transparent Pricing
            </div>
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Affordable Plans for Every Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              No hidden fees. No lock-in contracts. Just results-driven digital
              marketing at a price that works for you.
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="pricing.list"
          >
            {pricingPlans.map((plan, i) => (
              <div
                key={plan.name}
                className="relative rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  background: plan.popular
                    ? "linear-gradient(135deg,#fff0f7,#f8f0ff)"
                    : "#ffffff",
                  borderColor: plan.popular
                    ? "rgba(255,45,141,0.3)"
                    : "rgba(0,0,0,0.07)",
                  boxShadow: plan.popular
                    ? "0 8px 40px rgba(255,45,141,0.15)"
                    : "0 2px 12px rgba(0,0,0,0.05)",
                }}
                data-ocid={`pricing.item.${i + 1}`}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{
                      background: "linear-gradient(135deg,#FF2D8D,#FF7A00)",
                    }}
                    data-ocid="pricing.popular_badge"
                  >
                    Most Popular
                  </div>
                )}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${plan.gradient}`}
                >
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="font-bold text-lg font-display mb-1"
                  style={{ color: "#1a1a2e" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className="text-3xl font-extrabold font-display"
                    style={{ color: "#1a1a2e" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: "#4CCB3B" }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact-us">
                  <button
                    type="button"
                    className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: plan.popular
                        ? "linear-gradient(135deg,#FF2D8D,#FF7A00)"
                        : `linear-gradient(135deg,${plan.gradient.replace("from-[", "").replace("] to-[", "_").replace("]", "").split("_").join(",")})`,
                      color: "#fff",
                    }}
                    data-ocid={`pricing.cta_button.${i + 1}`}
                  >
                    {plan.cta}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ──────────────────────────────────────────────────── */}
      <section
        id="blog"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="blog.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-4 border"
                style={{
                  background: "rgba(41,98,255,0.07)",
                  borderColor: "rgba(41,98,255,0.2)",
                  color: "#2962FF",
                }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Insights
              </div>
              <h2
                className="text-3xl md:text-4xl font-extrabold font-display"
                style={{ color: "#1a1a2e" }}
              >
                Latest From Our Blog
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 font-semibold text-sm shrink-0"
              style={{ color: "#2962FF" }}
              data-ocid="blog.view_all_link"
            >
              View All Posts <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="blog.list"
          >
            {blogPreviews.map((post, i) => (
              <Link
                key={post.title}
                to={post.to}
                className="group block rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: "rgba(0,0,0,0.07)" }}
                data-ocid={`blog.item.${i + 1}`}
              >
                <div
                  className="h-2"
                  style={{
                    background: `linear-gradient(90deg,${post.catColor},${post.catColor}88)`,
                  }}
                />
                <div className="p-6">
                  <span
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3"
                    style={{
                      background: `${post.catColor}15`,
                      color: post.catColor,
                    }}
                  >
                    {post.cat}
                  </span>
                  <h3
                    className="font-bold font-display mb-2 leading-snug group-hover:opacity-80 transition-opacity"
                    style={{ color: "#1a1a2e" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span
                    className="inline-flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2"
                    style={{ color: post.catColor }}
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section
        id="faq"
        className="py-24"
        style={{
          background: "linear-gradient(135deg,#f8f6ff,#fef2f8,#f0fffc)",
        }}
        data-ocid="faq.section"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Common questions about our digital marketing services answered
              clearly.
            </p>
          </div>
          <Accordion
            type="single"
            collapsible
            value={openFaq}
            onValueChange={setOpenFaq}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="rounded-2xl border overflow-hidden"
                style={{
                  borderColor: "rgba(0,0,0,0.07)",
                  background: "rgba(255,255,255,0.85)",
                }}
                data-ocid={`faq.item.${i + 1}`}
              >
                <AccordionTrigger
                  className="px-5 py-4 text-left font-semibold hover:no-underline"
                  style={{ color: "#1a1a2e" }}
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────────── */}
      <section
        id="testimonials"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="testimonials.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Client Testimonials
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Real results from businesses in Guntur, Hyderabad, and across
              Andhra Pradesh.
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="testimonials.list"
          >
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: "#fff",
                  borderColor: "rgba(0,0,0,0.07)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star
                      key={`${t.name}-star-${si}`}
                      className="w-4 h-4 fill-current"
                      style={{ color: "#FFC400" }}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} text-white flex items-center justify-center text-sm font-bold shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#1a1a2e" }}
                    >
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ─────────────────────────────────────────────── */}
      <section
        id="cta-banner"
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg,#FF2D8D,#FF7A00,#FFC400)",
        }}
        data-ocid="cta_banner.section"
      >
        {/* Glow blobs */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl opacity-30"
            style={{
              background: "radial-gradient(circle,#FFC400,transparent)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-30"
            style={{
              background: "radial-gradient(circle,#FF2D8D,transparent)",
            }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white mb-4 leading-tight">
            Ready To Grow Your Business?
          </h2>
          <p className="text-lg text-white/85 mb-10 max-w-xl mx-auto">
            Join 20+ businesses in Guntur and Hyderabad already growing with Sri
            Vasundhara Solutions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact-us">
              <button
                type="button"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
                style={{ background: "#ffffff", color: "#FF2D8D" }}
                data-ocid="cta_banner.primary_button"
              >
                Talk To Expert <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/services">
              <button
                type="button"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm border-2 border-white/70 text-white transition-all duration-200 hover:bg-white/15 hover:-translate-y-0.5"
                data-ocid="cta_banner.secondary_button"
              >
                Get Started Today <ChevronRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ───────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-24"
        style={{ background: "#ffffff" }}
        data-ocid="contact.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl md:text-4xl font-extrabold font-display mb-4"
              style={{ color: "#1a1a2e" }}
            >
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Reach out for a free consultation and let us build a strategy to
              grow your business online.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left — Contact details */}
            <div>
              <h3
                className="text-xl font-bold font-display mb-6"
                style={{ color: "#1a1a2e" }}
              >
                Contact Information
              </h3>
              <div className="space-y-5 mb-8">
                <a
                  href="tel:+919398241974"
                  className="flex items-center gap-4 group"
                  data-ocid="contact.phone_link"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:-translate-y-0.5"
                    style={{
                      background: "linear-gradient(135deg,#2962FF,#00C2FF)",
                    }}
                  >
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-semibold" style={{ color: "#1a1a2e" }}>
                      +91 9398241974
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:srivasundharasolutions@gmail.com"
                  className="flex items-center gap-4 group"
                  data-ocid="contact.email_link"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:-translate-y-0.5"
                    style={{
                      background: "linear-gradient(135deg,#FF2D8D,#FF7A00)",
                    }}
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p
                      className="font-semibold text-sm break-all"
                      style={{ color: "#1a1a2e" }}
                    >
                      srivasundharasolutions@gmail.com
                    </p>
                  </div>
                </a>
                <a
                  href="https://wa.me/919398241974?text=Hello%20I%20want%20digital%20marketing%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                  data-ocid="contact.whatsapp_link"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:-translate-y-0.5"
                    style={{
                      background: "linear-gradient(135deg,#4CCB3B,#00C2FF)",
                    }}
                  >
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <p className="font-semibold" style={{ color: "#1a1a2e" }}>
                      Chat With Us
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg,#8A2BE2,#2962FF)",
                    }}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Locations</p>
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#1a1a2e" }}
                    >
                      Gorantla, Guntur, Andhra Pradesh
                    </p>
                    <p className="text-sm text-muted-foreground">
                      KPHB Colony, Hyderabad, Telangana
                    </p>
                  </div>
                </div>
              </div>
              {/* Map placeholder */}
              <div
                className="rounded-2xl overflow-hidden border"
                style={{ borderColor: "rgba(0,0,0,0.08)" }}
                data-ocid="contact.map"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.123!2d80.4377!3d16.3067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDE4JzI0LjEiTiA4MMKwMjYnMTUuNyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sri Vasundhara Solutions Location - Gorantla Guntur"
                />
              </div>
            </div>

            {/* Right — Contact form */}
            <div
              className="rounded-2xl p-8 border"
              style={{
                background: "linear-gradient(135deg,#f8f6ff,#fef2f8)",
                borderColor: "rgba(138,43,226,0.1)",
              }}
            >
              <h3
                className="text-xl font-bold font-display mb-6"
                style={{ color: "#1a1a2e" }}
              >
                Send Us a Message
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
