import {
  BarChart3,
  Calendar,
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

export default function SocialMediaManagementPage() {
  useEffect(() => {
    document.title =
      "Social Media Management Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Complete social media management services in Guntur and Hyderabad. Content calendar, daily posting, community management, and analytics reporting across all major platforms.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Content Calendar Creation",
      description:
        "A structured monthly content calendar aligning posts with your marketing goals, campaigns, and seasonal events.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multi-Platform Posting",
      description:
        "Consistent, platform-optimised posting across Facebook, Instagram, LinkedIn, Twitter/X, and YouTube.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Community Management",
      description:
        "Timely responses to comments, DMs, and reviews to build relationships and maintain a positive brand image.",
      link: "/contact-us",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Audience Growth",
      description:
        "Follower growth strategies including engagement campaigns, collaborations, and organic growth tactics.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Paid Social Campaigns",
      description:
        "Targeted paid social ads on Facebook and Instagram to amplify reach and accelerate audience growth.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Monthly Reports",
      description:
        "Comprehensive monthly reports covering reach, engagement, follower growth, and ROI for every platform managed.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "What does social media management include?",
      a: "Social media management includes content creation, scheduling, daily posting, community management, follower growth strategies, paid campaign management, and monthly analytics reporting across all your social profiles.",
    },
    {
      q: "How many posts per week do you create?",
      a: "Depending on your package, we create and publish 4–7 posts per week per platform, including a mix of images, carousels, Reels, and text posts tailored to each platform's best practices.",
    },
    {
      q: "Do you manage comments and messages?",
      a: "Yes. Community management is a core part of our service. We respond to comments and messages within business hours, escalating any important customer service issues to your team.",
    },
    {
      q: "Which platforms do you manage?",
      a: "We manage Facebook, Instagram, LinkedIn, Twitter/X, YouTube, and Pinterest. Our recommendations on which platforms to prioritise are based on your target audience and business goals.",
    },
    {
      q: "Do I need to approve posts before they go live?",
      a: "Yes, if you prefer. We offer a content approval workflow where you review and approve the monthly content calendar before any posts are published. Alternatively, you can grant us full management authority.",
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
              { label: "Social Media Management" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Social Media Management Services"
        subtitle="Social Media Management"
        description="Let our team manage your entire social media presence — content creation, daily posting, community engagement, and transparent analytics reporting for businesses in Guntur and Hyderabad. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Social Media Management?"
        paragraphs={[
          "Social media management is the end-to-end handling of your brand's social presence — from planning content and creating posts to engaging your audience and analysing performance across multiple platforms.",
          "Our social media management service gives businesses in Guntur and Hyderabad a professional, consistently active presence without consuming your team's valuable time.",
        ]}
        bullets={[
          {
            icon: <Calendar className="h-6 w-6" />,
            title: "Planned Content",
            text: "Monthly content calendar with strategic post timing and variety.",
          },
          {
            icon: <MessageCircle className="h-6 w-6" />,
            title: "Active Community",
            text: "Rapid, professional responses to every comment and message.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Follower Growth",
            text: "Organic and paid strategies to grow a relevant, engaged audience.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Transparent Reporting",
            text: "Monthly data showing exactly what your social spend is achieving.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Social Media Management Services"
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
