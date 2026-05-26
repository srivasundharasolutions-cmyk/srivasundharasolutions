import {
  Calendar,
  Camera,
  Heart,
  Play,
  ShoppingBag,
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
  SMM_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

export default function InstagramMarketingPage() {
  useEffect(() => {
    document.title =
      "Instagram Marketing Services for Businesses | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Grow your brand on Instagram with professional marketing services in Guntur and Hyderabad. Posts, Reels, Stories, and targeted ads.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Instagram Profile Optimization",
      description:
        "Bio optimization, highlight covers, and profile aesthetics that convert visitors into followers.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Instagram Ads",
      description:
        "Targeted advertising campaigns to reach your ideal audience and drive conversions.",
      link: "/contact-us",
    },
    {
      icon: <Play className="h-6 w-6" />,
      title: "Reels Creation",
      description:
        "Short-form video content designed to go viral and reach new audiences organically.",
      link: "/contact-us",
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Story Campaigns",
      description:
        "Engaging Stories with polls, quizzes, and CTAs that drive interaction and brand recall.",
      link: "/contact-us",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Influencer Collaboration",
      description:
        "Partner with local influencers to expand your reach and build credibility in your market.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Engagement Growth",
      description:
        "Strategic content and hashtag strategies to grow followers organically and boost engagement.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "How often should I post on Instagram?",
      a: "We recommend posting 4-7 times per week including feed posts, Reels, and Stories. Consistency is key for Instagram's algorithm to favor your content and show it to more users.",
    },
    {
      q: "Do you handle Instagram Reels creation?",
      a: "Yes, we create engaging Reels tailored to your brand and audience. Reels currently receive the highest organic reach on Instagram and are essential for growth.",
    },
    {
      q: "Can Instagram marketing work for B2B businesses?",
      a: "Absolutely. While B2C sees strong results, B2B companies can use Instagram to showcase company culture, share industry insights, and build brand trust with potential clients.",
    },
    {
      q: "What is the cost of Instagram ads in India?",
      a: "Instagram ad costs start from Rs. 5,000 per month. The actual cost depends on your target audience, competition, and campaign objectives. We optimize for the best possible return on ad spend.",
    },
    {
      q: "How do you measure Instagram marketing success?",
      a: "We track follower growth, engagement rate, reach, impressions, website clicks, story completion rates, and conversions. Monthly reports provide clear insights into your Instagram performance.",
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
              { label: "Instagram Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Instagram Marketing Services"
        subtitle="Instagram Marketing"
        description="Build a compelling visual brand on Instagram and engage a highly active audience through creative posts, Reels, Stories, and targeted ads."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Instagram Marketing?"
        paragraphs={[
          "Instagram marketing uses visual content, Stories, Reels, and paid advertising to build brand awareness, engage audiences, and drive conversions on one of India's fastest-growing social platforms.",
          "With over 200 million Indian users, Instagram is essential for businesses targeting younger demographics in Guntur and Hyderabad who discover and purchase products through social content.",
        ]}
        bullets={[
          {
            icon: <Camera className="h-6 w-6" />,
            title: "Visual Storytelling",
            text: "Create stunning visuals that showcase your products and services.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Younger Audience",
            text: "Reach highly engaged users aged 18-35 who actively discover brands.",
          },
          {
            icon: <ShoppingBag className="h-6 w-6" />,
            title: "Direct Sales",
            text: "Use Instagram Shopping and product tags for seamless purchasing.",
          },
          {
            icon: <Heart className="h-6 w-6" />,
            title: "High Engagement",
            text: "Benefit from Instagram's industry-leading engagement rates.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Instagram Marketing Services"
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
