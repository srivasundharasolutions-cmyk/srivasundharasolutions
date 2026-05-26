import {
  BarChart3,
  Globe,
  MessageCircle,
  Play,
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

export default function FacebookMarketingPage() {
  useEffect(() => {
    document.title =
      "Facebook Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional Facebook marketing services in Guntur and Hyderabad. Targeted ads, lead generation, and brand awareness campaigns.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Facebook Page Management",
      description:
        "Professional page setup, content creation, and community management to build an engaged audience.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Facebook Ads",
      description:
        "Targeted ad campaigns designed to maximize reach, engagement, and conversions for your business.",
      link: "/contact-us",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Audience Targeting",
      description:
        "Advanced targeting to reach your ideal customers by demographics, interests, and behaviors.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Lead Generation Ads",
      description:
        "Custom lead forms that capture prospect information directly on Facebook without leaving the platform.",
      link: "/contact-us",
    },
    {
      icon: <Play className="h-6 w-6" />,
      title: "Video Marketing",
      description:
        "Engaging video content and ads that drive higher engagement rates and brand recall.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Reporting",
      description:
        "Detailed performance reports with insights and optimization recommendations for continuous improvement.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "How much do Facebook ads cost in India?",
      a: "Facebook ad costs vary based on your target audience and competition. We work with budgets starting from Rs. 5,000 per month and optimize campaigns to achieve the lowest cost per lead for your business.",
    },
    {
      q: "What types of Facebook ads work best for local businesses?",
      a: "For local businesses in Guntur and Hyderabad, Lead Ads, Local Awareness Ads, and Carousel Ads tend to perform best. We test multiple formats to find what works for your specific business.",
    },
    {
      q: "How quickly can I see results from Facebook marketing?",
      a: "Most businesses start seeing engagement within the first week. Lead generation results typically improve significantly after 2-4 weeks of campaign optimization and audience refinement.",
    },
    {
      q: "Do you create the ad creatives and copy?",
      a: "Yes, our team handles everything from ad creative design and copywriting to campaign setup and ongoing optimization. You don't need to provide anything except your business goals.",
    },
    {
      q: "Can you target specific areas in Guntur and Hyderabad?",
      a: "Absolutely. Facebook's targeting allows us to reach users in specific neighborhoods, within a radius of your business, or across the entire city. We can also target people who recently visited your area.",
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
              { label: "Facebook Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Facebook Marketing Services"
        subtitle="Facebook Marketing"
        description="Reach your ideal audience on Facebook with targeted ad campaigns, engaging page management, and measurable lead generation for businesses in Guntur and Hyderabad."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Facebook Marketing?"
        paragraphs={[
          "Facebook marketing involves using Facebook's powerful advertising platform and organic page management to reach potential customers, build brand awareness, and generate leads.",
          "With over 400 million users in India, Facebook remains one of the most effective platforms for local businesses in Guntur and Hyderabad to connect with their target audience.",
        ]}
        bullets={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Precision Targeting",
            text: "Reach exact audiences by location, age, interests, and behavior.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Lead Generation",
            text: "Capture high-quality leads directly within Facebook with Lead Ads.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Retargeting",
            text: "Re-engage website visitors who didn't convert initially.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Local Reach",
            text: "Connect with customers specifically in Guntur and Hyderabad.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Facebook Marketing Services"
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
