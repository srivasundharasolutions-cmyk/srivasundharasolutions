import {
  BarChart3,
  Globe,
  Layers,
  RefreshCw,
  Settings,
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

const RETARGETING_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
  heroGradient:
    "linear-gradient(135deg, #F0F4FF 0%, #F5F5F5 50%, #F0F4FF 100%)",
  accentColor: "#2962FF",
  iconBgClass: "bg-[#2962FF]/10",
} as const as ServiceTheme;

export default function RetargetingAdsPage() {
  useEffect(() => {
    document.title =
      "Retargeting Ads Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Retargeting ads services in Guntur and Hyderabad. Pixel tracking, remarketing lists, custom audiences, and RLSA campaigns that win back lost visitors and boost conversion rates.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Retargeting Ads" },
          ]}
        />
      </div>

      <ServiceHero
        title="Retargeting Ads Services"
        subtitle="Retargeting & Remarketing"
        description="Re-engage visitors who left your website without converting. Our retargeting ad services in Guntur and Hyderabad use pixel tracking and custom audiences to bring back lost prospects and dramatically increase your conversion rates."
        theme={RETARGETING_THEME}
      />

      <ServiceWhatIs
        heading="What Are Retargeting Ads?"
        paragraphs={[
          "Retargeting (also called remarketing) shows targeted ads to people who have previously visited your website but didn't convert. Since 97% of first-time visitors leave without taking action, retargeting gives you a second chance to convert them — and people who see retargeted ads are 70% more likely to convert.",
          "At Sri Vasundhara Solutions, our retargeting ad services in Guntur and Hyderabad set up pixel tracking, build segmented remarketing audiences, and run retargeting campaigns across Google Display Network, Facebook, Instagram, and YouTube to maximise your advertising ROI.",
        ]}
        bullets={[
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Win Back Lost Visitors",
            text: "97% of website visitors leave without converting. Retargeting gives you multiple chances to turn them into customers.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Highly Qualified Audiences",
            text: "Target people who already know your brand — they're 70% more likely to convert than cold audiences.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Lower Cost Per Conversion",
            text: "Retargeting delivers lower CPCs and higher conversion rates than prospecting campaigns, maximising ad spend efficiency.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Cross-Platform Reach",
            text: "Follow your prospects across Google, Facebook, Instagram, YouTube, and thousands of websites for persistent brand recall.",
          },
        ]}
        theme={RETARGETING_THEME}
      />

      <IndustryCards theme={RETARGETING_THEME} />
      <BenefitCards theme={RETARGETING_THEME} />
      <ProcessTimeline theme={RETARGETING_THEME} />

      <WhatWeDoCards
        heading="Our Retargeting Ad Services"
        items={[
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Pixel Installation & Tracking",
            description:
              "Install and configure Google Ads, Facebook Pixel, and other tracking pixels to build precise remarketing audiences.",
            link: "/services/retargeting-ads",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Custom Audience Building",
            description:
              "Segment visitors by page viewed, time on site, cart abandonment, and purchase history for hyper-targeted campaigns.",
            link: "/services/retargeting-ads",
          },
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "Dynamic Retargeting",
            description:
              "Show personalised ads featuring the exact products or services prospects viewed on your website for maximum relevance.",
            link: "/services/retargeting-ads",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "RLSA Campaigns",
            description:
              "Remarketing Lists for Search Ads — adjust Google search bids for people who've previously visited your website.",
            link: "/services/retargeting-ads",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Cross-Platform Remarketing",
            description:
              "Coordinate retargeting across Google Display, YouTube, Facebook, and Instagram for consistent multi-touch campaigns.",
            link: "/services/retargeting-ads",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Conversion Optimisation",
            description:
              "A/B test ad creatives, landing pages, and audience segments to continuously lower cost-per-conversion.",
            link: "/services/retargeting-ads",
          },
        ]}
        theme={RETARGETING_THEME}
      />

      <WhyChooseUs theme={RETARGETING_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How does retargeting work technically?",
            a: "Retargeting works by placing a small piece of code (a pixel) on your website. When someone visits, the pixel drops a cookie in their browser. Ad platforms then identify these users as they browse other websites and show them your targeted ads, keeping your brand top-of-mind after they leave.",
          },
          {
            q: "What is the difference between retargeting and remarketing?",
            a: "The terms are largely interchangeable. 'Retargeting' typically refers to display ads shown to previous website visitors via cookie tracking. 'Remarketing' in Google's terminology also includes email-based campaigns targeting past customers. We handle both forms as part of a complete re-engagement strategy.",
          },
          {
            q: "How long should my retargeting window be?",
            a: "Retargeting windows typically range from 7 to 90 days depending on your sales cycle. Short cycles (e.g., restaurants, retail) benefit from 7-14 day windows. Longer B2B or high-consideration purchases (real estate, education) may warrant 60-90 day windows to stay visible throughout the decision process.",
          },
          {
            q: "Does retargeting feel intrusive to users?",
            a: "When done correctly with frequency caps and relevant ad content, retargeting is welcomed — users see ads for products they've already expressed interest in. We set frequency caps (typically 3-7 impressions per user per day) to prevent ad fatigue and negative brand associations.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for retargeting ads?",
            a: "We set up comprehensive pixel tracking, build intelligently segmented audiences, and manage retargeting campaigns across all major platforms. Our data-driven approach consistently delivers lower cost-per-conversion than prospecting campaigns, with clear ROI reporting for businesses in Guntur and Hyderabad.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
