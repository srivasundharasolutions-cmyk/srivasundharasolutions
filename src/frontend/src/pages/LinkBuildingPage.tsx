import {
  BarChart3,
  Globe,
  Link as LinkIcon,
  MessageCircle,
  Shield,
  TrendingUp,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SEO_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

export default function LinkBuildingPage() {
  useEffect(() => {
    document.title =
      "Link Building Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional link building services in Guntur and Hyderabad. High DA backlinks, guest posting, outreach, and HARO to boost domain authority and rankings.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "High DA Backlinks",
      description:
        "Secure placements on high domain authority websites that pass significant link equity to your pages.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Guest Posting Outreach",
      description:
        "Manual outreach to niche-relevant blogs and publications to earn editorial backlinks that build lasting authority.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "HARO Link Building",
      description:
        "Respond to journalist queries on Help A Reporter Out to earn authoritative media links from top-tier news sites.",
      link: "/contact-us",
    },
    {
      icon: <LinkIcon className="h-6 w-6" />,
      title: "Broken Link Building",
      description:
        "Find broken links on relevant sites and offer your content as a replacement, earning white-hat backlinks at scale.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Anchor Text Strategy",
      description:
        "Balanced anchor text distribution across branded, partial-match, and generic anchors to build a natural link profile.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Link Performance Reporting",
      description:
        "Monthly reports showing acquired links, domain authority growth, and organic ranking improvements.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Why are backlinks important for SEO?",
      a: "Backlinks are one of Google's top ranking factors. When authoritative websites link to yours, they signal to Google that your content is trustworthy and valuable, resulting in higher rankings.",
    },
    {
      q: "What is the difference between white-hat and black-hat link building?",
      a: "White-hat link building uses legitimate methods like guest posting, outreach, and content creation to earn links naturally. Black-hat methods like buying links or using PBNs can result in Google penalties. We only use white-hat techniques.",
    },
    {
      q: "How many backlinks do I need to rank on page 1?",
      a: "The number varies by keyword and industry. After analysing your competitors' link profiles, we create a roadmap showing the volume and quality of links needed to reach page 1 for your target keywords.",
    },
    {
      q: "How long does link building take to affect rankings?",
      a: "Link building typically influences rankings within 4–12 weeks of a link going live. The cumulative effect of a sustained link building campaign compounds significantly over 6–12 months.",
    },
    {
      q: "Do you provide reports for every link acquired?",
      a: "Yes. You receive a detailed live link report showing every acquired URL, domain authority, anchor text used, and the status of each link — active, pending, or removed.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SEO_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "SEO Services", href: "/seo-services" },
              { label: "Link Building" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Link Building Services"
        subtitle="Link Building"
        description="Build domain authority and climb Google rankings with high-quality, white-hat backlinks from niche-relevant sites. Serving businesses in Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is Link Building?"
        paragraphs={[
          "Link building is the process of earning hyperlinks from other websites to yours. These backlinks act as votes of confidence for search engines, signalling that your site is a trusted, authoritative source in your industry.",
          "Our link building service focuses exclusively on white-hat, manual outreach methods that earn lasting links and protect your site from Google penalties.",
        ]}
        bullets={[
          {
            icon: <Shield className="h-6 w-6" />,
            title: "Authority Building",
            text: "High-DA links that permanently raise your domain's trust score.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Niche Relevance",
            text: "Links from topically relevant sites for maximum SEO impact.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Ranking Growth",
            text: "Measurable ranking improvements within weeks of link acquisition.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Transparent Reporting",
            text: "Full visibility into every link earned, its DA, and its impact.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our Link Building Services"
        items={whatWeDoItems}
        theme={SEO_THEME}
      />
      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />
      <ServiceFAQ heading="Frequently Asked Questions" items={faqItems} />
      <ServiceCTA />
    </div>
  );
}
