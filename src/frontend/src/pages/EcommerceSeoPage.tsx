import {
  BarChart3,
  Globe,
  Link as LinkIcon,
  Search,
  ShoppingCart,
  Tag,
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

export default function EcommerceSeoPage() {
  useEffect(() => {
    document.title =
      "E-commerce SEO Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert e-commerce SEO services in Guntur and Hyderabad. Optimize product pages, category pages, and site structure to rank higher and sell more.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Product Page Optimization",
      description:
        "Keyword-rich product titles, descriptions, and structured data markup to boost individual product rankings.",
      link: "/contact-us",
    },
    {
      icon: <Tag className="h-6 w-6" />,
      title: "Category Page SEO",
      description:
        "Optimized category pages with targeted content, internal links, and faceted navigation best practices.",
      link: "/contact-us",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "Schema Markup for Products",
      description:
        "Rich snippets with price, availability, and review schema to enhance SERP appearance and click-through rates.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Site Architecture",
      description:
        "Logical URL structure, internal linking, and crawl budget optimization so search engines index every product.",
      link: "/contact-us",
    },
    {
      icon: <LinkIcon className="h-6 w-6" />,
      title: "E-commerce Link Building",
      description:
        "High-authority backlinks from industry blogs, review sites, and partner channels to raise domain authority.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Conversion Tracking & Reporting",
      description:
        "Revenue-attributed SEO reports showing rankings, organic traffic, and sales driven by search.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Why does my e-commerce store need SEO?",
      a: "SEO drives free, high-intent organic traffic to your store. Shoppers who find you through search are actively looking to buy, making them far more likely to convert than paid ad audiences.",
    },
    {
      q: "How long does e-commerce SEO take to show results?",
      a: "You can expect meaningful ranking improvements within 3–6 months. Highly competitive product categories may take longer, but ongoing optimisation steadily compounds results.",
    },
    {
      q: "Do you optimise for both Google Search and Google Shopping?",
      a: "Yes. We cover organic search rankings, Google Shopping listings, and local inventory ads to maximise your store's visibility across all search surfaces.",
    },
    {
      q: "Can you work with Shopify, WooCommerce, and custom stores?",
      a: "Absolutely. Our team has experience with all major platforms — Shopify, WooCommerce, Magento, and custom-coded stores built on React or Next.js.",
    },
    {
      q: "How do you handle duplicate content on product variants?",
      a: "We implement canonical tags, consolidate thin variant pages, and use structured URL parameters to ensure search engines index only the preferred version of each product.",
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
              { label: "E-commerce SEO" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="E-commerce SEO Services"
        subtitle="E-commerce SEO"
        description="Drive more organic shoppers to your online store with expert product page optimisation, category SEO, and schema markup for businesses in Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is E-commerce SEO?"
        paragraphs={[
          "E-commerce SEO is the process of optimising your online store so product and category pages rank higher in search engines. Unlike regular SEO, it addresses the unique challenges of large product catalogues, faceted navigation, and duplicate content.",
          "For stores in Guntur and Hyderabad, a strong e-commerce SEO strategy captures high-intent buyers at exactly the moment they are ready to purchase.",
        ]}
        bullets={[
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "Product Discoverability",
            text: "Get every product found by buyers searching on Google.",
          },
          {
            icon: <Tag className="h-6 w-6" />,
            title: "Rich Snippets",
            text: "Schema markup shows price and ratings directly in search results.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Revenue-Driven Reporting",
            text: "Track exactly how organic traffic translates to sales.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Scalable Architecture",
            text: "SEO-friendly site structure that grows with your catalogue.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our E-commerce SEO Services"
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
