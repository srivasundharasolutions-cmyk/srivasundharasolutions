import {
  BarChart3,
  Globe,
  Image,
  Layers,
  Palette,
  Printer,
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
    icon: <Globe className="h-6 w-6" />,
    title: "Digital Ad Banners",
    description:
      "Display ad banners in all Google Display Network sizes for maximum reach and click-throughs.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Social Media Banners",
    description:
      "Platform-optimized banners for Facebook, Instagram, LinkedIn, and Twitter/X profiles and ads.",
    link: "/contact-us",
  },
  {
    icon: <Image className="h-6 w-6" />,
    title: "Web Banners",
    description:
      "Website header banners, hero images, and promotional banners for your website.",
    link: "/contact-us",
  },
  {
    icon: <Printer className="h-6 w-6" />,
    title: "Print Banners",
    description:
      "Large-format print banners for trade shows, events, storefronts, and outdoor advertising.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Animated Banners",
    description:
      "HTML5 and GIF animated banner ads that capture attention and improve click rates.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Retargeting Banners",
    description:
      "Conversion-focused retargeting ad banners designed to bring back lost visitors.",
    link: "/contact-us",
  },
];

const bannerBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Click Rates",
    description:
      "Professional banners achieve 3–5x higher click-through rates than generic designs.",
  },
  {
    icon: Globe,
    title: "Brand Visibility",
    description:
      "Consistent, professional banner design builds recognition across every platform.",
  },
  {
    icon: BarChart3,
    title: "Better Ad Performance",
    description:
      "Compelling visual ads lower cost-per-click and improve overall campaign ROI.",
  },
  {
    icon: Palette,
    title: "Brand Consistency",
    description:
      "Matching banners across platforms creates a professional, trustworthy brand image.",
  },
  {
    icon: Printer,
    title: "Print & Digital",
    description:
      "One team handles both digital and print banner needs for complete consistency.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Banner sets delivered within 24–48 hours to keep campaigns running on schedule.",
  },
];

const bannerWhyUs = [
  {
    icon: Palette,
    title: "Conversion-First Design",
    description:
      "Designed to generate clicks and conversions — not just to look attractive.",
  },
  {
    icon: Globe,
    title: "All Platform Sizes",
    description:
      "Every required banner size delivered in one package — digital and print.",
  },
  {
    icon: Zap,
    title: "24-Hour Delivery",
    description:
      "Fast production for time-sensitive campaigns and launch windows.",
  },
  {
    icon: Layers,
    title: "Animated Options",
    description:
      "HTML5 and GIF animated banners for platforms that support motion ads.",
  },
  {
    icon: TrendingUp,
    title: "A/B Variants",
    description:
      "Multiple design variants so you can test which banner performs best.",
  },
  {
    icon: BarChart3,
    title: "Revision Rounds",
    description:
      "Multiple feedback rounds until every banner is exactly right.",
  },
];

const bannerTestimonials = [
  {
    name: "Srikant Rao",
    position: "Marketing Manager, Rao Motors",
    quote:
      "Our Google Display campaign CTR doubled after switching to Sri Vasundhara's banner designs. The quality difference is remarkable.",
    rating: 5,
  },
  {
    name: "Mira Shah",
    position: "Owner, Shah Boutique",
    quote:
      "Beautiful Instagram and Facebook banner sets delivered overnight. Professional quality and our ads perform much better now.",
    rating: 5,
  },
  {
    name: "Ranjit Kumar",
    position: "Director, Kumar Constructions",
    quote:
      "The trade show banner designs looked stunning and the print quality was flawless. Generated excellent leads at the event.",
    rating: 5,
  },
];

const bannerFAQ = [
  {
    q: "What banner sizes do you design?",
    a: "We design all standard banner sizes including Google Display Network sizes (728x90, 300x250, 160x600, 300x600, 320x50), social media platform specifications (Facebook, Instagram, LinkedIn, Twitter), and custom sizes for print and web.",
  },
  {
    q: "What file formats are delivered?",
    a: "Digital banners are delivered in PNG, JPG, and WebP formats. Print banners in print-ready PDF and AI files. Animated banners in HTML5 and GIF formats. All at the correct resolution for their intended use.",
  },
  {
    q: "How fast can you deliver a banner set?",
    a: "Standard banner sets (up to 6 sizes) are delivered within 24–48 hours. Animated HTML5 banner sets take 3‗5 days. Rush delivery within 12 hours is available for urgent campaigns.",
  },
  {
    q: "Can you create banners that match our existing branding?",
    a: "Yes. We work from your brand guidelines, logo, color palette, and existing marketing materials to create perfectly consistent banner designs that feel like a natural extension of your brand.",
  },
  {
    q: "Do you offer different design variants for A/B testing?",
    a: "Yes. We recommend testing 2–3 design variants per campaign. We can create multiple versions with different headlines, visuals, and CTAs for split testing to identify the highest-performing banner design.",
  },
  {
    q: "Can you design banners for retargeting campaigns?",
    a: "Absolutely. Retargeting banners require different messaging than acquisition banners. We create conversion-focused retargeting sets with urgency messaging, social proof, and clear CTAs to bring back lost visitors.",
  },
];

export default function BannerDesignPage() {
  useEffect(() => {
    document.title = "Banner Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional banner design services in Guntur and Hyderabad. Digital banners, social media banners, display ads, animated banners, and print banners. Fast delivery.",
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
              { label: "Banner Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Banner Design Services"
        subtitle="Creative Services"
        description="High-conversion digital and print banners for ads, social media, websites, and events. All platform sizes, fast delivery, brand-consistent designs."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Banner Design?"
        paragraphs={[
          "Banner design is the creation of visual advertising materials across digital and print media. From Google Display Network ads to Instagram story banners and trade show backdrops, professional banners communicate your message, attract attention, and drive clicks and conversions.",
          "At Sri Vasundhara Solutions, we design banners that perform — not just banners that look nice. Every banner is created with conversion psychology, brand consistency, and platform specifications in mind, delivering measurable improvement in your campaign performance.",
        ]}
        bullets={[
          {
            icon: <Globe className="h-6 w-6" />,
            title: "All Platform Sizes",
            text: "Every required digital and print size in one package.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Brand Consistent",
            text: "Perfectly matched to your brand identity and guidelines.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Fast Delivery",
            text: "Standard banner sets delivered within 24–48 hours.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Conversion Focused",
            text: "Designed to generate clicks, not just impressions.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={bannerBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Banner Design Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={bannerWhyUs} />

      <TestimonialCards testimonials={bannerTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={bannerFAQ} />

      <ServiceCTA
        heading="Ready To Create High-Impact Banners?"
        subtext="Get a free design consultation and see how professional banner design can elevate your campaign performance."
      />
    </div>
  );
}
