import {
  BarChart3,
  Building2,
  Code,
  Globe,
  Layout,
  Palette,
  RefreshCw,
  Rocket,
  Search,
  ShoppingCart,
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
    icon: <Building2 className="h-6 w-6" />,
    title: "Business Website Design",
    description:
      "Professional, SEO-ready business websites for local businesses, service providers, and consultants in Guntur and Hyderabad.",
    link: "/business-website-design",
  },
  {
    icon: <ShoppingCart className="h-6 w-6" />,
    title: "E-commerce Website",
    description:
      "Feature-rich online stores with secure payments, product management, and mobile shopping optimization.",
    link: "/ecommerce-website-design",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Landing Page Design",
    description:
      "High-converting landing pages designed for Google Ads and lead generation campaigns.",
    link: "/contact-us",
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "WordPress Development",
    description:
      "Custom WordPress websites with easy content management, plugins, and scalable architecture.",
    link: "/contact-us",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "UI/UX Design",
    description:
      "User-centered interface design that improves engagement, reduces bounce rates, and drives conversions.",
    link: "/contact-us",
  },
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: "Website Redesign",
    description:
      "Modern redesigns for outdated websites with improved speed, mobile responsiveness, and SEO performance.",
    link: "/contact-us",
  },
];

const webBenefits = [
  {
    icon: Globe,
    title: "Increase Traffic",
    description:
      "SEO-optimized websites that rank higher on Google and attract more organic visitors.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "Responsive layouts that deliver perfect experiences on every device and screen size.",
  },
  {
    icon: Search,
    title: "Better Rankings",
    description:
      "Clean code, fast loading, and structured data help your site climb search results.",
  },
  {
    icon: Zap,
    title: "Fast Loading Speed",
    description:
      "Optimized performance that reduces bounce rates and improves user satisfaction.",
  },
  {
    icon: Layout,
    title: "Higher Conversions",
    description:
      "Strategic layouts with clear CTAs that turn visitors into leads and customers.",
  },
  {
    icon: BarChart3,
    title: "Scalable Growth",
    description:
      "Websites built to grow with your business, from startup to enterprise level.",
  },
];

const webWhyUs = [
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Every website is uniquely designed to match your brand identity and business goals.",
  },
  {
    icon: Code,
    title: "Clean Code",
    description:
      "Well-structured, maintainable code that performs well and is easy to extend.",
  },
  {
    icon: Search,
    title: "SEO Built-In",
    description:
      "On-page SEO, schema markup, and technical optimization included from day one.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description:
      "Flawless display and functionality across desktops, tablets, and smartphones.",
  },
  {
    icon: Zap,
    title: "Speed Optimized",
    description:
      "Lightning-fast load times through image optimization, caching, and clean assets.",
  },
  {
    icon: Globe,
    title: "Local SEO Ready",
    description:
      "Structured for local search success in Guntur, Hyderabad, and surrounding areas.",
  },
];

const webTestimonials = [
  {
    name: "Rajesh Kumar",
    position: "Owner, RK Real Estate",
    quote:
      "Sri Vasundhara Solutions built a stunning website for our real estate business. We now get 3x more inquiries every month.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    position: "Director, HealthFirst Clinic",
    quote:
      "Our new clinic website is fast, mobile-friendly, and ranks on page one for local searches. Highly recommended.",
    rating: 5,
  },
  {
    name: "Suresh Reddy",
    position: "Founder, TechStart India",
    quote:
      "Best website design company in Guntur. They delivered on time with clean code and excellent support.",
    rating: 5,
  },
];

const webFAQ = [
  {
    q: "How much does a website cost in Guntur?",
    a: "Website pricing depends on the scope and requirements. Basic business websites, e-commerce stores, and landing pages are available at different price points. Contact us for a free quote tailored to your specific needs.",
  },
  {
    q: "How long does it take to build a website?",
    a: "A standard business website takes 7–14 days. E-commerce websites take 15–30 days. Landing pages can be delivered within 3–5 days. The timeline depends on content readiness and revision cycles.",
  },
  {
    q: "Do you provide website maintenance?",
    a: "Yes, we offer monthly website maintenance packages including security updates, performance optimization, content updates, and technical support.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Absolutely. Every website we build uses a mobile-first responsive design approach, ensuring perfect display and functionality on all devices.",
  },
  {
    q: "Do you include SEO with website design?",
    a: "Yes, all our websites include foundational SEO: proper heading structure, meta tags, schema markup, fast load times, and internal linking from day one.",
  },
];

export default function WebsiteDesignPage() {
  useEffect(() => {
    document.title =
      "Website Design & Development Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional website design and development services in Guntur and Hyderabad. Fast, SEO-friendly, mobile-first websites for businesses. Get a free quote.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[{ label: "Home", href: "/" }, { label: "Website Design" }]}
          />
        </div>
      </div>

      <ServiceHero
        title="Website Design & Development Services"
        subtitle="Website Design"
        description="Fast, mobile-first, SEO-friendly websites that convert visitors into customers. Professional website design services in Guntur and Hyderabad for businesses of all sizes."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Website Design?"
        paragraphs={[
          "Professional website design is the process of creating visually appealing, user-friendly, and technically sound websites that help businesses establish a strong online presence. A well-designed website acts as your 24/7 digital storefront, building credibility and driving conversions.",
          "At Sri Vasundhara Solutions, we combine modern design principles with technical SEO best practices. Every website we build is mobile-responsive, fast-loading, and optimized for search engines from day one.",
        ]}
        bullets={[
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Online Presence",
            text: "Establish credibility and reach customers across Guntur and Hyderabad.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile First",
            text: "Over 70% of users browse on mobile. We design for mobile first.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "SEO Ready",
            text: "Built-in optimization for Google rankings and organic traffic.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Fast Performance",
            text: "Lightning-fast load times that improve user experience and rankings.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={webBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="What We Do"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={webWhyUs} />

      <TestimonialCards testimonials={webTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={webFAQ} />

      <ServiceCTA
        heading="Ready To Build Your Website?"
        subtext="Get a free consultation and discover how a professional website can transform your business."
      />
    </div>
  );
}
