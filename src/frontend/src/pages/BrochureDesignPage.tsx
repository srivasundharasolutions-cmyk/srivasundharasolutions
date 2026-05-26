import {
  BarChart3,
  BookOpen,
  FileText,
  Globe,
  Layers,
  Palette,
  Printer,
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
    icon: <BookOpen className="h-6 w-6" />,
    title: "Tri-Fold Brochures",
    description:
      "Classic tri-fold brochures for services, products, and company introductions with premium print finishing.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Bi-Fold Brochures",
    description:
      "Clean, impactful bi-fold designs for catalogs, corporate profiles, and event programs.",
    link: "/contact-us",
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Digital Brochures",
    description:
      "Interactive PDF and digital flip-book brochures for email campaigns and website downloads.",
    link: "/contact-us",
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: "Company Profiles",
    description:
      "Professional company profile designs that communicate your story, values, and capabilities.",
    link: "/contact-us",
  },
  {
    icon: <Printer className="h-6 w-6" />,
    title: "Product Catalogues",
    description:
      "Detailed product catalogue designs with consistent layouts, pricing tables, and photography.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Annual Reports",
    description:
      "Premium annual report designs that communicate performance, governance, and future vision.",
    link: "/contact-us",
  },
];

const brochureBenefits = [
  {
    icon: TrendingUp,
    title: "Stronger Sales Tool",
    description:
      "Professional brochures support sales conversations and leave a lasting impression.",
  },
  {
    icon: Globe,
    title: "Multi-Channel Use",
    description:
      "Print and digital versions that work at events, in-store, by email, and online.",
  },
  {
    icon: Palette,
    title: "Brand Reinforcement",
    description:
      "Consistent brand presentation across every page and every fold.",
  },
  {
    icon: BarChart3,
    title: "Credibility Builder",
    description:
      "Premium design signals professionalism and builds immediate trust with prospects.",
  },
  {
    icon: FileText,
    title: "Information-Rich",
    description:
      "Brochures convey depth that a business card or social post cannot achieve.",
  },
  {
    icon: Printer,
    title: "Print Ready",
    description:
      "All files delivered print-ready with bleed, crop marks, and CMYK color profiles.",
  },
];

const brochureWhyUs = [
  {
    icon: Palette,
    title: "Premium Design Quality",
    description:
      "High-end layouts with visual hierarchy, white space, and typographic excellence.",
  },
  {
    icon: BookOpen,
    title: "Content Consultation",
    description:
      "We advise on content structure and copywriting to maximize impact.",
  },
  {
    icon: Printer,
    title: "Print-Ready Files",
    description:
      "All files delivered print-ready with CMYK profiles, bleed, and crop marks.",
  },
  {
    icon: Globe,
    title: "Digital Versions",
    description:
      "Interactive digital PDF versions included for email and web distribution.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description: "Standard brochures delivered in 5–7 business days.",
  },
  {
    icon: TrendingUp,
    title: "Unlimited Revisions",
    description:
      "We refine every design until you are completely satisfied with the result.",
  },
];

const brochureTestimonials = [
  {
    name: "Anil Sharma",
    position: "Sales Director, Sharma Builders",
    quote:
      "Our new company brochure looks absolutely premium. Every prospect we hand it to is visibly impressed. Sales meetings converted much better.",
    rating: 5,
  },
  {
    name: "Rekha Nair",
    position: "CEO, Nair Dental Clinics",
    quote:
      "The service brochure design is elegant, clear, and brand-perfect. The digital PDF version is also fantastic for email campaigns.",
    rating: 5,
  },
  {
    name: "Suresh Pillai",
    position: "Founder, Pillai Hotels",
    quote:
      "Best brochure designers in Guntur. Our hotel brochure got compliments from every travel agent. Drives real bookings.",
    rating: 5,
  },
];

const brochureFAQ = [
  {
    q: "What types of brochures can you design?",
    a: "We design all types: tri-fold, bi-fold, z-fold, gatefold, and single-page flyers for print, as well as interactive PDF and digital flip-book brochures for digital distribution.",
  },
  {
    q: "How long does brochure design take?",
    a: "A standard tri-fold or bi-fold brochure takes 5‗7 business days. Multi-page catalogues and company profiles take 7–14 days depending on the number of pages and content provided.",
  },
  {
    q: "Do I need to provide the content and copy?",
    a: "You can provide the content or we can help. We offer content consultation and basic copywriting as an add-on service. The more detail you provide about your services, the better we can structure the brochure.",
  },
  {
    q: "What files are included for printing?",
    a: "We deliver print-ready PDF files with proper bleed, crop marks, CMYK color profiles, and 300 DPI resolution. We also include the editable source files in AI or InDesign format.",
  },
  {
    q: "Can I use the brochure digitally as well?",
    a: "Yes. We create an RGB-optimized version for digital use alongside the print-ready CMYK version. We also create an interactive PDF with clickable links for email and website distribution.",
  },
  {
    q: "Can you match the brochure design to our existing brand?",
    a: "Absolutely. We work from your brand guidelines, logo, and color palette. If you don't have formal guidelines, we analyze your existing materials to create a consistent, harmonious design.",
  },
];

export default function BrochureDesignPage() {
  useEffect(() => {
    document.title = "Brochure Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional brochure design services in Guntur and Hyderabad. Tri-fold, bi-fold, digital brochures, company profiles, and product catalogues. Get a free quote.",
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
              { label: "Brochure Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Brochure Design Services"
        subtitle="Creative Services"
        description="Premium tri-fold, bi-fold, digital brochures, company profiles, and product catalogues that make your business look impeccable on every page."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Brochure Design?"
        paragraphs={[
          "A professional brochure is a powerful sales and communication tool that delivers your brand message with depth, clarity, and visual impact. It bridges the gap between a business card and a full presentation — ideal for sales meetings, trade shows, and prospect follow-ups.",
          "At Sri Vasundhara Solutions, we design brochures that are both visually stunning and strategically structured. Every brochure is print-ready and comes with a digital version — ensuring your investment works across every channel.",
        ]}
        bullets={[
          {
            icon: <BookOpen className="h-6 w-6" />,
            title: "All Fold Types",
            text: "Tri-fold, bi-fold, z-fold, gatefold, and custom formats.",
          },
          {
            icon: <Printer className="h-6 w-6" />,
            title: "Print Ready",
            text: "CMYK, bleed, crop marks — ready for any print vendor.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Digital Versions",
            text: "Interactive PDF and flip-book versions for digital use.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Premium Layout",
            text: "Typographic excellence and visual hierarchy throughout.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={brochureBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Brochure Design Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={brochureWhyUs} />

      <TestimonialCards testimonials={brochureTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={brochureFAQ} />

      <ServiceCTA
        heading="Ready To Create A Stunning Brochure?"
        subtext="Get a free design consultation and see how a professional brochure can transform your sales conversations."
      />
    </div>
  );
}
