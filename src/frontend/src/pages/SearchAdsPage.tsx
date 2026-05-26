import {
  BarChart3,
  DollarSign,
  FileText,
  Globe,
  Star,
  Target,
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

export default function SearchAdsPage() {
  useEffect(() => {
    document.title =
      "Google Search Ads Services in Hyderabad & Guntur | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Drive immediate leads with targeted Google Search Ads in Hyderabad and Guntur. Expert PPC campaign management for maximum ROI.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Google Ads Services", href: "/google-ads-services" },
            { label: "Search Ads" },
          ]}
        />
      </div>

      <ServiceHero
        title="Google Search Ads Services"
        subtitle="Search Ads / PPC"
        description="Appear at the top of Google search results instantly and generate qualified leads from customers actively searching for your services in Hyderabad and Guntur."
        theme={ADS_THEME}
      />

      <ServiceWhatIs
        heading="What Are Google Search Ads?"
        paragraphs={[
          "Google Search Ads are pay-per-click advertisements that appear at the top of Google search results when users search for specific keywords. Unlike SEO which takes months to deliver results, Search Ads provide immediate visibility the moment your campaign goes live.",
          "Sri Vasundhara Solutions manages Search Ad campaigns for businesses in Hyderabad and Guntur with a focus on keyword targeting, compelling ad copy, optimized landing pages, and continuous bid management. Every rupee of your ad spend is tracked and optimized for the lowest possible cost-per-lead.",
        ]}
        bullets={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Keyword Targeting",
            text: "Reach users actively searching for your exact products and services.",
          },
          {
            icon: <DollarSign className="h-6 w-6" />,
            title: "Pay Per Click",
            text: "Only pay when someone clicks your ad. No wasted budget on impressions.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Instant Analytics",
            text: "See clicks, conversions, and ROI in real-time from day one.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Local Targeting",
            text: "Focus your budget on Guntur, Hyderabad, or any specific geographic area.",
          },
        ]}
        theme={ADS_THEME}
      />

      <IndustryCards theme={ADS_THEME} />

      <BenefitCards theme={ADS_THEME} />

      <ProcessTimeline theme={ADS_THEME} />

      <WhatWeDoCards
        heading="Our Search Ads Expertise"
        items={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Keyword Targeting",
            description:
              "Identify high-intent keywords your customers use and build campaigns around them.",
          },
          {
            icon: <FileText className="h-6 w-6" />,
            title: "Ad Copy Creation",
            description:
              "Write compelling headlines and descriptions that drive clicks and conversions.",
          },
          {
            icon: <DollarSign className="h-6 w-6" />,
            title: "Bid Management",
            description:
              "Optimize bids daily to maximize clicks while keeping cost-per-lead low.",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Quality Score Optimization",
            description:
              "Improve ad relevance and landing page experience to lower costs and increase positions.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Landing Page Optimization",
            description:
              "Design and optimize landing pages that convert visitors into leads and customers.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Conversion Tracking",
            description:
              "Set up detailed tracking to measure calls, forms, and sales from every campaign.",
          },
        ]}
        theme={ADS_THEME}
      />

      <WhyChooseUs theme={ADS_THEME} />

      <TestimonialCards />

      <ServiceFAQ
        heading="Search Ads FAQ"
        items={[
          {
            q: "How quickly do Search Ads generate leads?",
            a: "Search Ads start generating clicks and leads within 24 to 48 hours of launch. Unlike SEO, there is no waiting period. Your ads appear at the top of Google immediately.",
          },
          {
            q: "What is the minimum budget for Search Ads?",
            a: "We work with budgets starting from a few thousand rupees per month. The ideal budget depends on your industry competition and lead volume goals. We recommend a budget during your free consultation.",
          },
          {
            q: "How do you choose keywords for my campaign?",
            a: "We use advanced keyword research tools to find high-intent, low-competition keywords relevant to your business. We focus on terms that indicate buying intent, not just general searches.",
          },
          {
            q: "Can I target only Guntur or Hyderabad?",
            a: "Yes. We can set geographic targeting to specific cities, districts, or even radius targeting around your business location. This ensures your budget is spent only on local prospects.",
          },
          {
            q: "What makes your Search Ads management different?",
            a: "We combine data-driven keyword research, persuasive ad copy, optimized landing pages, and daily bid management. Our focus is on lowering your cost-per-lead while increasing conversion volume.",
          },
          {
            q: "Do you provide monthly reports?",
            a: "Yes. Every client receives a detailed monthly report showing clicks, impressions, conversions, cost-per-click, and return on ad spend. We also schedule review calls to discuss strategy.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
