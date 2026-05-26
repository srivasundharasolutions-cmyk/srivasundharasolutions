import {
  BarChart3,
  Globe,
  Image,
  Search,
  ShoppingCart,
  TrendingUp,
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

export default function PinterestMarketingPage() {
  useEffect(() => {
    document.title =
      "Pinterest Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert Pinterest marketing services in Guntur and Hyderabad. Pin strategy, boards optimization, Pinterest ads, and traffic generation for e-commerce and lifestyle brands.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Image className="h-6 w-6" />,
      title: "Pin Strategy & Design",
      description:
        "Eye-catching, keyword-rich pins designed for maximum saves, link clicks, and platform virality.",
      link: "/contact-us",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Boards Optimisation",
      description:
        "Strategically organised boards with SEO-rich titles, descriptions, and cover images to improve discoverability.",
      link: "/contact-us",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "Pinterest SEO",
      description:
        "Keyword research and optimisation for Pinterest's search algorithm so your pins appear in relevant searches.",
      link: "/contact-us",
    },
    {
      icon: <ShoppingCart className="h-6 w-6" />,
      title: "Pinterest Shopping Ads",
      description:
        "Shoppable pins and catalogue ads that allow users to discover and purchase your products directly on Pinterest.",
      link: "/contact-us",
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Traffic Generation",
      description:
        "Consistent pinning strategy and rich pins to drive sustained referral traffic from Pinterest to your website.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Analytics & Reporting",
      description:
        "Monthly Pinterest analytics including impressions, saves, link clicks, and audience insights.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "Who should use Pinterest marketing?",
      a: "Pinterest is especially effective for e-commerce, fashion, home décor, food & beverage, wedding, education, and lifestyle brands. If your products or services are visually appealing, Pinterest can drive significant discovery and purchase intent.",
    },
    {
      q: "How does Pinterest drive traffic to my website?",
      a: "Every pin links back to a source URL. When users save or click your pin, they can be directed to a product page, blog post, or landing page. Pinterest pins also have long lifespans — a pin can drive traffic for months or years.",
    },
    {
      q: "What are Pinterest ads?",
      a: "Pinterest ads (Promoted Pins) are standard pins boosted with paid reach. They appear in feeds, search results, and related pin sections — targeted by keywords, interests, demographics, and customer lists.",
    },
    {
      q: "How long does Pinterest marketing take to show results?",
      a: "Organic Pinterest traffic typically grows steadily over 3–6 months as your pin library expands. Pinterest ads can drive immediate traffic from day one of a campaign launch.",
    },
    {
      q: "Can Pinterest marketing work for B2B businesses?",
      a: "Yes. B2B brands use Pinterest for infographics, how-to content, and thought leadership. Business services, software, and education brands with visual content can build strong boards that drive website traffic.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div style={{ background: SMM_THEME.heroGradient }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              {
                label: "Social Media Marketing",
                href: "/social-media-marketing",
              },
              { label: "Pinterest Marketing" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="Pinterest Marketing Services"
        subtitle="Pinterest Marketing"
        description="Drive consistent traffic and product discovery with a strategic Pinterest presence — optimised boards, keyword-rich pins, and shoppable ads for Guntur and Hyderabad businesses. Call +91 9398241974."
        theme={SMM_THEME}
      />
      <ServiceWhatIs
        heading="What Is Pinterest Marketing?"
        paragraphs={[
          "Pinterest is a visual search engine where over 450 million users discover products, ideas, and services. Pinterest marketing involves creating and optimising pins and boards so your brand appears when users search for topics related to your products.",
          "Our Pinterest marketing service builds a strategic pin library for businesses in Guntur and Hyderabad that generates consistent referral traffic, brand awareness, and purchase intent.",
        ]}
        bullets={[
          {
            icon: <Image className="h-6 w-6" />,
            title: "Visual Discovery",
            text: "Get discovered by users actively searching for your products.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Long Content Lifespan",
            text: "Pins drive traffic for months or years after publication.",
          },
          {
            icon: <ShoppingCart className="h-6 w-6" />,
            title: "Shoppable Pins",
            text: "Let users buy directly from Pinterest with product pins.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Sustained Referral Traffic",
            text: "Build a compounding source of website visitors from every pin.",
          },
        ]}
        theme={SMM_THEME}
      />
      <IndustryCards theme={SMM_THEME} />
      <BenefitCards theme={SMM_THEME} />
      <ProcessTimeline theme={SMM_THEME} />
      <WhatWeDoCards
        heading="Our Pinterest Marketing Services"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />
      <WhyChooseUs theme={SMM_THEME} />
      <TestimonialCards />
      <ServiceFAQ heading="Frequently Asked Questions" items={faqItems} />
      <ServiceCTA />
    </div>
  );
}
