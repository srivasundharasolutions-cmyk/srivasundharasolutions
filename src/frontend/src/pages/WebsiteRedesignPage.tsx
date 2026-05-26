import {
  BarChart3,
  Globe,
  Layers,
  Palette,
  RefreshCw,
  Rocket,
  Smartphone,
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
    icon: <Palette className="h-6 w-6" />,
    title: "Visual Modernization",
    description:
      "Complete visual overhaul with modern design language, updated typography, and premium gradients.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Mobile Optimization",
    description:
      "Full mobile-first responsive rebuild for flawless performance on every device.",
    link: "/contact-us",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Speed Improvements",
    description:
      "Performance audit and optimization to achieve sub-3-second load times and better Core Web Vitals.",
    link: "/contact-us",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "SEO Preservation",
    description:
      "Full SEO migration to preserve existing rankings while improving technical structure.",
    link: "/contact-us",
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Conversion Rate Optimization",
    description:
      "Redesigned CTAs, forms, and user flows to maximize lead generation and sales.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Content Restructuring",
    description:
      "Strategic reorganization of content for better user experience and SEO performance.",
    link: "/contact-us",
  },
];

const redesignBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Conversions",
    description:
      "Modern redesigns typically increase conversion rates by 30–150% within 90 days.",
  },
  {
    icon: Smartphone,
    title: "Mobile Performance",
    description:
      "Reach the 70%+ of users who browse on mobile with a flawless experience.",
  },
  {
    icon: Zap,
    title: "Faster Loading",
    description:
      "Speed optimization reduces bounce rates and improves Google rankings.",
  },
  {
    icon: Globe,
    title: "Better SEO",
    description:
      "Clean code structure and technical improvements boost organic search performance.",
  },
  {
    icon: BarChart3,
    title: "Improved Analytics",
    description:
      "Better tracking setup for data-driven decisions and campaign optimization.",
  },
  {
    icon: RefreshCw,
    title: "Brand Refresh",
    description:
      "Modern design that reflects your current brand and impresses potential customers.",
  },
];

const redesignWhyUs = [
  {
    icon: Palette,
    title: "Strategy First",
    description:
      "We start with a full audit before redesigning — no assumptions, only data.",
  },
  {
    icon: Globe,
    title: "SEO Protected",
    description:
      "Full redirect mapping and SEO migration to protect your existing rankings.",
  },
  {
    icon: Zap,
    title: "Performance Driven",
    description:
      "Every redesign is optimized for Core Web Vitals and PageSpeed scores.",
  },
  {
    icon: Smartphone,
    title: "Mobile Expert",
    description:
      "Mobile-first design philosophy for the modern majority of web users.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Focused",
    description:
      "Redesigned to generate more leads and sales, not just to look better.",
  },
  {
    icon: BarChart3,
    title: "Transparent Process",
    description:
      "Regular updates, previews, and reviews throughout the redesign process.",
  },
];

const redesignTestimonials = [
  {
    name: "Karthik Sharma",
    position: "Founder, KS Consultancy",
    quote:
      "Our leads tripled within 60 days of the redesign. The new website is fast, modern, and converts brilliantly.",
    rating: 5,
  },
  {
    name: "Nandini Reddy",
    position: "CEO, NR Fashions",
    quote:
      "Complete transformation — from outdated and slow to fast, beautiful, and mobile-perfect. Our online sales doubled.",
    rating: 5,
  },
  {
    name: "Vijay Babu",
    position: "Director, VB Engineering",
    quote:
      "Best website redesign service in Hyderabad. They preserved our SEO rankings while modernizing the entire site.",
    rating: 5,
  },
];

const redesignFAQ = [
  {
    q: "Will my SEO rankings be affected during the redesign?",
    a: "With proper planning, a redesign should improve your SEO, not hurt it. We create a full URL redirect map, preserve existing meta data, maintain your keyword strategy, and implement technical improvements that boost rankings.",
  },
  {
    q: "How long does a website redesign take?",
    a: "A standard business website redesign takes 3–6 weeks. Complex sites with e-commerce, custom features, or large content migrations may take 6–12 weeks.",
  },
  {
    q: "Can you keep my existing content during the redesign?",
    a: "Yes. We can migrate all your existing content — text, images, blog posts, products — into the new design. We also provide content improvement recommendations as part of our process.",
  },
  {
    q: "Will the new website be mobile-friendly?",
    a: "Absolutely. Every website we redesign uses a mobile-first approach, ensuring perfect display and full functionality on smartphones, tablets, and all screen sizes.",
  },
  {
    q: "Can I see a preview before the new site goes live?",
    a: "Yes. We build your redesigned website on a staging server first. You review and approve everything before we migrate to your live domain — there's no risk to your current site.",
  },
  {
    q: "What if I only want to update certain parts of my website?",
    a: "We offer partial redesigns too. We can update specific sections — the homepage, landing pages, or specific service pages — without redesigning the entire site if that better fits your budget and goals.",
  },
];

export default function WebsiteRedesignPage() {
  useEffect(() => {
    document.title = "Website Redesign Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional website redesign services in Guntur and Hyderabad. Modernize outdated websites, improve mobile performance, and boost conversion rates. Free audit.",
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
              { label: "Website Redesign" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Website Redesign Services"
        subtitle="Web Services"
        description="Transform your outdated website into a modern, fast, conversion-optimized platform. Mobile-first redesigns that protect your SEO and multiply your leads."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Website Redesign?"
        paragraphs={[
          "Website redesign is the strategic overhaul of an existing website's visual design, user experience, and technical structure. It goes beyond just a new look — a professional redesign improves speed, mobile performance, SEO, and conversion rates simultaneously.",
          "At Sri Vasundhara Solutions, we start every redesign with a comprehensive audit of your current site. We identify what's working, what's hurting your rankings, and where visitors are dropping off — then rebuild with precision to fix every issue.",
        ]}
        bullets={[
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Modern Design",
            text: "Premium, on-trend visual design that impresses every visitor.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile First",
            text: "Perfect performance on every device, especially smartphones.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "SEO Protected",
            text: "Full redirect mapping and SEO migration included.",
          },
          {
            icon: <Rocket className="h-6 w-6" />,
            title: "Conversion Boosted",
            text: "Redesigned CTAs and flows to maximize leads and sales.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={redesignBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="What Our Redesign Covers"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={redesignWhyUs} />

      <TestimonialCards testimonials={redesignTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={redesignFAQ} />

      <ServiceCTA
        heading="Ready To Modernize Your Website?"
        subtext="Get a free website audit and see exactly what's holding your current site back from peak performance."
      />
    </div>
  );
}
