import {
  BarChart3,
  Globe,
  Hash,
  MessageCircle,
  Target,
  TrendingUp,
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

export default function TwitterMarketingPage() {
  useEffect(() => {
    document.title =
      "Twitter/X Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional Twitter/X marketing services in Guntur and Hyderabad. Twitter strategy, content calendar, trending topics, engagement growth, and Twitter ads.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Twitter Strategy Development",
      description:
        "Custom Twitter/X strategy aligned with your brand voice, business goals, and target audience demographics.",
      link: "/contact-us",
    },
    {
      icon: <Hash className="h-6 w-6" />,
      title: "Content Calendar & Posting",
      description:
        "Consistent daily posting with a strategic mix of original content, retweets, threads, and multimedia posts.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Trending Topics & Hashtags",
      description:
        "Real-time monitoring of trending topics and industry hashtags to maximise your brand's organic reach.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Community Engagement",
      description:
        "Active engagement with your followers, industry conversations, and brand mentions to build community and loyalty.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Twitter Ads Management",
      description:
        "Promoted tweets, follower campaigns, and website click ads to amplify reach and drive traffic beyond your organic audience.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Reporting",
      description:
        "Monthly Twitter analytics reports covering impressions, engagement rate, follower growth, and link clicks.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Is Twitter/X still relevant for marketing in India?",
      a: "Yes. Twitter/X remains highly influential among journalists, politicians, tech professionals, and opinion leaders in India. For businesses targeting these audiences or aiming for PR and brand awareness, it is a powerful channel.",
    },
    {
      q: "How often should we post on Twitter/X?",
      a: "For optimal engagement, we recommend 3–5 posts per day. Consistency matters more than volume — a strategic daily presence outperforms sporadic mass posting.",
    },
    {
      q: "What type of content works best on Twitter/X?",
      a: "Short, opinion-led text posts, industry news commentary, infographics, short videos, and well-crafted threads generate the highest engagement. Humour and topical relevance also drive significant organic reach.",
    },
    {
      q: "Can Twitter marketing generate leads for local businesses?",
      a: "Absolutely. By targeting relevant hashtags, engaging with local conversations, and running geo-targeted Twitter ads, local businesses in Guntur and Hyderabad can attract qualified leads through the platform.",
    },
    {
      q: "How do Twitter ads work?",
      a: "Twitter ads allow you to promote tweets, accounts, or trending topics to users matching your target demographics. You pay on a cost-per-engagement or cost-per-click basis, with full budget control.",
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
              { label: "Twitter/X Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Twitter/X Marketing Services"
        subtitle="Twitter/X Marketing"
        description="Grow your brand on Twitter/X with a consistent content strategy, real-time trend engagement, community building, and targeted Twitter ads for businesses in Guntur and Hyderabad. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Twitter/X Marketing?"
        paragraphs={[
          "Twitter/X marketing is the strategic use of the platform to build brand awareness, engage with audiences in real time, and drive traffic or leads through organic content and paid promotion.",
          "Our Twitter marketing service helps businesses in Guntur and Hyderabad stay relevant, join trending conversations, and grow a loyal following of potential customers.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Real-Time Reach",
            text: "Join trending conversations and reach audiences when topics are hot.",
          },
          {
            icon: <Hash className="h-6 w-6" />,
            title: "Hashtag Strategy",
            text: "Use high-volume hashtags to expand your posts' organic reach.",
          },
          {
            icon: <MessageCircle className="h-6 w-6" />,
            title: "Community Building",
            text: "Build a loyal, engaged following that advocates for your brand.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Results",
            text: "Track impressions, engagement, and conversions with detailed analytics.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Twitter/X Marketing Services"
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
