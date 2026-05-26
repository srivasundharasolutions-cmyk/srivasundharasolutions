import {
  BarChart3,
  Globe,
  Mail,
  Palette,
  PhoneCall,
  Search,
  Smartphone,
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
    title: "Custom Design",
    description:
      "Unique, brand-aligned designs that make your business stand out from competitors.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Mobile Responsive Layout",
    description:
      "Flawless display and functionality across all devices, from phones to desktops.",
    link: "/contact-us",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "SEO-Friendly Structure",
    description:
      "Clean code, proper headings, and schema markup built in from the ground up.",
    link: "/contact-us",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Fast Loading Speed",
    description:
      "Optimized images, caching, and minimal code for lightning-fast page loads.",
    link: "/contact-us",
  },
  {
    icon: <Mail className="h-6 w-6" />,
    title: "Contact Forms & CTAs",
    description:
      "Strategic lead capture forms and call-to-action buttons that drive inquiries.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Google Analytics Integration",
    description:
      "Track visitor behavior, conversions, and campaign performance with detailed analytics.",
    link: "/contact-us",
  },
];

const businessBenefits = [
  {
    icon: Globe,
    title: "Credibility Boost",
    description:
      "A professional website builds instant trust with potential customers and partners.",
  },
  {
    icon: Search,
    title: "Google Visibility",
    description:
      "SEO-ready structure helps your business appear in local search results.",
  },
  {
    icon: Zap,
    title: "Better User Experience",
    description:
      "Fast, intuitive websites keep visitors engaged and reduce bounce rates.",
  },
  {
    icon: PhoneCall,
    title: "More Leads",
    description:
      "Built-in contact forms and click-to-call buttons convert visitors into inquiries.",
  },
  {
    icon: Smartphone,
    title: "Mobile Reach",
    description:
      "Capture the growing mobile audience with responsive, touch-friendly design.",
  },
  {
    icon: BarChart3,
    title: "Data Insights",
    description: "Analytics integration shows what works and where to improve.",
  },
];

const businessWhyUs = [
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "No templates. Every business website is designed uniquely for your brand.",
  },
  {
    icon: Search,
    title: "SEO Foundation",
    description:
      "Technical SEO, meta tags, and structured data included from day one.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Responsive design that looks and works perfectly on every screen size.",
  },
  {
    icon: Zap,
    title: "Speed Optimized",
    description:
      "Fast-loading pages that improve rankings and user satisfaction.",
  },
  {
    icon: PhoneCall,
    title: "Lead Focused",
    description:
      "Strategic placement of forms, CTAs, and contact options to maximize inquiries.",
  },
  {
    icon: Globe,
    title: "Local SEO Ready",
    description: "Optimized for Guntur and Hyderabad local search visibility.",
  },
];

const businessTestimonials = [
  {
    name: "Anitha Devi",
    position: "Owner, Sri Lakshmi Dental Clinic",
    quote:
      "Our new business website brought in 40% more patient appointments within two months. Professional and reliable service.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    position: "Director, Guntur Logistics",
    quote:
      "The website they built is fast, mobile-friendly, and generates consistent leads. Best investment for our business.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    position: "Owner, RK Real Estate",
    quote:
      "From design to launch, the process was smooth. Our real estate website now ranks on page one for local searches.",
    rating: 5,
  },
];

const businessFAQ = [
  {
    q: "Why does my business need a professional website?",
    a: "A professional website builds credibility, improves Google visibility, and generates leads 24/7. It is your most powerful marketing asset.",
  },
  {
    q: "How long does it take to build a business website?",
    a: "A standard business website takes 7–14 days from design approval to launch. The timeline depends on content readiness and feedback cycles.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Yes, every website we build uses a mobile-first responsive design approach, ensuring perfect functionality on all devices.",
  },
  {
    q: "Do you include SEO with the website?",
    a: "Absolutely. All business websites include foundational SEO: proper heading structure, meta tags, schema markup, fast load times, and internal linking.",
  },
  {
    q: "Can I update the website content myself?",
    a: "Yes, we build websites on user-friendly platforms like WordPress, allowing you to easily update text, images, and pages without coding knowledge.",
  },
];

export default function BusinessWebsitePage() {
  useEffect(() => {
    document.title =
      "Business Website Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional business website design services in Guntur and Hyderabad. SEO-friendly, mobile-responsive websites that generate leads. Get a free quote today.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Website Design", href: "/website-design" },
              { label: "Business Website Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Business Website Design Services"
        subtitle="Business Website"
        description="A professional website is your strongest 24/7 marketing tool. We design fast, beautiful, SEO-ready business websites tailored for Guntur and Hyderabad businesses."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Business Website Design?"
        paragraphs={[
          "Business website design focuses on creating professional, credible, and conversion-oriented websites for local businesses, service providers, and consultants. Unlike generic templates, a custom business website is built around your specific goals and target audience.",
          "At Sri Vasundhara Solutions, we design business websites that do more than look good. Every site is optimized for search engines, built for speed, and structured to convert visitors into leads and customers.",
        ]}
        bullets={[
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Credibility",
            text: "Build trust with potential customers through professional design.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "Visibility",
            text: "Rank on Google for local searches in Guntur and Hyderabad.",
          },
          {
            icon: <PhoneCall className="h-6 w-6" />,
            title: "Lead Generation",
            text: "Convert visitors into inquiries with strategic CTAs and forms.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile Reach",
            text: "Capture mobile users with responsive, touch-friendly design.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={businessBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="What We Do"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={businessWhyUs} />

      <TestimonialCards testimonials={businessTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={businessFAQ} />

      <ServiceCTA
        heading="Ready To Build Your Business Website?"
        subtext="Get a free consultation and launch a website that drives real business results."
      />
    </div>
  );
}
