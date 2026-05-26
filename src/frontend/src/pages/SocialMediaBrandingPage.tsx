import { BarChart3, Globe, Image, Layers, PenLine, Target } from "lucide-react";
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

export default function SocialMediaBrandingPage() {
  useEffect(() => {
    document.title =
      "Social Media Branding Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional social media branding services in Guntur and Hyderabad. Brand guidelines, visual identity, profile design, and consistent branding across all social platforms.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <PenLine className="h-6 w-6" />,
      title: "Brand Guidelines Creation",
      description:
        "Comprehensive brand style guide covering logo usage, colour palette, typography, tone of voice, and visual do's and don'ts.",
      link: "/contact-us",
    },
    {
      icon: <Image className="h-6 w-6" />,
      title: "Social Profile Design",
      description:
        "Professional cover photos, profile pictures, and highlight covers designed for every social platform.",
      link: "/contact-us",
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Visual Identity System",
      description:
        "Cohesive post templates, story templates, and reel covers that make every piece of content instantly recognisable.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Cross-Platform Consistency",
      description:
        "Ensure your brand looks and sounds the same across Facebook, Instagram, LinkedIn, Twitter/X, and YouTube.",
      link: "/contact-us",
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Brand Voice & Messaging",
      description:
        "Define your brand's unique tone, messaging pillars, and content themes to communicate consistently and memorably.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Brand Audit & Refresh",
      description:
        "Evaluate your existing social presence and refresh outdated visuals and messaging to align with your current brand strategy.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Why is consistent social media branding important?",
      a: "Consistent branding builds recognition and trust. Studies show that brand consistency across platforms increases revenue by up to 23%. When customers see the same visual identity everywhere, they remember and trust your business more.",
    },
    {
      q: "What social platforms do you create branding for?",
      a: "We create optimised branding assets for Facebook, Instagram, LinkedIn, Twitter/X, YouTube, and Pinterest — including correctly sized profile photos, cover images, highlight covers, and post templates.",
    },
    {
      q: "Do you create a brand guidelines document?",
      a: "Yes. Every branding project includes a comprehensive brand guidelines PDF covering logo usage, colour codes, font usage, tone of voice, and image style guidelines that your whole team can follow.",
    },
    {
      q: "Can you refresh our existing social media branding?",
      a: "Absolutely. We offer brand audits and refreshes for businesses that have evolved but whose social presence still reflects an older identity. We'll modernise your visuals while preserving brand equity.",
    },
    {
      q: "How long does a social media branding project take?",
      a: "A full social media branding package typically takes 7–14 business days depending on the scope. Expedited timelines are available for urgent requirements.",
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
              { label: "Social Media Branding" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Social Media Branding Services"
        subtitle="Social Media Branding"
        description="Build a recognisable, consistent brand identity across every social platform with professional visual design, brand guidelines, and messaging frameworks. Serving Guntur and Hyderabad. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Social Media Branding?"
        paragraphs={[
          "Social media branding is the process of creating and maintaining a consistent visual identity, tone of voice, and messaging across all your social platforms so audiences immediately recognise your brand wherever they encounter it.",
          "Our social media branding service gives businesses in Guntur and Hyderabad a premium, cohesive brand presence that builds trust, increases recall, and sets them apart from competitors.",
        ]}
        bullets={[
          {
            icon: <PenLine className="h-6 w-6" />,
            title: "Brand Recognition",
            text: "Consistent visuals that make your brand instantly recognisable.",
          },
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Visual Cohesion",
            text: "Unified templates and style across every piece of content.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Multi-Platform Presence",
            text: "Perfectly formatted branding for every major social network.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Strategic Messaging",
            text: "Consistent brand voice that resonates with your target audience.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Social Media Branding Services"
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
