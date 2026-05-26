import {
  BarChart3,
  FileText,
  Globe,
  Image,
  Link,
  Link2,
  Tag,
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

export default function OnPageSeoPage() {
  useEffect(() => {
    document.title =
      "On-Page SEO Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert on-page SEO services in Guntur. Title optimization, meta descriptions, heading structure, keyword placement, and internal linking.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "SEO Services", href: "/seo-services" },
            { label: "On-Page SEO" },
          ]}
        />
      </div>

      <ServiceHero
        title="On-Page SEO Services"
        subtitle="On-Page SEO"
        description="Optimize every element on your website pages to rank higher on Google for the keywords your customers are searching for in Guntur and Hyderabad."
        theme={SEO_THEME}
      />

      <ServiceWhatIs
        heading="What Is On-Page SEO?"
        paragraphs={[
          "On-page SEO refers to the practice of optimizing individual web pages to rank higher and earn more relevant traffic from search engines. It includes optimizing content, HTML source code, and site architecture elements that are within your control.",
          "At Sri Vasundhara Solutions, our on-page SEO services in Guntur and Hyderabad cover every critical factor: title tags, meta descriptions, heading hierarchy, keyword placement, image optimization, internal linking, and content quality.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Better Rankings",
            text: "Properly optimized pages communicate clearly to Google what your business offers and whom it serves.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "More Clicks",
            text: "Compelling title tags and meta descriptions increase click-through rates from search results.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Improved UX",
            text: "Clean heading structure and internal linking help visitors find information quickly.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Faster Indexing",
            text: "Well-structured pages are crawled and indexed more efficiently by search engines.",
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
            icon: <Tag className="h-6 w-6" />,
            title: "Meta Tags Optimization",
            description:
              "Craft compelling title tags and meta descriptions that improve click-through rates and rankings.",
          },
          {
            icon: <FileText className="h-6 w-6" />,
            title: "Content Optimization",
            description:
              "Optimize existing content and create new keyword-rich pages that satisfy user intent.",
          },
          {
            icon: <Link className="h-6 w-6" />,
            title: "URL Structure",
            description:
              "Create clean, keyword-rich URLs that are easy for users and search engines to understand.",
          },
          {
            icon: <Image className="h-6 w-6" />,
            title: "Image Alt Tags",
            description:
              "Add descriptive alt text to images for better accessibility and image search visibility.",
          },
          {
            icon: <Link2 className="h-6 w-6" />,
            title: "Internal Linking",
            description:
              "Strategic internal links that distribute authority and help users navigate your site.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Page Speed Optimization",
            description:
              "Improve loading times through code minification, image compression, and caching.",
          },
        ]}
        theme={SEO_THEME}
      />

      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="On-Page SEO FAQs"
        items={[
          {
            q: "What is on-page SEO and why is it important?",
            a: "On-page SEO involves optimizing individual web pages to rank higher in search engines. It includes title tags, meta descriptions, content, and internal links. It is important because it helps Google understand your content and improves user experience.",
          },
          {
            q: "How long does on-page SEO take to show results?",
            a: "On-page SEO changes can show initial results within 2 to 4 weeks. However, significant ranking improvements typically take 1 to 3 months depending on competition and current site health.",
          },
          {
            q: "Do you optimize existing content or create new content?",
            a: "We do both. We optimize your existing pages for target keywords and create new content to fill gaps in your topical coverage. Every piece is tailored to your business goals.",
          },
          {
            q: "What on-page factors do you focus on?",
            a: "We focus on title tags, meta descriptions, heading structure (H1-H2-H3), keyword placement, image alt text, internal linking, URL structure, page speed, and mobile responsiveness.",
          },
          {
            q: "Can on-page SEO alone improve my rankings?",
            a: "On-page SEO is essential but works best combined with off-page SEO and technical SEO. For competitive keywords in Guntur and Hyderabad, a comprehensive approach delivers the best results.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
