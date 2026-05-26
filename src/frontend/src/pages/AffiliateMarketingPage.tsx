import {
  BarChart3,
  Globe,
  Link2,
  Settings,
  Share2,
  ShoppingCart,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

import type { ServiceTheme } from "../components/ServicePageComponents";

const AFFILIATE_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
  heroGradient:
    "linear-gradient(135deg, #F0F4FF 0%, #F5F5F5 50%, #F0F4FF 100%)",
  accentColor: "#2962FF",
  iconBgClass: "bg-[#2962FF]/10",
} as const as ServiceTheme;

export default function AffiliateMarketingPage() {
  useEffect(() => {
    document.title =
      "Affiliate Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Affiliate marketing services in Guntur and Hyderabad. Affiliate program setup, partner network management, commission structures, and performance tracking for scalable revenue growth.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Affiliate Marketing" },
          ]}
        />
      </div>

      <ServiceHero
        title="Affiliate Marketing Services"
        subtitle="Affiliate Marketing"
        description="Scale your sales with a performance-based affiliate marketing program. We build, manage, and optimise affiliate networks that drive revenue growth without upfront advertising costs for businesses in Guntur and Hyderabad."
        theme={AFFILIATE_THEME}
      />

      <ServiceWhatIs
        heading="What Is Affiliate Marketing?"
        paragraphs={[
          "Affiliate marketing is a performance-based model where you pay partners (affiliates) only when they successfully drive a sale, lead, or action. It's one of the most cost-efficient digital marketing channels since you only pay for results — not impressions or clicks.",
          "At Sri Vasundhara Solutions, our affiliate marketing services in Guntur and Hyderabad help businesses build profitable affiliate programs, recruit quality partners, set up tracking infrastructure, and manage ongoing affiliate relationships for scalable, low-risk revenue growth.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Pay for Results Only",
            text: "Affiliate marketing is 100% performance-based — you only pay commissions when affiliates successfully generate sales or leads.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Scale Your Sales Force",
            text: "Build an army of partners promoting your products 24/7 without the fixed costs of a traditional sales team.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Extended Market Reach",
            text: "Leverage affiliates' existing audiences, content channels, and traffic to reach new markets cost-effectively.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Trackable ROI",
            text: "Every affiliate click, conversion, and commission is precisely tracked for complete ROI visibility and optimisation.",
          },
        ]}
        theme={AFFILIATE_THEME}
      />

      <IndustryCards theme={AFFILIATE_THEME} />
      <BenefitCards theme={AFFILIATE_THEME} />
      <ProcessTimeline theme={AFFILIATE_THEME} />

      <WhatWeDoCards
        heading="Our Affiliate Marketing Services"
        items={[
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Affiliate Program Setup",
            description:
              "Complete affiliate program creation including platform selection, commission structure design, and tracking setup.",
            link: "/services/affiliate-marketing",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Partner Recruitment",
            description:
              "Identify and recruit high-quality affiliates — bloggers, content creators, comparison sites, and niche publishers.",
            link: "/services/affiliate-marketing",
          },
          {
            icon: <Link2 className="h-6 w-6" />,
            title: "Tracking & Attribution",
            description:
              "Set up robust tracking systems to accurately attribute sales, prevent fraud, and ensure fair commission payments.",
            link: "/services/affiliate-marketing",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Commission Structure Design",
            description:
              "Design competitive commission models — flat fee, percentage, tiered, or recurring — to attract and retain top affiliates.",
            link: "/services/affiliate-marketing",
          },
          {
            icon: <Share2 className="h-6 w-6" />,
            title: "Affiliate Network Management",
            description:
              "Ongoing relationship management, performance monitoring, communication, and optimisation for your affiliate network.",
            link: "/services/affiliate-marketing",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Performance Optimisation",
            description:
              "Identify top-performing affiliates, optimise landing pages, and improve conversion rates to maximise affiliate revenue.",
            link: "/services/affiliate-marketing",
          },
        ]}
        theme={AFFILIATE_THEME}
      />

      <WhyChooseUs theme={AFFILIATE_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How does affiliate marketing differ from influencer marketing?",
            a: "Affiliate marketing is purely performance-based — affiliates earn commissions only on sales or leads generated. Influencer marketing typically involves upfront fees for content creation and promotion regardless of conversion results. Affiliate marketing is lower risk as you only pay for outcomes.",
          },
          {
            q: "What commission rates should I offer affiliates?",
            a: "Commission rates vary by industry. E-commerce typically offers 5-15% per sale. Digital products and SaaS can offer 20-50%. Services commonly offer flat fees of ₹500-₹5,000 per lead or sale. We help you design competitive rates that attract quality affiliates while maintaining healthy margins.",
          },
          {
            q: "How long does it take to build a successful affiliate program?",
            a: "Building an effective affiliate program takes 3-6 months to gain momentum. The first month focuses on program setup and recruitment, months 2-3 on activating affiliates, and months 4-6 on optimisation and scaling. Revenue typically grows exponentially once a critical mass of active affiliates is established.",
          },
          {
            q: "How do you prevent affiliate fraud?",
            a: "We implement multi-layer fraud prevention: unique tracking links per affiliate, cookie-based attribution, IP monitoring, conversion validation rules, and regular audit of affiliate traffic quality. Suspicious activity is flagged and investigated before commissions are paid.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for affiliate marketing?",
            a: "We have experience building and managing affiliate programs for businesses across various industries. Our transparent tracking, fair commission structures, and proactive partner management create sustainable affiliate revenues. We focus on quality over quantity to build programs with genuinely motivated partners.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
