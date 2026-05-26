import {
  BarChart3,
  Globe,
  Image,
  Layers,
  Server,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WEB_THEME,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Core Web Vitals Optimization",
    description:
      "Fix LCP, FID/INP, and CLS scores to meet Google's performance benchmarks and improve rankings.",
    link: "/contact-us",
  },
  {
    icon: <Image className="h-6 w-6" />,
    title: "Image Optimization",
    description:
      "Convert to WebP/AVIF, add lazy loading, responsive srcsets, and proper width/height attributes.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Caching Setup",
    description:
      "Browser caching, server-side caching, and CDN integration for near-instant repeat visits.",
    link: "/contact-us",
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: "CDN Integration",
    description:
      "Cloudflare and other CDN setups to serve your assets from the closest server worldwide.",
    link: "/contact-us",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Code Minification",
    description:
      "Minify and compress CSS, JavaScript, and HTML to reduce file sizes and request times.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Performance Auditing",
    description:
      "Comprehensive PageSpeed and GTmetrix audits with detailed fix-by-fix implementation plans.",
    link: "/contact-us",
  },
];

const speedBenefits = [
  {
    icon: TrendingUp,
    title: "Better Google Rankings",
    description:
      "Page speed is a confirmed Google ranking factor — faster sites rank higher.",
  },
  {
    icon: Zap,
    title: "Lower Bounce Rate",
    description:
      "53% of users abandon pages that take more than 3 seconds to load.",
  },
  {
    icon: BarChart3,
    title: "Higher Conversions",
    description:
      "A 1-second improvement in load time can increase conversions by up to 7%.",
  },
  {
    icon: Globe,
    title: "Better Ad Quality Score",
    description:
      "Faster landing pages reduce Google Ads cost-per-click significantly.",
  },
  {
    icon: Server,
    title: "Reduced Server Load",
    description:
      "Efficient code and caching reduce hosting costs and improve uptime.",
  },
  {
    icon: Shield,
    title: "Core Web Vitals Pass",
    description:
      "Meet Google's Core Web Vitals thresholds for sustained ranking benefits.",
  },
];

const speedWhyUs = [
  {
    icon: Zap,
    title: "Deep Diagnostics",
    description:
      "Full PageSpeed, GTmetrix, and WebPageTest analysis before any fix is applied.",
  },
  {
    icon: BarChart3,
    title: "Measurable Results",
    description:
      "Before and after reports showing exact score improvements and load time reductions.",
  },
  {
    icon: Server,
    title: "CDN Specialists",
    description:
      "Certified Cloudflare partners with expertise in global content delivery.",
  },
  {
    icon: Layers,
    title: "Platform Experts",
    description:
      "Deep experience optimizing WordPress, Shopify, React, and custom-built sites.",
  },
  {
    icon: Globe,
    title: "Core Web Vitals Focus",
    description:
      "Dedicated optimization for LCP, INP, and CLS — Google's key performance signals.",
  },
  {
    icon: TrendingUp,
    title: "Ongoing Monitoring",
    description:
      "Regular performance checks to ensure speed improvements are maintained.",
  },
];

const speedTestimonials = [
  {
    name: "Praveen Kumar",
    position: "CTO, ShopEasy India",
    quote:
      "Our PageSpeed score went from 32 to 94 in one week. Bounce rate dropped by 45% and conversions jumped 22%.",
    rating: 5,
  },
  {
    name: "Sunita Agarwal",
    position: "Owner, Sunita's Boutique",
    quote:
      "My WooCommerce store was painfully slow. After their optimization, it loads in under 2 seconds. Sales are up significantly.",
    rating: 5,
  },
  {
    name: "Harish Nair",
    position: "Marketing Director, NairTech",
    quote:
      "Core Web Vitals all green across the board. Our Google Ads Quality Score improved and our CPCs dropped 30%.",
    rating: 5,
  },
];

const speedFAQ = [
  {
    q: "What is a good PageSpeed score?",
    a: "Google considers a PageSpeed Insights score of 90–100 as 'Good', 50–89 as 'Needs Improvement', and 0–49 as 'Poor'. We aim to get all our clients into the 90+ range for both mobile and desktop.",
  },
  {
    q: "What are Core Web Vitals?",
    a: "Core Web Vitals are Google's three key performance metrics: LCP (Largest Contentful Paint — loading speed), INP (Interaction to Next Paint — interactivity), and CLS (Cumulative Layout Shift — visual stability). All three must be in the 'Good' range for the best ranking impact.",
  },
  {
    q: "How much can you improve my website speed?",
    a: "Results vary by site, but we typically improve PageSpeed scores by 30–60 points and reduce load times by 50–70%. We provide a free audit showing your current scores and our expected improvement targets before you commit.",
  },
  {
    q: "Will speed optimization affect my website's appearance?",
    a: "No. Speed optimization is entirely technical — compressing files, configuring caching, optimizing images, and improving code delivery. Your website's visual design and functionality remain completely unchanged.",
  },
  {
    q: "How long does speed optimization take?",
    a: "Most speed optimization projects are completed within 5–10 business days. The timeline depends on the number of issues identified and the complexity of fixes required.",
  },
  {
    q: "Do you provide a before/after performance report?",
    a: "Yes. We document your baseline scores from PageSpeed Insights, GTmetrix, and WebPageTest before starting. After optimization, we provide a detailed comparison report showing all improvements achieved.",
  },
];

export default function SpeedOptimizationPage() {
  useEffect(() => {
    document.title =
      "Website Speed Optimization Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional website speed optimization in Guntur and Hyderabad. Core Web Vitals, PageSpeed improvements, CDN setup, image optimization. Get your free audit.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Speed Optimization" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Website Speed Optimization Services"
        subtitle="Web Services"
        description="Transform your slow website into a lightning-fast performance machine. Core Web Vitals, PageSpeed 90+, CDN setup, and image optimization for better rankings."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Website Speed Optimization?"
        paragraphs={[
          "Website speed optimization is the technical process of reducing your website's load time and improving its performance scores. Google's Core Web Vitals are now a direct ranking factor — slow websites are penalized in search results and lose visitors to faster competitors.",
          "At Sri Vasundhara Solutions, we conduct comprehensive speed audits and implement targeted fixes: image optimization, caching setup, CDN integration, code minification, and Core Web Vitals improvements to get your site scoring 90+ on PageSpeed Insights.",
        ]}
        bullets={[
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Core Web Vitals",
            text: "LCP, INP, and CLS improvements to meet Google's benchmarks.",
          },
          {
            icon: <Image className="h-6 w-6" />,
            title: "Image Optimization",
            text: "WebP conversion, lazy loading, and responsive images.",
          },
          {
            icon: <Server className="h-6 w-6" />,
            title: "CDN Setup",
            text: "Global content delivery for fast loading from anywhere.",
          },
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Caching",
            text: "Browser and server caching for near-instant repeat visits.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={speedBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="Speed Optimization Services"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={speedWhyUs} />

      <TestimonialCards testimonials={speedTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={speedFAQ} />

      <ServiceCTA
        heading="Ready To Speed Up Your Website?"
        subtext="Get a free speed audit and see exactly what's slowing down your website and costing you rankings."
      />
    </div>
  );
}
