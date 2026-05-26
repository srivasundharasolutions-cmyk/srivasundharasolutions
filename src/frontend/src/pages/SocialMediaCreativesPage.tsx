import {
  BarChart3,
  Film,
  Grid,
  Image,
  Layers,
  Palette,
  Smartphone,
  Star,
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
    icon: <Image className="h-6 w-6" />,
    title: "Social Media Posts",
    description:
      "Eye-catching feed post designs for Instagram, Facebook, LinkedIn, and Twitter/X in all required sizes.",
    link: "/contact-us",
  },
  {
    icon: <Film className="h-6 w-6" />,
    title: "Story & Reel Templates",
    description:
      "Branded story and Reel thumbnail templates that maintain consistent brand aesthetics across every piece.",
    link: "/contact-us",
  },
  {
    icon: <Grid className="h-6 w-6" />,
    title: "Carousel Designs",
    description:
      "Multi-slide carousel post designs for educational content, product showcases, and step-by-step guides.",
    link: "/contact-us",
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "Ad Creatives",
    description:
      "High-performance social media ad creatives optimized for Facebook Ads and Instagram Ads campaigns.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Profile & Cover Art",
    description:
      "Professional profile photos, cover images, and channel art for all social media platforms.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Monthly Content Packs",
    description:
      "Recurring monthly creative packs with 15–30 ready-to-publish designs tailored to your content calendar.",
    link: "/contact-us",
  },
];

const socialCreBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Engagement",
    description:
      "Professional, on-brand visuals generate 3–5x more likes, shares, and comments.",
  },
  {
    icon: Smartphone,
    title: "Brand Consistency",
    description:
      "Uniform visual style builds brand recognition across all social channels.",
  },
  {
    icon: BarChart3,
    title: "Better Ad Performance",
    description:
      "Quality creatives lower CPM and CPC while improving conversion rates.",
  },
  {
    icon: Star,
    title: "Follower Growth",
    description:
      "Attractive profiles and consistent content drive organic follower growth.",
  },
  {
    icon: Grid,
    title: "Professional Feed",
    description:
      "A curated, visually cohesive feed positions your brand as an industry authority.",
  },
  {
    icon: Zap,
    title: "Content at Scale",
    description:
      "Regular content packs keep your social channels active without creative bottlenecks.",
  },
];

const socialCreWhyUs = [
  {
    icon: Palette,
    title: "Brand-Perfect Design",
    description:
      "Every creative matches your exact brand colors, fonts, and visual language.",
  },
  {
    icon: Smartphone,
    title: "Platform Experts",
    description:
      "Deep knowledge of optimal specs and formats for every major social platform.",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    description:
      "Content packs delivered within 48–72 hours for timely publishing.",
  },
  {
    icon: TrendingUp,
    title: "Performance Focused",
    description:
      "Ad creatives designed with conversion psychology and split-test thinking.",
  },
  {
    icon: Grid,
    title: "Content Variety",
    description:
      "Posts, carousels, stories, reels, and ad formats — all covered.",
  },
  {
    icon: BarChart3,
    title: "Monthly Retainers",
    description:
      "Affordable monthly creative retainers for businesses needing ongoing content.",
  },
];

const socialCreTestimonials = [
  {
    name: "Chitra Menon",
    position: "Marketing Head, Menon Jewellery",
    quote:
      "Our Instagram went from 800 to 15,000 followers in 4 months with Sri Vasundhara's social media creatives. The designs are stunning.",
    rating: 5,
  },
  {
    name: "Ramesh Pillai",
    position: "Owner, Pillai Restaurant",
    quote:
      "The monthly content pack covers all our platforms. Consistent, beautiful, and always delivered on time. Excellent service.",
    rating: 5,
  },
  {
    name: "Shreya Agarwal",
    position: "CEO, Agarwal Wellness",
    quote:
      "Our Facebook ad creatives from Sri Vasundhara are generating 4x better results than what we had before. Game changer.",
    rating: 5,
  },
];

const socialCreFAQ = [
  {
    q: "What platforms do you design social media creatives for?",
    a: "We design creatives for all major platforms: Instagram (posts, stories, reels thumbnails, carousels), Facebook (posts, stories, cover images, ads), LinkedIn (posts, banners, ads), Twitter/X (posts, header images), YouTube (thumbnails, channel art), and Pinterest.",
  },
  {
    q: "What is included in a monthly content pack?",
    a: "A standard monthly content pack includes 15–30 designed posts depending on the package, covering feed posts, story templates, carousel designs, and ad creatives. Each pack is customized for your brand and content calendar.",
  },
  {
    q: "Can you design carousel posts with multiple slides?",
    a: "Yes. We design multi-slide carousel posts for educational content, product features, before/after comparisons, and step-by-step guides. Carousels consistently achieve the highest engagement rates on Instagram and LinkedIn.",
  },
  {
    q: "Do you provide editable templates?",
    a: "Yes. We can provide Canva or Figma editable templates alongside the ready-to-use exported files, so your team can make quick text updates independently between our monthly deliveries.",
  },
  {
    q: "How do you ensure the creatives match our brand?",
    a: "We build a brand style guide for your social media presence in our first month — defining your specific color palette, typography, logo placement, content tone, and visual style. All subsequent creatives follow this guide exactly.",
  },
  {
    q: "Can you create social media ads as well?",
    a: "Yes. We design high-performance ad creatives for Facebook Ads and Instagram Ads campaigns — including multiple size variants, A/B test versions, and copy-matched visual variants. Ad creatives are included in our higher-tier packages.",
  },
];

export default function SocialMediaCreativesPage() {
  useEffect(() => {
    document.title =
      "Social Media Creatives Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional social media creative design services in Guntur and Hyderabad. Post designs, story templates, carousels, reel thumbnails, and ad creatives.",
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
              { label: "Social Media Creatives" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Social Media Creatives Services"
        subtitle="Creative Services"
        description="Scroll-stopping social media post designs, story templates, carousel posts, reel thumbnails, and ad creatives that build your brand and drive engagement across every platform."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Are Social Media Creatives?"
        paragraphs={[
          "Social media creatives are the designed visual assets that populate your social channels — posts, stories, carousels, reel thumbnails, and ad images. In a visual-first social world, professional design is the difference between a scroll and a stop.",
          "At Sri Vasundhara Solutions, we design social media creatives that reflect your brand identity while being optimized for each platform's unique format and audience psychology. From monthly content packs to high-performance ad creatives, we keep your social presence consistently on-brand and visually excellent.",
        ]}
        bullets={[
          {
            icon: <Image className="h-6 w-6" />,
            title: "All Platforms",
            text: "Instagram, Facebook, LinkedIn, Twitter/X, YouTube — all covered.",
          },
          {
            icon: <Grid className="h-6 w-6" />,
            title: "All Formats",
            text: "Posts, stories, carousels, thumbnails, and ad creatives.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Brand Consistent",
            text: "Every creative matches your brand identity perfectly.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Monthly Packs",
            text: "Recurring content packs to keep your channels always active.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={socialCreBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Social Media Creative Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={socialCreWhyUs} />

      <TestimonialCards testimonials={socialCreTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={socialCreFAQ} />

      <ServiceCTA
        heading="Ready To Transform Your Social Media Presence?"
        subtext="Get a free creative consultation and see how professional social media designs can boost your engagement and brand growth."
      />
    </div>
  );
}
