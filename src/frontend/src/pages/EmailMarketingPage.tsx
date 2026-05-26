import {
  BarChart3,
  Bell,
  Globe,
  Mail,
  RefreshCw,
  Settings,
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

const EMAIL_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
  heroGradient:
    "linear-gradient(135deg, #F0F4FF 0%, #F5F5F5 50%, #F0F4FF 100%)",
  accentColor: "#2962FF",
  iconBgClass: "bg-[#2962FF]/10",
} as const as ServiceTheme;

export default function EmailMarketingPage() {
  useEffect(() => {
    document.title =
      "Email Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional email marketing services in Guntur and Hyderabad. Email campaigns, drip automation, newsletters, and segmentation that deliver measurable ROI.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Email Marketing" },
          ]}
        />
      </div>

      <ServiceHero
        title="Email Marketing Services"
        subtitle="Email Marketing"
        description="Reach your customers directly with personalised email campaigns that drive opens, clicks, and conversions. Professional email marketing services in Guntur and Hyderabad with proven ROI."
        theme={EMAIL_THEME}
      />

      <ServiceWhatIs
        heading="What Is Email Marketing?"
        paragraphs={[
          "Email marketing is the most cost-effective digital marketing channel, delivering an average ROI of ₹3,600 for every ₹100 spent. It allows you to send targeted, personalised messages directly to your customers' inboxes at scale.",
          "At Sri Vasundhara Solutions, our email marketing services in Guntur and Hyderabad cover everything from campaign strategy and copywriting to automation setup and analytics. We help you build relationships, nurture leads, and increase customer lifetime value.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "High ROI Channel",
            text: "Email delivers 4200% average ROI — the highest return on investment of any digital marketing channel.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Precise Targeting",
            text: "Segment your audience by behaviour, location, and preferences to send the right message to the right person.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Marketing Automation",
            text: "Set up automated drip sequences that nurture leads on autopilot, from welcome series to cart abandonment.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Results",
            text: "Track open rates, click-through rates, conversions, and revenue generated from every single campaign.",
          },
        ]}
        theme={EMAIL_THEME}
      />

      <IndustryCards theme={EMAIL_THEME} />
      <BenefitCards theme={EMAIL_THEME} />
      <ProcessTimeline theme={EMAIL_THEME} />

      <WhatWeDoCards
        heading="Our Email Marketing Services"
        items={[
          {
            icon: <Mail className="h-6 w-6" />,
            title: "Email Campaign Management",
            description:
              "End-to-end campaign management including strategy, copywriting, design, sending, and performance analysis.",
            link: "/services/email-marketing",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Marketing Automation",
            description:
              "Welcome series, drip campaigns, cart abandonment, and behaviour-triggered email sequences.",
            link: "/services/email-marketing",
          },
          {
            icon: <Bell className="h-6 w-6" />,
            title: "Newsletter Creation",
            description:
              "Regular branded newsletters that keep your audience engaged and drive repeat traffic to your website.",
            link: "/services/email-marketing",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "List Segmentation",
            description:
              "Segment your email list by demographics, purchase history, and engagement for higher relevance and response rates.",
            link: "/services/email-marketing",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Drip Campaigns",
            description:
              "Multi-step nurture sequences that guide prospects from awareness to purchase with perfectly timed messages.",
            link: "/services/email-marketing",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "A/B Testing",
            description:
              "Test subject lines, content, and CTAs to continuously improve open rates and conversion performance.",
            link: "/services/email-marketing",
          },
        ]}
        theme={EMAIL_THEME}
      />

      <WhyChooseUs theme={EMAIL_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "What is the average ROI of email marketing?",
            a: "Email marketing delivers an average ROI of 4200% — for every ₹100 spent, businesses earn back ₹4,200 on average. It consistently outperforms social media, SEO, and paid advertising in terms of return on investment.",
          },
          {
            q: "How do you grow an email list?",
            a: "We grow your email list through lead magnets (free guides, discounts, webinars), website opt-in forms, social media promotion, landing page campaigns, and referral programs — all with GDPR and CAN-SPAM compliant practices.",
          },
          {
            q: "What email platforms do you work with?",
            a: "We work with all major email marketing platforms including Mailchimp, Klaviyo, Brevo (Sendinblue), ConvertKit, ActiveCampaign, HubSpot, and others depending on your business size and requirements.",
          },
          {
            q: "How often should I send marketing emails?",
            a: "The optimal frequency depends on your audience and business type. For most businesses, 1-4 emails per month maintains engagement without causing unsubscribes. E-commerce businesses may benefit from higher frequency during promotions.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for email marketing?",
            a: "We combine data-driven strategy with persuasive copywriting to build email programs that deliver measurable results. Our transparent reporting shows exactly what's working, and we continuously optimise for better open rates, click rates, and conversions.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
