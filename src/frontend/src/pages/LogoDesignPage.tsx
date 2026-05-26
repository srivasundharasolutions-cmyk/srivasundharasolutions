import {
  BarChart3,
  Layers,
  Palette,
  Pencil,
  Sparkles,
  Star,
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
    title: "Wordmark Logo Design",
    description:
      "Text-based logos with custom typography that make your brand name instantly recognizable.",
    link: "/contact-us",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Icon & Symbol Logos",
    description:
      "Iconic brand symbols that communicate your brand essence at a glance, even without text.",
    link: "/contact-us",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "Combination Marks",
    description:
      "Logo designs that combine a unique symbol with brand name typography for maximum versatility.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Logo Variations",
    description:
      "Primary, secondary, and monochrome logo versions for use across all platforms and materials.",
    link: "/contact-us",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Brand Color Psychology",
    description:
      "Strategic color selection based on psychology, industry standards, and target audience.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Vector File Delivery",
    description:
      "Full-resolution AI, EPS, SVG, PNG, and PDF files for print and digital use.",
    link: "/contact-us",
  },
];

const logoBenefits = [
  {
    icon: Star,
    title: "Instant Recognition",
    description:
      "A professional logo creates immediate brand recognition and memorability.",
  },
  {
    icon: TrendingUp,
    title: "Brand Trust",
    description:
      "Professional design signals credibility and builds instant trust with customers.",
  },
  {
    icon: Palette,
    title: "Brand Consistency",
    description:
      "A strong logo anchors your visual identity across all marketing materials.",
  },
  {
    icon: Layers,
    title: "Versatile Formats",
    description:
      "Logos that work beautifully at any size — from business cards to billboards.",
  },
  {
    icon: Target,
    title: "Competitive Edge",
    description:
      "Stand out in your market with a distinctive, professionally crafted identity.",
  },
  {
    icon: Zap,
    title: "Digital Ready",
    description:
      "Optimized for websites, social media, apps, and digital advertising platforms.",
  },
];

const logoWhyUs = [
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Every logo is uniquely created from scratch — no templates, no stock icons.",
  },
  {
    icon: Target,
    title: "Strategic Thinking",
    description:
      "Design rooted in brand strategy, psychology, and competitive analysis.",
  },
  {
    icon: Layers,
    title: "Multiple Concepts",
    description:
      "3–5 distinct logo concepts presented for you to choose and refine.",
  },
  {
    icon: Star,
    title: "Unlimited Revisions",
    description:
      "We refine your chosen concept until you are completely satisfied.",
  },
  {
    icon: BarChart3,
    title: "Complete Files",
    description:
      "All formats delivered: AI, EPS, SVG, PDF, PNG on transparent backgrounds.",
  },
  {
    icon: TrendingUp,
    title: "Brand Guidelines",
    description:
      "Usage guidelines document included for consistent application everywhere.",
  },
];

const logoTestimonials = [
  {
    name: "Deepak Joshi",
    position: "Founder, Joshi Electronics",
    quote:
      "The logo they designed perfectly captures our brand. Customers recognize it instantly and it looks stunning everywhere.",
    rating: 5,
  },
  {
    name: "Pooja Anand",
    position: "Owner, Bloom Organics",
    quote:
      "I received 5 beautiful concepts to choose from. The final logo is elegant, modern, and exactly what I envisioned.",
    rating: 5,
  },
  {
    name: "Rajan Pillai",
    position: "CEO, PillaiTech Solutions",
    quote:
      "Best logo design service in Guntur. Professional process, beautiful result, and delivered every file format I needed.",
    rating: 5,
  },
];

const logoFAQ = [
  {
    q: "How many logo concepts will I receive?",
    a: "Depending on your package, you receive 3–5 distinct logo concepts. Each concept is a completely different design direction so you have genuine choices to evaluate.",
  },
  {
    q: "What file formats are included with my logo?",
    a: "You receive all professional formats: AI (editable vector), EPS (vector), SVG (web vector), PDF (print), and PNG on transparent background in multiple sizes for digital and print use.",
  },
  {
    q: "How long does logo design take?",
    a: "Initial concepts are delivered within 5–7 business days. After you select and request revisions, the final approved logo is typically delivered within 10–15 business days.",
  },
  {
    q: "Can I request changes after seeing the concepts?",
    a: "Absolutely. We offer multiple revision rounds on your chosen concept. We work with you until you are completely satisfied with the final logo design.",
  },
  {
    q: "Do I own the rights to my logo?",
    a: "Yes. Once the project is complete and payment is finalized, you own 100% of the copyright and all intellectual property rights to your logo design.",
  },
  {
    q: "Can you redesign my existing logo?",
    a: "Yes. We offer logo refresh and redesign services that modernize your existing logo while preserving brand equity and recognition elements that already resonate with your audience.",
  },
];

export default function LogoDesignPage() {
  useEffect(() => {
    document.title = "Logo Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional logo design services in Guntur and Hyderabad. Custom brand logos, icon design, wordmarks, and full vector file delivery. Get a free quote.",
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
              { label: "Logo Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Logo Design Services"
        subtitle="Creative Services"
        description="Distinctive, memorable logos that instantly communicate your brand's personality and values. Custom-crafted from strategy, delivered in every format."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Logo Design?"
        paragraphs={[
          "Your logo is the most powerful single element of your brand identity. It's the visual shorthand for everything your business stands for — appearing on your website, social media, packaging, business cards, and every customer touchpoint.",
          "At Sri Vasundhara Solutions, we create logos through a strategic design process: brand discovery, competitor analysis, concept development, and iterative refinement — delivering a final logo that is unique, timeless, and powerfully effective.",
        ]}
        bullets={[
          {
            icon: <Pencil className="h-6 w-6" />,
            title: "100% Custom",
            text: "Created from scratch for your brand — never from templates.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Strategy-Based",
            text: "Rooted in brand strategy, psychology, and market analysis.",
          },
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Multiple Concepts",
            text: "3–5 distinct design directions to choose from.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "All Formats",
            text: "AI, EPS, SVG, PDF, PNG files for every use case.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={logoBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Logo Design Solutions"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={logoWhyUs} />

      <TestimonialCards testimonials={logoTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={logoFAQ} />

      <ServiceCTA
        heading="Ready To Create Your Brand Logo?"
        subtext="Get a free brand discovery consultation and see how a professional logo can transform your business identity."
      />
    </div>
  );
}
