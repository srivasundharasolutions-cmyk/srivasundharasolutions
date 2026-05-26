import {
  BarChart3,
  Briefcase,
  Globe,
  MessageCircle,
  Target,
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

export default function LinkedInMarketingPage() {
  useEffect(() => {
    document.title =
      "LinkedIn Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional LinkedIn marketing services in Guntur and Hyderabad. Company page management, thought leadership content, B2B lead generation, and LinkedIn ads.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Company Page Management",
      description:
        "Fully optimised LinkedIn company page with consistent branding, keyword-rich descriptions, and regular content updates.",
      link: "/contact-us",
    },
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Thought Leadership Content",
      description:
        "Executive articles, industry insights, and original posts that position your leadership team as trusted voices in your sector.",
      link: "/contact-us",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "B2B Lead Generation",
      description:
        "LinkedIn outreach campaigns and connection strategies to build a pipeline of qualified business decision-makers.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "LinkedIn Ads",
      description:
        "Sponsored content, message ads, and lead gen forms targeting specific job titles, industries, and company sizes.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Engagement & Community",
      description:
        "Active engagement with comments, mentions, and relevant conversations to grow your network and brand visibility.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Performance",
      description:
        "Monthly performance reports covering follower growth, engagement rate, lead volume, and cost per lead from LinkedIn.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Is LinkedIn marketing right for my business?",
      a: "LinkedIn is ideal for B2B companies, professional service providers, IT firms, HR agencies, and educational institutions. If your customers are professionals or business owners, LinkedIn is where they spend time online.",
    },
    {
      q: "How much does LinkedIn advertising cost in India?",
      a: "LinkedIn CPCs are higher than other platforms, typically Rs. 150–500 per click. However, the quality of B2B leads is significantly better. We optimise campaigns to deliver the lowest cost per qualified lead for your business.",
    },
    {
      q: "Can you help grow our LinkedIn followers organically?",
      a: "Yes. Through consistent thought leadership content, strategic hashtag use, employee advocacy, and community engagement, we grow your follower base with relevant industry professionals.",
    },
    {
      q: "What types of content work best on LinkedIn?",
      a: "Native documents (carousels), short-form text posts with a hook, video content, and data-driven insight posts tend to generate the highest organic reach and engagement on LinkedIn.",
    },
    {
      q: "How do LinkedIn Lead Gen Forms work?",
      a: "LinkedIn Lead Gen Forms are pre-filled contact forms that appear inside LinkedIn ads. Users submit their professional details without leaving the platform, resulting in higher conversion rates than external landing pages.",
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
              { label: "LinkedIn Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="LinkedIn Marketing Services"
        subtitle="LinkedIn Marketing"
        description="Connect with decision-makers, generate B2B leads, and build your professional brand on LinkedIn with expert company page management, thought leadership, and targeted ads. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is LinkedIn Marketing?"
        paragraphs={[
          "LinkedIn marketing is the strategic use of LinkedIn's platform to build brand authority, generate B2B leads, and connect with business professionals. With over 100 million users in India, it is the premier network for professional B2B marketing.",
          "Our LinkedIn marketing service helps businesses in Guntur and Hyderabad reach senior decision-makers, position their leadership as industry experts, and drive measurable lead generation.",
        ]}
        bullets={[
          {
            icon: <Briefcase className="h-6 w-6" />,
            title: "B2B Decision Makers",
            text: "Reach CEOs, managers, and buyers directly on their professional network.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Brand Authority",
            text: "Thought leadership content that builds professional credibility.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Precision Targeting",
            text: "Target by job title, seniority, industry, and company size.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Lead Quality",
            text: "Higher-intent leads from professionals actively seeking services.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our LinkedIn Marketing Services"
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
