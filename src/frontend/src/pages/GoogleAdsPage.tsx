import {
  BarChart3,
  Monitor,
  Play,
  RefreshCw,
  Search,
  ShoppingCart,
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

export default function GoogleAdsPage() {
  useEffect(() => {
    document.title = "Google Ads & PPC Services in Hyderabad & Guntur | SVS";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "High-ROI Google Ads and PPC services in Hyderabad and Guntur. Expert campaign management for lead generation. Start with a free consultation.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Google Ads Services" },
          ]}
        />
      </div>

      <ServiceHero
        title="Google Ads & PPC Services"
        subtitle="Google Ads / PPC"
        description="High-ROI Google Ads campaigns in Hyderabad and Guntur. Expert PPC management that generates qualified leads and maximizes your advertising return on investment."
        theme={ADS_THEME}
      />

      <ServiceWhatIs
        heading="What Are Google Ads & PPC?"
        paragraphs={[
          "Google Ads is a pay-per-click advertising platform that places your business at the top of Google search results and across millions of partner websites. Unlike organic SEO which takes months, Google Ads delivers immediate visibility and qualified leads from day one.",
          "Sri Vasundhara Solutions manages end-to-end Google Ads campaigns for businesses in Guntur and Hyderabad. From keyword research and ad copywriting to bid management and conversion tracking, we optimize every rupee of your ad spend for maximum return on investment.",
        ]}
        bullets={[
          {
            icon: <Search className="h-6 w-6" />,
            title: "Instant Visibility",
            text: "Appear at the top of Google search results within hours of campaign launch.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable ROI",
            text: "Track every click, conversion, and rupee spent with detailed analytics.",
          },
          {
            icon: <Monitor className="h-6 w-6" />,
            title: "Multi-Platform Reach",
            text: "Run ads on Search, Display, YouTube, and Shopping networks simultaneously.",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Continuous Optimization",
            text: "Daily bid adjustments and A/B testing to improve performance over time.",
          },
        ]}
        theme={ADS_THEME}
      />

      <IndustryCards theme={ADS_THEME} />

      <BenefitCards theme={ADS_THEME} />

      <ProcessTimeline theme={ADS_THEME} />

      <WhatWeDoCards
        heading="Our Google Ads Services"
        items={[
          {
            icon: <Search className="h-6 w-6" />,
            title: "Search Ads",
            description:
              "Appear at the top of Google when prospects actively search for your services. Immediate leads, pay per click.",
            link: "/search-ads",
          },
          {
            icon: <Monitor className="h-6 w-6" />,
            title: "Display Ads",
            description:
              "Reach millions with visually compelling banner ads across the Google Display Network and remarketing.",
            link: "/display-ads",
          },
          {
            icon: <Play className="h-6 w-6" />,
            title: "YouTube Ads",
            description:
              "Tell your brand story through video and reach your audience on India's largest video platform.",
            link: "/youtube-ads",
          },
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "Shopping Ads",
            description:
              "Showcase your products directly in Google search results with images, prices, and ratings.",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Remarketing Ads",
            description:
              "Re-engage past website visitors with targeted ads that bring them back to complete a purchase.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Conversion Tracking",
            description:
              "Set up advanced tracking to measure phone calls, form submissions, and sales from every campaign.",
          },
        ]}
        theme={ADS_THEME}
      />

      <WhyChooseUs theme={ADS_THEME} />

      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How much budget do I need for Google Ads?",
            a: "For small businesses in Guntur and Hyderabad, we recommend starting with a modest monthly budget. The right budget depends on your industry, competition, and lead generation goals. We'll advise on the optimal spend during your free consultation.",
          },
          {
            q: "How soon will I see results with Google Ads?",
            a: "Google Ads shows results within 24 to 48 hours of campaign launch. You'll start seeing clicks and leads immediately, unlike SEO which takes months. This makes Google Ads ideal for businesses needing quick lead generation.",
          },
          {
            q: "Do you manage Google Ads for small businesses?",
            a: "Yes. We specialize in Google Ads management for small and medium businesses in Hyderabad, Guntur, and across India. Our PPC campaigns are designed to maximize ROI for businesses with limited budgets.",
          },
          {
            q: "What is included in your Google Ads management service?",
            a: "Our service includes campaign setup and strategy, keyword research, ad copywriting, bid management, A/B testing, landing page recommendations, conversion tracking, and detailed monthly reporting with transparent performance data.",
          },
          {
            q: "Can I run Google Ads and SEO together?",
            a: "Absolutely. Google Ads and SEO work best together. Ads provide immediate traffic while SEO builds long-term organic visibility. We offer combined packages for maximum results.",
          },
          {
            q: "How do you measure Google Ads success?",
            a: "We track key metrics including click-through rate, cost per click, conversion rate, cost per lead, and return on ad spend. You receive detailed monthly reports with actionable insights.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
