import {
  BarChart3,
  Globe,
  Search,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SEO_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

export default function KeywordResearchPage() {
  useEffect(() => {
    document.title =
      "Keyword Research Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional keyword research services in Guntur and Hyderabad. Search volume analysis, intent mapping, and long-tail keyword strategies to drive targeted organic traffic.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Search Volume Analysis",
      description:
        "Data-driven evaluation of monthly search volumes to prioritise keywords with the highest traffic potential.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Keyword Gap Analysis",
      description:
        "Identify keywords your competitors rank for that you do not — turning their strengths into your opportunities.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Long-Tail Keyword Strategy",
      description:
        "Discover low-competition, high-intent phrases that attract ready-to-buy visitors to your pages.",
      link: "/contact-us",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Intent Mapping",
      description:
        "Classify every keyword by informational, navigational, or transactional intent so content targets the right stage of the buyer journey.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Seasonal & Trending Keywords",
      description:
        "Capitalise on seasonal demand spikes and trending topics relevant to your industry in Guntur and Hyderabad.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Keyword Reporting & Mapping",
      description:
        "A structured keyword map assigning target keywords to specific pages for a coherent, conflict-free SEO architecture.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Why is keyword research important for SEO?",
      a: "Keyword research is the foundation of every SEO campaign. Without knowing what your potential customers are actually searching for, you cannot create the right content or target the right pages.",
    },
    {
      q: "What tools do you use for keyword research?",
      a: "We use a combination of Ahrefs, SEMrush, Google Keyword Planner, and Google Search Console to deliver the most accurate and up-to-date keyword data for your industry.",
    },
    {
      q: "How many keywords will I receive?",
      a: "Depending on your package, we deliver between 100 and 500+ carefully curated keywords, each annotated with search volume, keyword difficulty, CPC, and intent classification.",
    },
    {
      q: "Do you provide local keyword research for Guntur and Hyderabad?",
      a: "Yes. We specialise in geo-targeted keyword research, uncovering high-value local search terms that attract customers specifically searching for businesses in your city.",
    },
    {
      q: "How often should keyword research be updated?",
      a: "We recommend refreshing your keyword strategy every 3–6 months to capture new search trends, seasonal shifts, and changes in competitor targeting.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SEO_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "SEO Services", href: "/seo-services" },
              { label: "Keyword Research" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Keyword Research Services"
        subtitle="Keyword Research"
        description="Find the exact search terms your customers use with professional keyword research — search volume analysis, intent mapping, and long-tail strategies for Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is Keyword Research?"
        paragraphs={[
          "Keyword research is the process of discovering what terms and phrases your target customers type into search engines. It shapes your entire SEO and content strategy — from blog posts to product pages.",
          "Our keyword research service provides Guntur and Hyderabad businesses with a data-backed list of high-value keywords mapped to every stage of the buyer journey.",
        ]}
        bullets={[
          {
            icon: <Search className="h-6 w-6" />,
            title: "Volume & Difficulty",
            text: "Balance high search volume with achievable keyword difficulty scores.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Buyer Intent",
            text: "Target keywords that signal purchase readiness, not just curiosity.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Local Focus",
            text: "Geo-specific terms that attract customers in your exact service area.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Competitor Gaps",
            text: "Identify keywords your rivals rank for so you can outrank them.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our Keyword Research Services"
        items={whatWeDoItems}
        theme={SEO_THEME}
      />
      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />
      <ServiceFAQ heading="Frequently Asked Questions" items={faqItems} />
      <ServiceCTA />
    </div>
  );
}
