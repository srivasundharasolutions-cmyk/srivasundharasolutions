import {
  BarChart3,
  CheckCircle,
  Layers,
  MousePointer,
  Rocket,
  Target,
  TrendingUp,
  Users,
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
    icon: <Target className="h-6 w-6" />,
    title: "Lead Generation Pages",
    description:
      "Conversion-optimized pages designed to capture leads from Google Ads, Facebook, and organic traffic.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "A/B Testing",
    description:
      "Data-driven split testing to discover which page variants convert at the highest rate.",
    link: "/contact-us",
  },
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Product Launch Pages",
    description:
      "High-impact launch pages that build excitement and drive sales from day one.",
    link: "/contact-us",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Webinar Registration Pages",
    description:
      "Dedicated registration pages that maximize attendance for your online events.",
    link: "/contact-us",
  },
  {
    icon: <MousePointer className="h-6 w-6" />,
    title: "Click-Through Pages",
    description:
      "Warm-up pages that pre-sell your offer before the final purchase step.",
    link: "/contact-us",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: "Thank You Pages",
    description:
      "Post-conversion pages that upsell, cross-sell, and build ongoing engagement.",
    link: "/contact-us",
  },
];

const lpBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Conversion Rates",
    description:
      "Purpose-built pages that convert 3–5x better than generic website pages.",
  },
  {
    icon: Target,
    title: "Laser-Focused Messaging",
    description:
      "One page, one goal — no distractions to pull visitors away from converting.",
  },
  {
    icon: BarChart3,
    title: "Better Ad ROI",
    description:
      "Matching ad copy to landing page increases Quality Score and reduces CPC.",
  },
  {
    icon: Zap,
    title: "Fast Loading",
    description:
      "Under 3-second load times to reduce bounce rate and improve ad performance.",
  },
  {
    icon: Users,
    title: "Lead Capture",
    description:
      "Strategically placed forms and CTAs that maximize lead collection.",
  },
  {
    icon: Rocket,
    title: "Scalable Testing",
    description:
      "Built for continuous improvement through A/B testing and heatmap analysis.",
  },
];

const lpWhyUs = [
  {
    icon: Target,
    title: "CRO Expertise",
    description:
      "Conversion Rate Optimization is at the core of every landing page we build.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Design",
    description:
      "Every design decision backed by user behavior data and industry benchmarks.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Landing pages delivered in 3–7 days so your campaigns launch without delay.",
  },
  {
    icon: Layers,
    title: "Mobile Optimized",
    description:
      "Flawless performance on mobile devices where most ad clicks originate.",
  },
  {
    icon: TrendingUp,
    title: "Proven Templates",
    description:
      "Frameworks built on thousands of split test results across industries.",
  },
  {
    icon: CheckCircle,
    title: "Integrated Analytics",
    description:
      "GA4, Meta Pixel, and conversion tracking set up before launch.",
  },
];

const lpTestimonials = [
  {
    name: "Venkat Subramaniam",
    position: "Marketing Head, LearnTech Academy",
    quote:
      "Our course enrollment rate jumped from 2% to 11% after the new landing page. The ROI is incredible.",
    rating: 5,
  },
  {
    name: "Shalini Devi",
    position: "CEO, GlowSkin Clinic",
    quote:
      "The landing page for our consultation campaign converts at 18%. We've never seen numbers like this before.",
    rating: 5,
  },
  {
    name: "Ramesh Naidu",
    position: "Director, Prime Properties",
    quote:
      "Best landing page agency in Guntur. Our Google Ads cost per lead dropped by 60% in the first month.",
    rating: 5,
  },
];

const lpFAQ = [
  {
    q: "What is a landing page?",
    a: "A landing page is a standalone web page designed for a single campaign goal — usually capturing leads or making a sale. Unlike a full website, it removes distractions and focuses the visitor on one specific action.",
  },
  {
    q: "How is a landing page different from a website?",
    a: "A website serves multiple purposes and audiences. A landing page is hyper-focused on one objective — making it 3–5x more effective at converting visitors from paid ads, email campaigns, or social media.",
  },
  {
    q: "How long does it take to design a landing page?",
    a: "Standard landing pages are delivered in 3–7 days. Complex multi-variant pages or those requiring custom illustrations may take 7–14 days.",
  },
  {
    q: "Can you integrate lead capture forms with our CRM?",
    a: "Yes. We integrate with popular CRM tools including HubSpot, Zoho, Salesforce, and email marketing platforms like Mailchimp, so every lead flows directly into your pipeline.",
  },
  {
    q: "Do you set up tracking and analytics?",
    a: "Absolutely. Every landing page includes Google Analytics 4, Meta Pixel, conversion event tracking, and heatmap setup so you can measure performance from day one.",
  },
  {
    q: "Can you run A/B tests on the landing pages?",
    a: "Yes. We design multiple variants of key page elements (headlines, CTAs, images, form lengths) and run structured A/B tests to identify the highest-converting version.",
  },
];

export default function LandingPageDesignPage() {
  useEffect(() => {
    document.title = "Landing Page Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "High-converting landing page design services in Guntur and Hyderabad. Lead capture, A/B testing, CRO, and Google Ads integration. Get a free quote.",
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
              { label: "Landing Page Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Landing Page Design Services"
        subtitle="Web Services"
        description="High-converting landing pages designed to turn ad traffic into leads and sales. Conversion-rate-optimized, mobile-first, and A/B tested for maximum ROI."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Landing Page Design?"
        paragraphs={[
          "Landing page design is the art and science of creating a focused, conversion-optimized web page for a specific marketing campaign. Unlike a full website, a landing page eliminates distractions and guides visitors toward one specific goal — signing up, booking, or buying.",
          "At Sri Vasundhara Solutions, we combine persuasive copywriting, strategic design psychology, and CRO best practices to create landing pages that consistently outperform industry benchmarks for businesses in Guntur and Hyderabad.",
        ]}
        bullets={[
          {
            icon: <Target className="h-6 w-6" />,
            title: "Conversion Focused",
            text: "Every element designed to drive a single, clear conversion action.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "A/B Tested",
            text: "Data-driven iteration to continuously improve conversion rates.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Fast Loading",
            text: "Under 3 seconds on mobile for better ad Quality Scores.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Analytics Ready",
            text: "Full conversion tracking and heatmap integration from launch.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={lpBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="Landing Page Types We Design"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={lpWhyUs} />

      <TestimonialCards testimonials={lpTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={lpFAQ} />

      <ServiceCTA
        heading="Ready To Launch A High-Converting Page?"
        subtext="Get a free consultation and see how a professional landing page can slash your cost per lead."
      />
    </div>
  );
}
