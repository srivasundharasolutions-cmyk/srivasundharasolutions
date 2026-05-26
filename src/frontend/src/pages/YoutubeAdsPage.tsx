import { Eye, Play, Search, Settings, Users, Zap } from "lucide-react";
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

export default function YoutubeAdsPage() {
  useEffect(() => {
    document.title =
      "YouTube Ads Services for Businesses in India | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Grow your brand with YouTube Ads. Video advertising, audience targeting, and brand storytelling for businesses in Hyderabad and Guntur.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Google Ads Services", href: "/google-ads-services" },
            { label: "YouTube Ads" },
          ]}
        />
      </div>

      <ServiceHero
        title="YouTube Ads Services"
        subtitle="YouTube / Video Ads"
        description="Tell your brand story through video and reach your audience on India's largest video platform with over 460 million monthly active users."
        theme={ADS_THEME}
      />

      <ServiceWhatIs
        heading="What Are YouTube Ads?"
        paragraphs={[
          "YouTube Ads are video advertisements that appear before, during, or alongside YouTube videos. With over 460 million monthly active users in India, YouTube offers unparalleled reach for businesses in Hyderabad and Guntur.",
          "Sri Vasundhara Solutions creates and manages YouTube ad campaigns including skippable in-stream ads, bumper ads, and video discovery ads. We handle audience targeting by demographics, interests, search behavior, and geographic location, ensuring your video reaches the right people at the right moment.",
        ]}
        bullets={[
          {
            icon: <Play className="h-6 w-6" />,
            title: "High Engagement",
            text: "Video content builds emotional connections and is remembered far longer than text or images.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Massive Reach",
            text: "Access over 460 million monthly YouTube users in India across all demographics.",
          },
          {
            icon: <Eye className="h-6 w-6" />,
            title: "Precise Targeting",
            text: "Target by age, gender, interests, search history, and geographic location.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Cost Effective",
            text: "Affordable cost per thousand views compared to traditional television advertising.",
          },
        ]}
        theme={ADS_THEME}
      />

      <IndustryCards theme={ADS_THEME} />

      <BenefitCards theme={ADS_THEME} />

      <ProcessTimeline theme={ADS_THEME} />

      <WhatWeDoCards
        heading="Our YouTube Ads Services"
        items={[
          {
            icon: <Eye className="h-6 w-6" />,
            title: "TrueView Ads",
            description:
              "Skippable video ads that play before or during YouTube content. You only pay when viewers watch 30 seconds or interact.",
          },
          {
            icon: <Play className="h-6 w-6" />,
            title: "Skippable In-Stream Ads",
            description:
              "Full video ads that viewers can skip after 5 seconds. Ideal for storytelling and brand awareness campaigns.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Bumper Ads",
            description:
              "Short 6-second non-skippable ads perfect for quick brand messages and high-frequency recall campaigns.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "Discovery Ads",
            description:
              "Video ads that appear in YouTube search results and related video suggestions alongside a thumbnail.",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Video Campaign Setup",
            description:
              "End-to-end campaign creation including video upload, targeting, bidding strategy, and placement optimization.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Audience Targeting",
            description:
              "Advanced audience segmentation by demographics, interests, custom intent, and remarketing lists.",
          },
        ]}
        theme={ADS_THEME}
      />

      <WhyChooseUs theme={ADS_THEME} />

      <TestimonialCards />

      <ServiceFAQ
        heading="YouTube Ads FAQ"
        items={[
          {
            q: "How much does YouTube advertising cost?",
            a: "YouTube Ads are highly cost-effective. You typically pay per view, and costs vary by targeting and competition. We optimize campaigns to achieve the lowest cost per view and highest engagement for your budget.",
          },
          {
            q: "Do I need a professional video to run YouTube Ads?",
            a: "While professional videos perform better, you can start with simple smartphone videos. We also offer video editing and motion graphics services to create polished ads from your existing content.",
          },
          {
            q: "How do you target the right audience on YouTube?",
            a: "We use Google's advanced targeting options including demographics, interests, search behavior, custom intent audiences, and remarketing lists. This ensures your video reaches people most likely to become customers.",
          },
          {
            q: "What types of businesses benefit from YouTube Ads?",
            a: "YouTube Ads work well for businesses wanting to build brand awareness, demonstrate products visually, or reach a younger demographic. Fashion, food, education, healthcare, and real estate businesses in Hyderabad and Guntur see strong results.",
          },
          {
            q: "How do you measure YouTube Ad performance?",
            a: "We track views, view rate, cost per view, clicks, click-through rate, conversions, and view-through conversions. Brand lift studies can also measure awareness and consideration impact.",
          },
          {
            q: "Can YouTube Ads drive direct sales?",
            a: "Yes. With proper targeting, compelling video content, and optimized landing pages, YouTube Ads can drive direct sales and leads. We set up conversion tracking to measure actual business results.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
