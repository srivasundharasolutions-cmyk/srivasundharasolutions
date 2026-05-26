import {
  BarChart3,
  Briefcase,
  Calendar,
  Camera,
  Globe,
  Play,
  Star,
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

export default function SocialMediaPage() {
  useEffect(() => {
    document.title =
      "Social Media Marketing Agency in Hyderabad & Guntur | SVS";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional social media marketing services in Hyderabad and Guntur. Grow followers, increase engagement and generate leads. Free strategy call.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Facebook Marketing",
      description:
        "Targeted Facebook ads, page management, and lead generation campaigns for businesses in Guntur and Hyderabad.",
      link: "/facebook-marketing",
    },
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Instagram Marketing",
      description:
        "Visual content creation, Reels, Stories, and Instagram ads to grow your brand and audience engagement.",
      link: "/instagram-marketing",
    },
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "LinkedIn Marketing",
      description:
        "B2B lead generation and professional brand building on LinkedIn for businesses targeting corporate clients.",
      link: "/contact-us",
    },
    {
      icon: <Play className="h-6 w-6" />,
      title: "YouTube Marketing",
      description:
        "Video content strategy and YouTube ads to reach a wider audience and build brand authority.",
      link: "/youtube-ads",
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Reels & Shorts",
      description:
        "Short-form video content that captures attention and drives engagement across platforms.",
      link: "/contact-us",
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Social Media Management",
      description:
        "Complete profile management, content scheduling, and community engagement for all platforms.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Which social media platforms do you manage?",
      a: "We manage Facebook, Instagram, LinkedIn, YouTube, and Twitter/X. We recommend the best platforms based on your business type and target audience in Guntur and Hyderabad.",
    },
    {
      q: "How do you measure social media ROI?",
      a: "We track key metrics including reach, engagement rate, follower growth, website traffic from social, lead form submissions, and conversion rates. Monthly reports clearly show the performance of your social media investment.",
    },
    {
      q: "Do you create content in Telugu and English?",
      a: "Yes. We create content in both Telugu and English to connect with local audiences in Guntur, Hyderabad, and Andhra Pradesh. Bilingual content improves engagement significantly for local businesses.",
    },
    {
      q: "How often do you post on social media?",
      a: "We typically post 3-5 times per week depending on the platform and your package. This includes a mix of promotional content, educational posts, engagement content, and user-generated content.",
    },
    {
      q: "Can you run paid social media ads?",
      a: "Yes, we specialize in paid social advertising on Facebook, Instagram, and LinkedIn. We create targeted campaigns, manage budgets, and optimize for the best return on ad spend.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SMM_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Social Media Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Social Media Marketing Services"
        subtitle="Social Media Marketing"
        description="Grow your brand with professional social media marketing services in Guntur and Hyderabad. We create engaging content, run targeted ads, and build communities that convert followers into customers."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Social Media Marketing?"
        paragraphs={[
          "Social media marketing is the practice of using platforms like Facebook, Instagram, LinkedIn, and YouTube to connect with your audience, build your brand, increase sales, and drive website traffic.",
          "For businesses in Guntur and Hyderabad, social media offers a cost-effective way to reach local customers, showcase products and services, and build lasting relationships with your community.",
        ]}
        bullets={[
          {
            icon: <Users className="h-6 w-6" />,
            title: "Audience Growth",
            text: "Build a loyal following of engaged customers who actively interact with your brand.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Brand Awareness",
            text: "Increase visibility and recognition across multiple social platforms.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Results",
            text: "Track engagement, reach, and conversions with detailed analytics.",
          },
          {
            icon: <Calendar className="h-6 w-6" />,
            title: "Consistent Presence",
            text: "Maintain an active, professional presence with scheduled content.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Social Media Services"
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
