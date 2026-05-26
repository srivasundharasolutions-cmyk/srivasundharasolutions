import {
  Building2,
  CheckCircle,
  ClipboardList,
  Database,
  Globe,
  Layout,
  Mail,
  MousePointerClick,
  Search,
  Share2,
  Shield,
  Star,
  Target,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  ADS_THEME,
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

const leadGenWhatWeDo = [
  {
    icon: <Layout className="h-6 w-6" />,
    title: "Landing Page Optimization",
    description:
      "Design and optimize high-converting landing pages tailored to your audience, with clear CTAs, fast load times, and mobile responsiveness.",
  },
  {
    icon: <ClipboardList className="h-6 w-6" />,
    title: "Lead Capture Forms",
    description:
      "Create optimized lead capture forms that reduce friction and increase conversion rates across all your digital channels.",
  },
  {
    icon: <MousePointerClick className="h-6 w-6" />,
    title: "PPC Lead Campaigns",
    description:
      "Run targeted Google Ads and PPC campaigns designed specifically for lead generation with optimized bidding and audience targeting.",
  },
  {
    icon: <Share2 className="h-6 w-6" />,
    title: "Social Media Lead Ads",
    description:
      "Leverage Facebook and Instagram lead ads to collect inquiries directly within the platform without users leaving the app.",
  },
  {
    icon: <Mail className="h-6 w-6" />,
    title: "Email Lead Nurturing",
    description:
      "Build automated email sequences that nurture leads from first contact to final conversion with personalized messaging.",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "CRM Integration",
    description:
      "Seamlessly integrate leads into your CRM system for efficient tracking, follow-up, and sales pipeline management.",
  },
];

const leadGenFAQ = [
  {
    q: "How soon can I expect leads from your campaigns?",
    a: "Google Ads campaigns typically generate leads within 24 to 48 hours of launch. SEO-driven leads begin appearing within 3 to 4 months. We recommend combining both strategies for immediate and long-term results.",
  },
  {
    q: "Do you guarantee a specific number of leads?",
    a: "We cannot guarantee specific lead numbers as results depend on industry, budget, and competition. What we guarantee is transparent reporting, continuous optimization, and best-practice execution to maximize your lead volume.",
  },
  {
    q: "What industries do you serve for lead generation?",
    a: "We serve a wide range of industries including real estate, healthcare, education, retail, hospitality, and professional services in Guntur, Hyderabad, and across Andhra Pradesh.",
  },
  {
    q: "What is the cost per lead for your services?",
    a: "Cost per lead varies by industry and channel. PPC leads typically cost more upfront but deliver faster results. SEO leads have lower long-term costs. We optimize continuously to reduce your cost per lead over time.",
  },
  {
    q: "How do you qualify the leads you generate?",
    a: "We use targeted keywords, audience segmentation, and optimized landing pages to attract high-intent prospects. We also set up lead scoring and qualification frameworks to ensure you receive quality inquiries.",
  },
  {
    q: "Can you integrate leads with my existing CRM?",
    a: "Yes, we can integrate leads with most popular CRM systems including HubSpot, Zoho, Salesforce, and others. We also provide custom integration solutions based on your requirements.",
  },
];

export default function LeadGenerationPage() {
  useEffect(() => {
    document.title =
      "Lead Generation Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Consistent, qualified lead generation in Guntur and Hyderabad. SEO, Google Ads, and social media campaigns designed to grow your business.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Lead Generation" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Lead Generation Services"
        subtitle="Lead Generation"
        description="Drive a consistent stream of qualified prospects through proven digital strategies built for businesses in Guntur and Hyderabad."
        theme={ADS_THEME}
      />

      <ServiceWhatIs
        heading="What Is Lead Generation?"
        paragraphs={[
          "Lead generation is the process of attracting potential customers and converting their interest into actionable inquiries. As a trusted digital marketing agency in Guntur, Sri Vasundhara Solutions combines SEO, Google Ads, social media, and optimized landing pages to build a reliable pipeline of prospects for your business.",
          "Our lead generation strategies for Hyderabad and Guntur are designed to deliver measurable results, not just traffic, but genuine business opportunities. We track every lead source, refine what works, and eliminate what does not, ensuring your marketing budget delivers the highest possible return.",
        ]}
        bullets={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Targeted Campaigns",
            text: "Reach prospects actively searching for your services with precision targeting across multiple channels.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Qualified Prospects",
            text: "Attract high-intent leads who are ready to engage with your business and convert into customers.",
          },
          {
            icon: <CheckCircle className="h-6 w-6" />,
            title: "Measurable Results",
            text: "Track every lead source, cost per lead, and conversion rate with transparent reporting dashboards.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Multi-Channel Reach",
            text: "Combine SEO, PPC, and social media to reach prospects across all digital touchpoints.",
          },
        ]}
        theme={ADS_THEME}
      />

      <IndustryCards theme={ADS_THEME} />

      <BenefitCards theme={ADS_THEME} />

      <ProcessTimeline theme={ADS_THEME} />

      <WhatWeDoCards
        heading="Our Lead Generation Services"
        items={leadGenWhatWeDo}
        theme={ADS_THEME}
      />

      <WhyChooseUs theme={ADS_THEME} />

      <TestimonialCards />

      <ServiceFAQ heading="Frequently Asked Questions" items={leadGenFAQ} />

      <ServiceCTA
        heading="Ready To Grow Your Business Pipeline?"
        subtext="Book a free consultation to discover how we can generate consistent, qualified leads for your business in Guntur and Hyderabad."
      />
    </div>
  );
}
