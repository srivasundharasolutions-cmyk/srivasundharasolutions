import {
  BarChart3,
  Globe,
  Image,
  Layers,
  Palette,
  Pencil,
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
    icon: <Palette className="h-6 w-6" />,
    title: "Social Media Graphics",
    description:
      "Eye-catching posts, banners, stories, and ads designed for every social platform.",
    link: "/contact-us",
  },
  {
    icon: <Pencil className="h-6 w-6" />,
    title: "Marketing Materials",
    description:
      "Brochures, flyers, leaflets, and print collateral that make your brand stand out.",
    link: "/contact-us",
  },
  {
    icon: <Image className="h-6 w-6" />,
    title: "Digital Illustrations",
    description:
      "Custom illustrations, icons, and infographics that visually communicate complex ideas.",
    link: "/contact-us",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Digital Ad Creatives",
    description:
      "High-conversion display ads, banner ads, and Google/Meta ad creatives.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Packaging Design",
    description:
      "Product packaging, label design, and unboxing experiences that drive sales.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Presentations",
    description:
      "Professional PowerPoint and pitch deck designs that impress investors and clients.",
    link: "/contact-us",
  },
];

const graphicBenefits = [
  {
    icon: TrendingUp,
    title: "Stronger Brand Identity",
    description:
      "Consistent graphic design builds a cohesive brand that customers instantly recognize.",
  },
  {
    icon: BarChart3,
    title: "Higher Engagement",
    description:
      "Visual content gets 94% more views than text-only content across all platforms.",
  },
  {
    icon: Palette,
    title: "Professional Perception",
    description:
      "High-quality design signals professionalism and builds immediate trust.",
  },
  {
    icon: Globe,
    title: "Better Conversions",
    description:
      "Compelling visuals increase ad click-through rates and landing page conversions.",
  },
  {
    icon: Smartphone,
    title: "Social Media Impact",
    description:
      "Platform-optimized graphics drive more shares, saves, and follower growth.",
  },
  {
    icon: Zap,
    title: "Fast Production",
    description:
      "Quick turnaround times to support your campaigns and content calendar.",
  },
];

const graphicWhyUs = [
  {
    icon: Palette,
    title: "Brand Consistency",
    description:
      "Every piece we create follows your brand guidelines for a unified visual identity.",
  },
  {
    icon: Pencil,
    title: "Expert Designers",
    description:
      "5+ years of experience across print, digital, social, and advertising design.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Most graphic design requests delivered within 24–48 hours.",
  },
  {
    icon: Layers,
    title: "All Formats",
    description:
      "Print-ready and digital-ready files delivered in every format you need.",
  },
  {
    icon: TrendingUp,
    title: "Conversion Focused",
    description:
      "Designs that don't just look good — they persuade, engage, and convert.",
  },
  {
    icon: BarChart3,
    title: "Unlimited Revisions",
    description:
      "We refine every design until you are completely satisfied with the result.",
  },
];

const graphicTestimonials = [
  {
    name: "Swati Reddy",
    position: "Marketing Manager, Reddy Fashions",
    quote:
      "Our Instagram engagement tripled after switching to Sri Vasundhara's graphic design service. The quality is outstanding.",
    rating: 5,
  },
  {
    name: "Mohan Das",
    position: "Owner, Das Pharmaceuticals",
    quote:
      "Their brochure and packaging designs look incredibly professional. Completely transformed how our brand is perceived.",
    rating: 5,
  },
  {
    name: "Kavita Singh",
    position: "CEO, Singh Textiles",
    quote:
      "Best graphic design agency in Guntur. Fast, professional, and they truly understand brand consistency.",
    rating: 5,
  },
];

const graphicFAQ = [
  {
    q: "What types of graphic design do you offer?",
    a: "We offer a full range of graphic design services including social media graphics, digital ads, print materials (brochures, flyers, banners), packaging design, presentations, infographics, and custom illustrations.",
  },
  {
    q: "How long does graphic design take?",
    a: "Turnaround times vary by project complexity. Simple social media graphics are typically delivered within 24–48 hours. Brochures and complex multi-page materials take 3‗5 days. Rush delivery is available.",
  },
  {
    q: "What file formats will I receive?",
    a: "We deliver in all formats you need: print-ready PDF and AI files for print materials, and PNG, JPG, and WebP for digital use. All source files are included.",
  },
  {
    q: "Can you create graphics that match my existing branding?",
    a: "Absolutely. We work from your brand guidelines, existing logo, and color palette to create perfectly consistent designs that feel like a natural extension of your brand identity.",
  },
  {
    q: "Do you offer ongoing graphic design retainers?",
    a: "Yes. Our monthly design retainer packages are popular with businesses that need regular content for social media, advertising, and marketing. Contact us for a customized retainer quote.",
  },
  {
    q: "Can you help design my Google or Facebook ads?",
    a: "Yes. We design conversion-focused display ads, social media ads, and banner ad sets in all required sizes for Google Display Network, Facebook, Instagram, and LinkedIn.",
  },
];

export default function GraphicDesignPage() {
  useEffect(() => {
    document.title = "Graphic Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional graphic design services in Guntur and Hyderabad. Social media graphics, marketing materials, digital ads, packaging, and illustrations. Get a free quote.",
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
              { label: "Graphic Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Graphic Design Services"
        subtitle="Creative Services"
        description="High-impact visual design for print and digital. Social media graphics, marketing materials, digital ads, packaging, and illustrations that build brands and drive results."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Graphic Design?"
        paragraphs={[
          "Graphic design is the visual communication of your brand's message across every medium. From social media posts to printed brochures, professional design creates a consistent, compelling brand presence that builds trust and drives engagement.",
          "At Sri Vasundhara Solutions, our graphic designers combine creative artistry with strategic thinking — every design serves a business purpose. We create visuals that not only look premium but also communicate effectively, convert audiences, and reinforce your brand identity.",
        ]}
        bullets={[
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Brand Consistent",
            text: "Every design follows your brand guidelines for visual unity.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Print & Digital",
            text: "Optimized for both print materials and digital platforms.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Fast Delivery",
            text: "24–48 hour turnaround for most design requests.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Conversion Focused",
            text: "Designed to engage, persuade, and drive action.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={graphicBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Graphic Design Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={graphicWhyUs} />

      <TestimonialCards testimonials={graphicTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={graphicFAQ} />

      <ServiceCTA
        heading="Ready To Elevate Your Brand Visuals?"
        subtext="Get a free design consultation and see how professional graphics can transform your brand's impact."
      />
    </div>
  );
}
