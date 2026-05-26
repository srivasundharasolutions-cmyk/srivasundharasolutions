import {
  BarChart3,
  Globe,
  Play,
  Smartphone,
  TrendingUp,
  Video,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SMM_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

export default function ReelsMarketingPage() {
  useEffect(() => {
    document.title =
      "Reels & Shorts Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional Reels and YouTube Shorts marketing services in Guntur and Hyderabad. Viral short-form video strategy, Instagram Reels, YouTube Shorts, and content creation.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Play className="h-6 w-6" />,
      title: "Instagram Reels Creation",
      description:
        "Trending, scroll-stopping Reels crafted with hooks, transitions, and audio to maximise reach on Instagram's algorithm.",
      link: "/contact-us",
    },
    {
      icon: <Video className="h-6 w-6" />,
      title: "YouTube Shorts Production",
      description:
        "Short-form YouTube content optimised for the Shorts feed with strong thumbnails, titles, and end screens to grow subscribers.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Viral Content Strategy",
      description:
        "Data-driven strategy using trending audio, formats, and hooks proven to generate exponential organic reach.",
      link: "/contact-us",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Short-Form Video Scripting",
      description:
        "Professionally scripted videos with attention-grabbing openings, clear messaging, and strong calls to action.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Cross-Platform Distribution",
      description:
        "Repurpose each video across Instagram Reels, YouTube Shorts, Facebook Reels, and LinkedIn Video for maximum exposure.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Performance Analytics",
      description:
        "Monthly reports covering views, reach, follower growth, profile visits, and revenue attribution from your short-form content.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Why are Reels and Shorts important for marketing?",
      a: "Short-form video is the highest-reach content format on every major platform in 2025. Instagram Reels and YouTube Shorts receive preferential algorithmic distribution, meaning even new accounts can reach millions of users with the right content.",
    },
    {
      q: "Do you handle the video filming as well?",
      a: "We offer scripting, editing, and direction services. For filming, we work with your in-house team, provide detailed shot lists, or connect you with local videographers in Guntur and Hyderabad as required.",
    },
    {
      q: "How many Reels or Shorts do you create per month?",
      a: "Our packages include 8–20 short-form videos per month depending on your plan. We optimise posting frequency based on platform algorithm recommendations and your audience engagement data.",
    },
    {
      q: "What industries benefit most from Reels and Shorts marketing?",
      a: "Restaurants, retail, real estate, healthcare, education, e-commerce, and lifestyle brands see the strongest results. Any business with a visual product, service process, or expert knowledge to share can benefit enormously from short-form video.",
    },
    {
      q: "How do you measure the ROI of Reels and Shorts?",
      a: "We track views, reach, profile visits, website link clicks, follower growth, and conversions attributed to video content. Monthly reports show exactly how your short-form video investment is performing.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SMM_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              {
                label: "Social Media Marketing",
                href: "/social-media-marketing",
              },
              { label: "Reels & Shorts Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Reels & Shorts Marketing Services"
        subtitle="Reels & Shorts Marketing"
        description="Go viral and grow your audience fast with strategic Instagram Reels and YouTube Shorts — scripted, produced, and distributed for maximum reach for businesses in Guntur and Hyderabad. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Reels & Shorts Marketing?"
        paragraphs={[
          "Reels and Shorts marketing is the strategic creation and distribution of short-form vertical videos (15–90 seconds) on Instagram and YouTube to drive organic reach, follower growth, and brand awareness at scale.",
          "Our short-form video service turns your expertise, products, and stories into scroll-stopping content that the algorithm pushes to thousands of potential customers in Guntur, Hyderabad, and beyond.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Algorithmic Advantage",
            text: "Reels and Shorts receive the highest organic reach of any content format.",
          },
          {
            icon: <Play className="h-6 w-6" />,
            title: "Viral Potential",
            text: "A single great video can reach millions regardless of your follower count.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile-First Audience",
            text: "Capture attention on the device where your customers spend the most time.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Growth",
            text: "Track views, reach, and follower growth from every video published.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Reels & Shorts Marketing Services"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />
      <WhyChooseUs theme={SMM_THEME} />
      <TestimonialCards />
      <ServiceFAQ heading="Frequently Asked Questions" items={faqItems} />
      <ServiceCTA />
    </div>
  );
}
