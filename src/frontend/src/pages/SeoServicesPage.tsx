import {
  BarChart3,
  ClipboardCheck,
  Code,
  FileText,
  Globe,
  Link2,
  MapPin,
  Search,
  TrendingUp,
  Users,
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

export default function SeoServicesPage() {
  useEffect(() => {
    document.title =
      "SEO Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Affordable SEO services in Guntur and Hyderabad. Get on-page, off-page and technical SEO to rank higher on Google. Free SEO audit available.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "SEO Services" },
          ]}
        />
      </div>

      <ServiceHero
        title="Search Engine Optimization Services"
        subtitle="SEO Services"
        description="Improve your Google rankings with professional SEO services in Guntur and Hyderabad. Data-driven, result-focused SEO for small businesses and growing enterprises."
        theme={SEO_THEME}
      />

      <ServiceWhatIs
        heading="What Is Search Engine Optimization?"
        paragraphs={[
          "Search Engine Optimization (SEO) is the practice of improving your website to increase its visibility in Google and other search engines. When your pages rank higher for relevant keywords, you attract more organic traffic without paying for every click.",
          "At Sri Vasundhara Solutions, our SEO services in Guntur and Hyderabad combine technical expertise with local market knowledge. We help businesses appear in front of customers who are actively searching for their products and services.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Increase Visibility",
            text: "Rank higher on Google for keywords your customers are searching for in Guntur and Hyderabad.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Generate Leads",
            text: "Attract high-intent visitors who are ready to buy your products or services.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Build Authority",
            text: "Establish your brand as a trusted name in your industry through consistent rankings.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Measurable Results",
            text: "Track rankings, traffic, and conversions with detailed monthly reports.",
          },
        ]}
        theme={SEO_THEME}
      />

      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />

      <WhatWeDoCards
        heading="Our SEO Services"
        items={[
          {
            icon: <Search className="h-6 w-6" />,
            title: "Keyword Research",
            description:
              "Identify high-value keywords that your target customers search for in Guntur and Hyderabad.",
            link: "/seo-services",
          },
          {
            icon: <FileText className="h-6 w-6" />,
            title: "On-Page SEO",
            description:
              "Optimize title tags, meta descriptions, headings, and content structure for better rankings.",
            link: "/on-page-seo",
          },
          {
            icon: <Link2 className="h-6 w-6" />,
            title: "Off-Page SEO",
            description:
              "Build high-quality backlinks and domain authority through strategic link building.",
            link: "/off-page-seo",
          },
          {
            icon: <Code className="h-6 w-6" />,
            title: "Technical SEO",
            description:
              "Fix crawl errors, improve site speed, and optimize Core Web Vitals for better indexing.",
            link: "/technical-seo",
          },
          {
            icon: <MapPin className="h-6 w-6" />,
            title: "Local SEO",
            description:
              "Optimize your Google Business Profile and build local citations to rank in local searches.",
            link: "/local-seo-services",
          },
          {
            icon: <ClipboardCheck className="h-6 w-6" />,
            title: "SEO Audit",
            description:
              "Get a comprehensive audit of your website with actionable recommendations for improvement.",
            link: "/seo-services",
          },
        ]}
        theme={SEO_THEME}
      />

      <WhyChooseUs theme={SEO_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How long does SEO take to show results?",
            a: "SEO typically takes 3 to 6 months to show significant results. Initial improvements in rankings and traffic can appear within 4 to 8 weeks for less competitive keywords. Local SEO for Guntur businesses often shows faster results.",
          },
          {
            q: "How much do SEO services cost in Guntur?",
            a: "Our affordable SEO packages start from a competitive monthly rate for basic local SEO. Full SEO packages including on-page, off-page, and technical SEO are available at customized pricing based on your business needs.",
          },
          {
            q: "Do you provide local SEO for Guntur businesses?",
            a: "Yes. We specialize in local SEO services for businesses in Guntur, Hyderabad, and across Andhra Pradesh and Telangana. We optimize your Google Business Profile, build local citations, and target location-specific keywords.",
          },
          {
            q: "What is included in your SEO package?",
            a: "Our SEO packages include complete on-page optimization, off-page link building, technical SEO audit and fixes, local SEO optimization, Google Business Profile management, keyword tracking, and detailed monthly reports.",
          },
          {
            q: "Why should I choose Sri Vasundhara Solutions for SEO?",
            a: "We combine data-driven strategies with deep local market knowledge of Guntur and Hyderabad. Our transparent reporting, affordable pricing, and result-oriented approach make us the preferred SEO partner for businesses in Andhra Pradesh and Telangana.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
