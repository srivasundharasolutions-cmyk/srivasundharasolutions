import {
  BarChart3,
  Globe,
  MapPin,
  MessageCircle,
  Search,
  Star,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SEO_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

export default function GmbOptimizationPage() {
  useEffect(() => {
    document.title =
      "Google My Business Optimization in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert Google My Business optimization services in Guntur and Hyderabad. Local pack rankings, review management, GMB posts, and Q&A to drive more local customers.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "GMB Profile Setup & Verification",
      description:
        "Complete profile creation and verification with accurate NAP, service areas, business categories, and attributes.",
      link: "/contact-us",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "Local Pack Ranking Optimisation",
      description:
        "Strategies to get your business into the coveted Google Maps 3-Pack for high-value local search queries.",
      link: "/contact-us",
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Review Management",
      description:
        "Develop and manage your review generation strategy, respond to reviews professionally, and build a 5-star reputation.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "GMB Posts & Updates",
      description:
        "Regular Google Business Profile posts showcasing offers, events, and updates to engage searchers before they visit your website.",
      link: "/contact-us",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Q&A Management",
      description:
        "Monitor and answer public questions on your GMB listing to build trust and influence purchase decisions.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "GMB Insights Reporting",
      description:
        "Monthly reports on profile views, search queries, direction requests, calls, and photo engagement from your listing.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "What is Google My Business and why is it important?",
      a: "Google My Business (now Google Business Profile) is the free tool Google provides for local businesses to manage how they appear in Search and Maps. An optimised profile directly influences local pack rankings, calls, and footfall.",
    },
    {
      q: "How does GMB optimisation improve my local rankings?",
      a: "Google uses relevance, distance, and prominence to rank local results. Optimising your profile with complete information, regular posts, consistent reviews, and keyword-rich descriptions improves all three factors.",
    },
    {
      q: "How do you generate more reviews for my business?",
      a: "We create a systematic review request workflow using WhatsApp, SMS, and email follow-ups. We also help you respond to existing reviews in a way that signals to Google that your business is active and reputable.",
    },
    {
      q: "Can you manage GMB for multiple locations in Guntur and Hyderabad?",
      a: "Yes. We manage multi-location Google Business Profiles, maintaining consistent NAP data, unique content, and localised posts for each of your branches or service areas.",
    },
    {
      q: "How long does it take to rank in the local pack?",
      a: "With a well-optimised profile, review building, and local citation work, most businesses see noticeable local pack improvements within 60–90 days.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SEO_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "SEO Services", href: "/seo-services" },
              { label: "GMB Optimization" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Google My Business Optimization"
        subtitle="GMB Optimization"
        description="Rank in Google's Local Pack and attract more local customers with a fully optimised Google Business Profile, review management, and regular posts. Serving Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is GMB Optimization?"
        paragraphs={[
          "Google My Business (Google Business Profile) optimisation is the process of fully completing and continuously improving your local listing so it ranks higher in Google Maps and the local pack — the top results shown for location-based searches.",
          "For businesses in Guntur and Hyderabad, a well-optimised GMB profile is the single fastest way to drive phone calls, direction requests, and walk-in customers from local search.",
        ]}
        bullets={[
          {
            icon: <MapPin className="h-6 w-6" />,
            title: "Local Pack Visibility",
            text: "Appear in the top 3 Google Maps results for your area.",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Review Authority",
            text: "More 5-star reviews build trust and improve local rankings.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Consistent NAP",
            text: "Accurate business info across Search, Maps, and citations.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Actionable Insights",
            text: "Track calls, clicks, and direction requests from your listing.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our GMB Optimization Services"
        items={whatWeDoItems}
        theme={SEO_THEME}
      />
      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />
      <ServiceFAQ heading="Frequently Asked Questions" items={faqItems} />
      <ServiceCTA />
    </div>
  );
}
