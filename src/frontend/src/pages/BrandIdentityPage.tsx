import {
  BarChart3,
  BookOpen,
  Globe,
  Layers,
  Palette,
  Pencil,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SMM_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <Pencil className="h-6 w-6" />,
    title: "Brand Strategy",
    description:
      "Comprehensive brand strategy defining your positioning, voice, values, and target audience.",
    link: "/contact-us",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "Visual Identity System",
    description:
      "Complete visual identity including logo, color palette, typography, and iconography.",
    link: "/contact-us",
  },
  {
    icon: <BookOpen className="h-6 w-6" />,
    title: "Brand Guidelines",
    description:
      "Comprehensive brand guidelines document covering usage rules for every application.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Stationery Design",
    description:
      "Business cards, letterheads, envelopes, and branded stationery for professional correspondence.",
    link: "/contact-us",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Digital Brand Assets",
    description:
      "Social media profile kits, email signatures, and digital brand asset libraries.",
    link: "/contact-us",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Brand Audit & Refresh",
    description:
      "Analysis of your existing brand followed by strategic refresh recommendations and implementation.",
    link: "/contact-us",
  },
];

const brandBenefits = [
  {
    icon: TrendingUp,
    title: "Increased Brand Value",
    description:
      "Strong brand identity increases perceived business value by up to 3x.",
  },
  {
    icon: Target,
    title: "Better Customer Trust",
    description:
      "Consistent, professional branding builds immediate trust and credibility.",
  },
  {
    icon: Globe,
    title: "Competitive Differentiation",
    description: "A distinctive identity sets you apart in crowded markets.",
  },
  {
    icon: Palette,
    title: "Brand Consistency",
    description:
      "Guidelines ensure consistent brand application across all touchpoints.",
  },
  {
    icon: BarChart3,
    title: "Higher Price Premium",
    description:
      "Strong brands command premium pricing and attract better clients.",
  },
  {
    icon: Layers,
    title: "Employee Pride",
    description:
      "A compelling brand identity attracts top talent and boosts team morale.",
  },
];

const brandWhyUs = [
  {
    icon: Target,
    title: "Strategy First",
    description:
      "We start with brand strategy before any visual design begins.",
  },
  {
    icon: Palette,
    title: "Holistic Approach",
    description:
      "From positioning to print, we handle every aspect of your brand identity.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Guidelines",
    description:
      "Detailed brand guidelines ensure perfect consistency across all applications.",
  },
  {
    icon: Zap,
    title: "Fast Execution",
    description:
      "Full brand identity delivered in 3–6 weeks with structured feedback rounds.",
  },
  {
    icon: Globe,
    title: "Digital-Ready",
    description:
      "Brand assets optimized for all digital platforms and marketing channels.",
  },
  {
    icon: TrendingUp,
    title: "ROI-Focused",
    description:
      "Brand investment that pays back through higher conversions and customer loyalty.",
  },
];

const brandTestimonials = [
  {
    name: "Varun Shetty",
    position: "CEO, Shetty Healthcare Group",
    quote:
      "Our new brand identity completely transformed how patients and partners perceive us. Premium quality and strategic thinking throughout.",
    rating: 5,
  },
  {
    name: "Lalitha Kumari",
    position: "Founder, LaKu Fashion House",
    quote:
      "From the logo to the brand guidelines — everything is cohesive, beautiful, and exactly reflects our luxury positioning.",
    rating: 5,
  },
  {
    name: "Ajay Rao",
    position: "Director, Rao Tech Solutions",
    quote:
      "Best brand identity design in Hyderabad. The brand guidelines they created are used by our entire marketing team every day.",
    rating: 5,
  },
];

const brandFAQ = [
  {
    q: "What does brand identity design include?",
    a: "Our brand identity packages include brand strategy, logo design (with all variations), color palette, typography system, brand voice guidelines, stationery design (business cards, letterhead), social media profile kits, and a comprehensive brand guidelines document.",
  },
  {
    q: "How is brand identity different from a logo?",
    a: "A logo is a single element of brand identity. Full brand identity is a complete visual and communication system: logo, colors, typography, patterns, photography style, tone of voice, and usage guidelines that work together to create a unified brand experience.",
  },
  {
    q: "How long does brand identity design take?",
    a: "A full brand identity project typically takes 3–6 weeks depending on complexity. The process includes a discovery session, strategy development, visual concept presentations, revisions, and final delivery of all assets.",
  },
  {
    q: "Can you rebrand an existing business?",
    a: "Yes. We manage full rebrands including brand audits, stakeholder interviews, strategic repositioning, and complete visual identity redesign — all managed carefully to retain equity while evolving your brand.",
  },
  {
    q: "What files are included in the final brand package?",
    a: "You receive all logo files (AI, EPS, SVG, PDF, PNG), typography files, a digital color palette specification, a comprehensive brand guidelines PDF, and all stationery design files — print-ready and web-ready.",
  },
  {
    q: "Do you work with startups or only established businesses?",
    a: "We work with both. Startups benefit enormously from getting brand identity right from the beginning. We have brand packages designed for startups, growth-stage businesses, and established companies seeking a refresh.",
  },
];

export default function BrandIdentityPage() {
  useEffect(() => {
    document.title =
      "Brand Identity Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional brand identity design services in Guntur and Hyderabad. Brand strategy, visual identity, logo design, brand guidelines, and complete brand systems.",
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
              { label: "Brand Identity Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Brand Identity Design Services"
        subtitle="Creative Services"
        description="Complete brand identity systems built on strategy. Logo, color palette, typography, guidelines, and digital assets that create a powerful, unified brand presence."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Brand Identity Design?"
        paragraphs={[
          "Brand identity is the complete visual and communicative system that represents your business — everything a customer sees, reads, or experiences when they interact with your brand. It goes far beyond a logo to encompass colors, typography, imagery style, tone of voice, and brand guidelines that govern how your identity is applied everywhere.",
          "At Sri Vasundhara Solutions, we build brand identities on a foundation of strategy. We start with discovery and positioning, develop a visual language that reflects your brand's essence, and deliver a comprehensive system your entire team can apply consistently.",
        ]}
        bullets={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Strategy First",
            text: "Brand positioning and strategy defined before visual design.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Complete System",
            text: "Logo, colors, typography, and guidelines in one package.",
          },
          {
            icon: <BookOpen className="h-6 w-6" />,
            title: "Brand Guidelines",
            text: "Comprehensive usage rules for consistent application everywhere.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Digital Ready",
            text: "All assets optimized for web, social, print, and advertising.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={brandBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Brand Identity Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={brandWhyUs} />

      <TestimonialCards testimonials={brandTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={brandFAQ} />

      <ServiceCTA
        heading="Ready To Build Your Brand Identity?"
        subtext="Get a free brand discovery consultation and see how a strong identity can transform your business value."
      />
    </div>
  );
}
