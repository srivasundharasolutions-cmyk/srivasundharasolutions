import {
  BarChart3,
  Camera,
  Globe,
  Heart,
  Star,
  Target,
  TrendingUp,
  Users,
  Video,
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

const INFLUENCER_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
  heroGradient:
    "linear-gradient(135deg, #FFF0F5 0%, #F5F5F5 50%, #FFF0F5 100%)",
  accentColor: "#FF2D8D",
  iconBgClass: "bg-[#FF2D8D]/10",
} as const as ServiceTheme;

export default function InfluencerMarketingPage() {
  useEffect(() => {
    document.title =
      "Influencer Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Influencer marketing services in Guntur and Hyderabad. Micro and macro influencer campaigns, brand collaborations, and content creator partnerships that build brand awareness and drive sales.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Influencer Marketing" },
          ]}
        />
      </div>

      <ServiceHero
        title="Influencer Marketing Services"
        subtitle="Influencer Marketing"
        description="Amplify your brand through authentic influencer partnerships. From micro-influencers to macro campaigns, we connect your business with the right content creators in Guntur, Hyderabad, and across India."
        theme={INFLUENCER_THEME}
      />

      <ServiceWhatIs
        heading="What Is Influencer Marketing?"
        paragraphs={[
          "Influencer marketing leverages the trust and reach of social media content creators to promote your brand to highly engaged, targeted audiences. Unlike traditional advertising, influencer content feels authentic and personal — driving 11x higher ROI than banner ads.",
          "At Sri Vasundhara Solutions, our influencer marketing services in Guntur and Hyderabad identify the right influencers for your brand, manage campaigns end-to-end, and track performance with detailed analytics. We work with nano, micro, and macro influencers across Instagram, YouTube, and other platforms.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "11x Higher ROI",
            text: "Influencer campaigns deliver 11x better ROI than traditional digital advertising with more authentic audience connections.",
          },
          {
            icon: <Heart className="h-6 w-6" />,
            title: "Authentic Trust",
            text: "Consumers trust influencer recommendations 92% more than traditional brand advertising messages.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Precise Audience Reach",
            text: "Target specific demographics, niches, and geographies with influencers whose followers match your ideal customer profile.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Brand Awareness Boost",
            text: "Rapidly build brand recognition in new markets through influencers' established and loyal follower bases.",
          },
        ]}
        theme={INFLUENCER_THEME}
      />

      <IndustryCards theme={INFLUENCER_THEME} />
      <BenefitCards theme={INFLUENCER_THEME} />
      <ProcessTimeline theme={INFLUENCER_THEME} />

      <WhatWeDoCards
        heading="Our Influencer Marketing Services"
        items={[
          {
            icon: <Users className="h-6 w-6" />,
            title: "Influencer Discovery",
            description:
              "Research and identify the perfect influencers for your brand based on audience demographics, engagement rate, and niche relevance.",
            link: "/services/influencer-marketing",
          },
          {
            icon: <Camera className="h-6 w-6" />,
            title: "Micro-Influencer Campaigns",
            description:
              "Partner with local micro-influencers (10K-100K followers) for highly targeted, cost-effective campaigns with 60% higher engagement rates.",
            link: "/services/influencer-marketing",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Brand Collaborations",
            description:
              "Long-term influencer partnerships, brand ambassador programs, and collaborative product launches for sustained brand growth.",
            link: "/services/influencer-marketing",
          },
          {
            icon: <Video className="h-6 w-6" />,
            title: "Video & Reels Campaigns",
            description:
              "Instagram Reels and YouTube Shorts campaigns with influencers to maximise reach in the short-form video era.",
            link: "/services/influencer-marketing",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Campaign Management",
            description:
              "End-to-end campaign management including briefing, content review, posting schedule, and performance tracking.",
            link: "/services/influencer-marketing",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Performance Analytics",
            description:
              "Detailed reports on reach, impressions, engagement, clicks, and conversions for every influencer collaboration.",
            link: "/services/influencer-marketing",
          },
        ]}
        theme={INFLUENCER_THEME}
      />

      <WhyChooseUs theme={INFLUENCER_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "What is the difference between micro and macro influencers?",
            a: "Micro-influencers have 10,000–100,000 followers and typically have higher engagement rates (3-8%) and more niche-specific audiences. Macro-influencers have 100,000+ followers with broader reach but lower engagement. For most businesses, micro-influencers deliver better ROI.",
          },
          {
            q: "How do you ensure influencer content quality?",
            a: "We provide detailed creative briefs, review all content before publication, and ensure it aligns with your brand guidelines. We also verify influencer authenticity by checking follower quality, engagement rates, and past campaign performance.",
          },
          {
            q: "Can influencer marketing work for local businesses in Guntur?",
            a: "Absolutely. Local micro-influencers in Guntur and Hyderabad have highly engaged local audiences. For local businesses — restaurants, salons, clinics, retailers — partnering with Telugu language content creators drives exceptional local brand awareness and foot traffic.",
          },
          {
            q: "How do you measure influencer marketing ROI?",
            a: "We track reach, impressions, engagement (likes/comments/shares), website traffic from influencer posts, promo code usage, and direct conversions. We provide detailed performance reports for every campaign with clear ROI calculations.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for influencer marketing?",
            a: "We have a vetted network of influencers across Telugu states including Instagram creators, YouTube channels, and regional content producers. Our data-driven influencer selection and end-to-end campaign management ensures maximum brand exposure and measurable results.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
