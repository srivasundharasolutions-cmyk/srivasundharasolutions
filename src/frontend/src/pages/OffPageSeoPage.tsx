import {
  Bookmark,
  Globe,
  Link,
  List,
  MessageSquare,
  PenTool,
  Star,
  TrendingUp,
  Users,
  Zap,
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

export default function OffPageSeoPage() {
  useEffect(() => {
    document.title =
      "Off-Page SEO & Link Building Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Build domain authority and Google trust with professional off-page SEO and link building services in Guntur and Hyderabad.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "SEO Services", href: "/seo-services" },
            { label: "Off-Page SEO" },
          ]}
        />
      </div>

      <ServiceHero
        title="Off-Page SEO Services"
        subtitle="Off-Page SEO"
        description="Strengthen your website authority and Google trust through strategic backlink acquisition, brand mentions, and off-site optimization."
        theme={SEO_THEME}
      />

      <ServiceWhatIs
        heading="What Is Off-Page SEO?"
        paragraphs={[
          "Off-page SEO encompasses all activities performed outside your website to improve its authority and rankings. The most impactful off-page factor is backlinks — links from other websites that signal to Google your content is trustworthy and valuable.",
          "At Sri Vasundhara Solutions, we build high-quality backlinks from relevant, authoritative sources through guest posting, directory listings, local citations, and digital PR for businesses in Guntur and Hyderabad.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Higher Authority",
            text: "Quality backlinks increase your domain authority, making all pages easier to rank.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Referral Traffic",
            text: "Links from authoritative sites drive targeted visitors directly to your website.",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Brand Credibility",
            text: "Mentions on trusted sites build your brand reputation and customer trust.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Faster Indexing",
            text: "Strong authority helps new pages get indexed and ranked more quickly by Google.",
          },
        ]}
        theme={SEO_THEME}
      />

      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />

      <WhatWeDoCards
        heading="What We Do"
        items={[
          {
            icon: <Link className="h-6 w-6" />,
            title: "Link Building",
            description:
              "Acquire high-quality backlinks from relevant, authoritative websites in your industry.",
          },
          {
            icon: <PenTool className="h-6 w-6" />,
            title: "Guest Posting",
            description:
              "Publish valuable content on industry blogs to earn contextual backlinks and exposure.",
          },
          {
            icon: <Bookmark className="h-6 w-6" />,
            title: "Social Bookmarking",
            description:
              "Submit your content to high-DA bookmarking sites for increased visibility and links.",
          },
          {
            icon: <MessageSquare className="h-6 w-6" />,
            title: "Brand Mentions",
            description:
              "Build unlinked brand mentions and convert them into valuable backlinks.",
          },
          {
            icon: <List className="h-6 w-6" />,
            title: "Directory Submissions",
            description:
              "List your business in high-quality directories for citation building and local SEO.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Influencer Outreach",
            description:
              "Connect with industry influencers to earn mentions and backlinks from their platforms.",
          },
        ]}
        theme={SEO_THEME}
      />

      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Off-Page SEO FAQs"
        items={[
          {
            q: "What is off-page SEO and how does it help rankings?",
            a: "Off-page SEO involves activities outside your website that improve its authority and rankings. The primary method is building high-quality backlinks that signal trust and relevance to Google.",
          },
          {
            q: "How many backlinks do I need to rank?",
            a: "Quality matters more than quantity. A few backlinks from highly authoritative sites in your niche are worth more than hundreds of low-quality links. We focus on relevance and authority.",
          },
          {
            q: "Is guest posting still effective for SEO?",
            a: "Yes, when done correctly. Publishing valuable content on relevant, authoritative blogs earns contextual backlinks and drives referral traffic. We avoid spammy guest posting networks.",
          },
          {
            q: "How long does off-page SEO take to work?",
            a: "Off-page SEO is a long-term strategy. Initial improvements may be visible in 2 to 3 months, with significant authority gains taking 4 to 6 months of consistent effort.",
          },
          {
            q: "Do you build links for local businesses in Guntur?",
            a: "Absolutely. We specialize in local link building for Guntur and Hyderabad businesses, including local directory submissions, citation building, and partnerships with local organizations.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
