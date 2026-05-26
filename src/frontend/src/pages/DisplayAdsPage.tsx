import {
  BarChart3,
  Monitor,
  Palette,
  RefreshCw,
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

export default function DisplayAdsPage() {
  useEffect(() => {
    document.title =
      "Display Advertising Services in Hyderabad & Guntur | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Reach millions with Google Display Ads in Hyderabad and Guntur. Banner ads, remarketing, and brand awareness campaigns that convert.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Google Ads Services", href: "/google-ads-services" },
            { label: "Display Ads" },
          ]}
        />
      </div>

      <ServiceHero
        title="Display Advertising Services"
        subtitle="Display Ads / GDN"
        description="Build brand awareness and re-engage past visitors with visually compelling banner ads across the Google Display Network reaching millions of users."
        theme={ADS_THEME}
      />

      <ServiceWhatIs
        heading="What Are Display Ads?"
        paragraphs={[
          "Google Display Ads are visual banner advertisements shown across millions of websites, apps, and Google-owned properties such as Gmail and YouTube. The Google Display Network reaches over 90 percent of internet users globally, making it one of the most powerful platforms for brand awareness.",
          "Sri Vasundhara Solutions designs and manages Display Ad campaigns for businesses in Hyderabad and Guntur with a focus on audience targeting, creative design, and remarketing. We bring back website visitors who did not convert on their first visit, maximizing your marketing ROI.",
        ]}
        bullets={[
          {
            icon: <Users className="h-6 w-6" />,
            title: "Massive Reach",
            text: "Access over 90 percent of global internet users across 2 million plus websites and apps.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Visual Impact",
            text: "Eye-catching banner and responsive ads that capture attention and build brand recall.",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Smart Remarketing",
            text: "Re-engage past visitors with personalized ads based on their browsing behavior.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Cost Efficient",
            text: "Lower cost per impression than traditional advertising with precise targeting controls.",
          },
        ]}
        theme={ADS_THEME}
      />

      <IndustryCards theme={ADS_THEME} />

      <BenefitCards theme={ADS_THEME} />

      <ProcessTimeline theme={ADS_THEME} />

      <WhatWeDoCards
        heading="Our Display Ads Services"
        items={[
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Banner Ad Design",
            description:
              "Create visually stunning banner ads in multiple sizes that match your brand and capture attention.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Audience Targeting",
            description:
              "Target users by demographics, interests, behaviors, and custom intent audiences.",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Remarketing Campaigns",
            description:
              "Bring back past website visitors with personalized ads that remind them of your offerings.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Contextual Targeting",
            description:
              "Place ads on websites and pages relevant to your products and services for higher engagement.",
          },
          {
            icon: <Monitor className="h-6 w-6" />,
            title: "Responsive Display Ads",
            description:
              "Use Google's responsive ads that automatically adjust size and format for any placement.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Performance Analysis",
            description:
              "Detailed reporting on impressions, clicks, conversions, and view-through attribution.",
          },
        ]}
        theme={ADS_THEME}
      />

      <WhyChooseUs theme={ADS_THEME} />

      <TestimonialCards />

      <ServiceFAQ
        heading="Display Ads FAQ"
        items={[
          {
            q: "What is the Google Display Network?",
            a: "The Google Display Network is a collection of over 2 million websites, apps, and Google properties where your display ads can appear. It reaches over 90 percent of global internet users.",
          },
          {
            q: "How do remarketing ads work?",
            a: "Remarketing shows targeted ads to people who previously visited your website but did not convert. This keeps your brand visible and encourages them to return and complete a purchase or inquiry.",
          },
          {
            q: "Are Display Ads good for small businesses?",
            a: "Yes. Display Ads are cost-effective for brand awareness and work well with smaller budgets. You pay per thousand impressions or per click, and targeting ensures your budget reaches the right audience.",
          },
          {
            q: "What ad sizes do you create?",
            a: "We design ads in all standard Google Display sizes including leaderboard, skyscraper, rectangle, and square formats. We also create responsive ads that adapt automatically.",
          },
          {
            q: "How do you measure Display Ad success?",
            a: "We track impressions, clicks, click-through rate, conversions, view-through conversions, and cost per acquisition. Brand lift and reach metrics are also monitored for awareness campaigns.",
          },
          {
            q: "Can Display Ads work with Search Ads?",
            a: "Absolutely. Display Ads complement Search Ads perfectly. While Search captures active intent, Display builds awareness and remarkets to past visitors. Together they create a complete funnel.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
