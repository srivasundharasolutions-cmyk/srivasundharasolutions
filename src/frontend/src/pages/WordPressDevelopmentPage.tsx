import {
  Code,
  Globe,
  Layout,
  Lock,
  Palette,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Wrench,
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
    icon: <Code className="h-6 w-6" />,
    title: "Custom WordPress Themes",
    description:
      "Pixel-perfect custom themes built from scratch to match your brand identity and business goals.",
    link: "/contact-us",
  },
  {
    icon: <ShoppingCart className="h-6 w-6" />,
    title: "WooCommerce Stores",
    description:
      "Feature-rich e-commerce solutions with secure payments, inventory management, and mobile shopping.",
    link: "/contact-us",
  },
  {
    icon: <Wrench className="h-6 w-6" />,
    title: "Plugin Development",
    description:
      "Custom WordPress plugins tailored to your specific functionality and integration requirements.",
    link: "/contact-us",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Performance Optimization",
    description:
      "Speed optimization, caching setup, and Core Web Vitals improvements for top Google rankings.",
    link: "/contact-us",
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: "Security Hardening",
    description:
      "Comprehensive WordPress security audits, malware removal, firewalls, and ongoing protection.",
    link: "/contact-us",
  },
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: "WordPress Migration",
    description:
      "Seamless website migrations to WordPress from any platform with zero data loss.",
    link: "/contact-us",
  },
];

const wpBenefits = [
  {
    icon: Globe,
    title: "Full Customization",
    description:
      "Every element customized to your brand — no templates, no compromises.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description:
      "Flawless performance across all devices with mobile-first development.",
  },
  {
    icon: Zap,
    title: "Speed Optimized",
    description:
      "Fast-loading pages that reduce bounce rates and improve user satisfaction.",
  },
  {
    icon: Lock,
    title: "Secure & Protected",
    description:
      "Enterprise-grade security measures to protect your data and visitors.",
  },
  {
    icon: Layout,
    title: "Easy Management",
    description:
      "Intuitive CMS interface so you can update content without a developer.",
  },
  {
    icon: Code,
    title: "SEO Ready",
    description:
      "Clean code structure, schema markup, and technical SEO built in from day one.",
  },
];

const wpWhyUs = [
  {
    icon: Code,
    title: "Expert Developers",
    description:
      "Certified WordPress developers with 5+ years of custom project experience.",
  },
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Unique designs that reflect your brand — never generic templates.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description:
      "Projects delivered on time with rigorous quality testing at every stage.",
  },
  {
    icon: Lock,
    title: "Security First",
    description:
      "Every site hardened against hacks, malware, and vulnerabilities.",
  },
  {
    icon: Globe,
    title: "SEO Integrated",
    description:
      "On-page SEO, structured data, and Core Web Vitals optimization included.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Designed for the mobile majority — every layout is touch-optimized.",
  },
];

const wpTestimonials = [
  {
    name: "Anand Rao",
    position: "Owner, Rao Realtors",
    quote:
      "Our WordPress site by Sri Vasundhara Solutions loads in under 2 seconds and generates daily leads. Exceptional work.",
    rating: 5,
  },
  {
    name: "Meera Patel",
    position: "Director, Bloom Wellness Clinic",
    quote:
      "The WooCommerce store they built for us is beautiful, fast, and easy to manage. Sales doubled in 2 months.",
    rating: 5,
  },
  {
    name: "Kiran Babu",
    position: "Founder, EduTech Solutions",
    quote:
      "Best WordPress developers in Hyderabad. Professional, on-time, and the code quality is outstanding.",
    rating: 5,
  },
];

const wpFAQ = [
  {
    q: "How long does WordPress development take?",
    a: "A standard WordPress business website takes 10–20 days. Complex WooCommerce stores take 20–35 days. Landing pages can be delivered in 3–7 days depending on content readiness.",
  },
  {
    q: "Do you build custom WordPress themes?",
    a: "Yes, we build 100% custom WordPress themes from scratch. We do not use pre-made templates. Every design is unique and tailored to your brand identity.",
  },
  {
    q: "Can you migrate my existing website to WordPress?",
    a: "Absolutely. We handle seamless migrations from HTML, Wix, Squarespace, Drupal, or any other platform to WordPress with zero data loss and minimal downtime.",
  },
  {
    q: "Will my WordPress site be secure?",
    a: "Yes. Every site includes security hardening — SSL setup, login protection, firewall configuration, spam prevention, and regular backup systems.",
  },
  {
    q: "Do you provide WordPress maintenance after launch?",
    a: "Yes, we offer monthly maintenance packages covering security updates, plugin updates, performance checks, backups, and content updates.",
  },
  {
    q: "Is WordPress good for e-commerce?",
    a: "WooCommerce (WordPress's e-commerce plugin) powers over 28% of all online stores globally. It's highly flexible, secure, and scalable for businesses of all sizes.",
  },
];

export default function WordPressDevelopmentPage() {
  useEffect(() => {
    document.title =
      "WordPress Website Development Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional WordPress website development in Guntur and Hyderabad. Custom themes, WooCommerce stores, plugin development, and security hardening. Get a free quote.",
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
              { label: "WordPress Development" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="WordPress Website Development Services"
        subtitle="Web Services"
        description="Custom WordPress websites, WooCommerce stores, and plugin development for businesses in Guntur and Hyderabad. Fast, secure, SEO-ready."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is WordPress Development?"
        paragraphs={[
          "WordPress powers over 43% of all websites on the internet. Professional WordPress development means building custom, high-performance websites on this platform — tailored to your brand, optimized for speed, and secured against threats.",
          "At Sri Vasundhara Solutions, we go beyond off-the-shelf themes. We build custom WordPress solutions that are uniquely yours — from bespoke themes and WooCommerce stores to custom plugins and full-site migrations.",
        ]}
        bullets={[
          {
            icon: <Code className="h-6 w-6" />,
            title: "Custom Themes",
            text: "Unique designs built from scratch — not templates.",
          },
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "WooCommerce",
            text: "Powerful e-commerce stores with payment integration.",
          },
          {
            icon: <Lock className="h-6 w-6" />,
            title: "Security",
            text: "Hardened against hackers with enterprise-grade protection.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Performance",
            text: "Sub-2-second load times for better rankings and UX.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={wpBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="WordPress Solutions We Offer"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={wpWhyUs} />

      <TestimonialCards testimonials={wpTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={wpFAQ} />

      <ServiceCTA
        heading="Ready To Build Your WordPress Website?"
        subtext="Get a free consultation and discover how a custom WordPress site can transform your online presence."
      />
    </div>
  );
}
