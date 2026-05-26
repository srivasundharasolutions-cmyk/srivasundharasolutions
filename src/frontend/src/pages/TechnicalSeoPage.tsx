import {
  Activity,
  BarChart3,
  Bot,
  Code,
  Globe,
  MapIcon,
  Smartphone,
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

export default function TechnicalSeoPage() {
  useEffect(() => {
    document.title =
      "Technical SEO Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Fix crawl errors, improve site speed, and optimize Core Web Vitals with professional technical SEO services in Guntur and Hyderabad.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "SEO Services", href: "/seo-services" },
            { label: "Technical SEO" },
          ]}
        />
      </div>

      <ServiceHero
        title="Technical SEO Services"
        subtitle="Technical SEO"
        description="Ensure search engines can crawl, index, and rank your website with comprehensive technical SEO audits and fixes."
        theme={SEO_THEME}
      />

      <ServiceWhatIs
        heading="What Is Technical SEO?"
        paragraphs={[
          "Technical SEO addresses the non-content factors that affect how search engines discover, crawl, and index your website. Core elements include site speed, Core Web Vitals, mobile-friendliness, XML sitemaps, robots.txt, and structured data.",
          "At Sri Vasundhara Solutions, we perform deep technical audits for businesses in Guntur and Hyderabad, identifying and fixing issues that silently suppress rankings and user experience.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Better Crawlability",
            text: "Fix errors that prevent Google from accessing and indexing your important pages.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Faster Load Times",
            text: "Optimize page speed to reduce bounce rates and improve user satisfaction.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Mobile Optimization",
            text: "Ensure your site performs flawlessly on all devices with responsive design fixes.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Rich Snippets",
            text: "Implement schema markup to enhance search results with ratings, FAQs, and more.",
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
            icon: <Zap className="h-6 w-6" />,
            title: "Site Speed Optimization",
            description:
              "Improve loading times through code minification, image optimization, and server response tuning.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile Optimization",
            description:
              "Ensure your website is fully responsive and passes Google's mobile-friendly test.",
          },
          {
            icon: <Code className="h-6 w-6" />,
            title: "Schema Markup",
            description:
              "Implement structured data to help search engines understand your content and display rich snippets.",
          },
          {
            icon: <MapIcon className="h-6 w-6" />,
            title: "XML Sitemap",
            description:
              "Create and optimize XML sitemaps to ensure all important pages are discovered by search engines.",
          },
          {
            icon: <Bot className="h-6 w-6" />,
            title: "Robots.txt",
            description:
              "Configure robots.txt to guide search engine crawlers and protect sensitive pages.",
          },
          {
            icon: <Activity className="h-6 w-6" />,
            title: "Core Web Vitals",
            description:
              "Optimize LCP, CLS, and INP scores to meet Google's performance standards.",
          },
        ]}
        theme={SEO_THEME}
      />

      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Technical SEO FAQs"
        items={[
          {
            q: "What is technical SEO and why does it matter?",
            a: "Technical SEO ensures search engines can crawl, index, and understand your website. Without proper technical foundations, even the best content will not rank well.",
          },
          {
            q: "What are Core Web Vitals and how do you fix them?",
            a: "Core Web Vitals are Google's page experience metrics: LCP (loading), CLS (visual stability), and INP (interactivity). We fix them through image optimization, code reduction, and server improvements.",
          },
          {
            q: "How often should I perform a technical SEO audit?",
            a: "We recommend a full technical audit every 3 to 6 months, or immediately after a website redesign, migration, or major content update.",
          },
          {
            q: "Do you fix crawl errors in Google Search Console?",
            a: "Yes, we identify and resolve all crawl errors, broken links, redirect chains, and indexing issues reported in Google Search Console.",
          },
          {
            q: "Can technical SEO improve my local rankings in Guntur?",
            a: "Absolutely. Technical SEO improvements like faster load times, mobile optimization, and proper schema markup directly impact local search visibility in Guntur and Hyderabad.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
