import {
  BarChart3,
  Globe,
  Link as LinkIcon,
  PenLine,
  Search,
  Shield,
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

export default function GuestPostingPage() {
  useEffect(() => {
    document.title =
      "Guest Posting Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert guest posting services in Guntur and Hyderabad. Niche-relevant editorial placements, high domain authority blogs, and strategic anchor text to grow your SEO authority.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Niche Blog Prospecting",
      description:
        "Manual research to identify topically relevant, high-DA blogs that accept guest contributions in your industry.",
      link: "/contact-us",
    },
    {
      icon: <PenLine className="h-6 w-6" />,
      title: "Editorial Content Creation",
      description:
        "Expert writers craft 1,000–2,000 word articles that meet each publisher's editorial standards and provide real value.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Publisher Outreach",
      description:
        "Personalised outreach campaigns to editors and blog owners to secure premium placement opportunities.",
      link: "/contact-us",
    },
    {
      icon: <LinkIcon className="h-6 w-6" />,
      title: "Anchor Text Optimisation",
      description:
        "Strategic use of branded, partial-match, and long-tail anchor text to build a natural, penalty-resistant link profile.",
      link: "/contact-us",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Domain Authority Vetting",
      description:
        "Every blog is vetted for real traffic, spam score, and content quality before placement — no PBNs, ever.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Live Link Reports",
      description:
        "Receive a detailed report with every live URL, domain metrics, anchor text, and placement status.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "What is guest posting in SEO?",
      a: "Guest posting means writing and publishing an article on another website in exchange for a backlink to your site. It builds domain authority, drives referral traffic, and establishes you as an industry authority.",
    },
    {
      q: "What domain authority blogs do you place on?",
      a: "We target blogs with a minimum DA of 30, real monthly traffic, and relevance to your niche. For premium packages, we secure placements on DA 50+ sites including industry-leading publications.",
    },
    {
      q: "Will you write the guest post content?",
      a: "Yes, our team of specialist content writers handles the entire article from research and drafting to revision and final submission. You can review and approve every piece before publication.",
    },
    {
      q: "How is guest posting different from buying links?",
      a: "Guest posting earns editorial links through original, valuable content. We never pay for links or use link farms. Our approach is 100% white-hat and safe from Google penalties.",
    },
    {
      q: "How many guest posts do I need per month?",
      a: "Most businesses see strong results with 4–8 guest posts per month. Our team will recommend a volume based on your current domain authority and the competitiveness of your target keywords.",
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
              { label: "Guest Posting" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Guest Posting Services"
        subtitle="Guest Posting"
        description="Earn authoritative backlinks through niche-relevant editorial guest posts on high-DA blogs — no PBNs, only genuine white-hat placements. Serving Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is Guest Posting?"
        paragraphs={[
          "Guest posting is one of the most effective and durable link building strategies available. By contributing high-quality articles to respected blogs in your niche, you earn editorial backlinks that boost your domain authority and organic rankings.",
          "Our guest posting service manages the entire process for businesses in Guntur and Hyderabad — from prospect research and content creation to outreach and live reporting.",
        ]}
        bullets={[
          {
            icon: <Shield className="h-6 w-6" />,
            title: "100% White-Hat",
            text: "Only genuine editorial placements — zero PBNs or link farms.",
          },
          {
            icon: <PenLine className="h-6 w-6" />,
            title: "Expert Content",
            text: "Professionally written articles that editors are proud to publish.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Niche Relevance",
            text: "Placements on blogs relevant to your exact industry and audience.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Authority",
            text: "Track DA growth and ranking improvements month over month.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our Guest Posting Services"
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
