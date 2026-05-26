import {
  Building2,
  FileText,
  Globe,
  Link2,
  MapPin,
  Search,
  Shield,
  Store,
  Target,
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

const localSeoWhatWeDo = [
  {
    icon: <Store className="h-6 w-6" />,
    title: "Google My Business Optimization",
    description:
      "Complete optimization of your GBP listing including photos, posts, Q&A, categories, and service descriptions to rank in the Google Maps 3-pack.",
  },
  {
    icon: <FileText className="h-6 w-6" />,
    title: "Local Citations Building",
    description:
      "Build consistent NAP citations across major directories like Justdial, Sulekha, IndiaMART, and local directories relevant to your industry.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "NAP Consistency",
    description:
      "Ensure your Name, Address, and Phone number are identical across all online platforms to strengthen local search signals.",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Local Keyword Optimization",
    description:
      "Optimize your website and content for location-based searches in Guntur, Hyderabad, and surrounding areas to attract nearby customers.",
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Google Maps Ranking",
    description:
      "Strategic optimization to improve your position in Google Maps and local pack results for high-intent local searches.",
  },
  {
    icon: <Link2 className="h-6 w-6" />,
    title: "Local Link Building",
    description:
      "Acquire high-quality backlinks from local businesses, directories, and community websites to boost local authority.",
  },
];

const localSeoFAQ = [
  {
    q: "What is Local SEO and why does my business need it?",
    a: "Local SEO is the process of optimizing your online presence to attract more business from local searches. It includes Google Business Profile optimization, local citation building, and creating location-specific content to rank in searches like 'digital marketing agency near me' in Guntur or Hyderabad.",
  },
  {
    q: "How do I rank on Google Maps in Guntur?",
    a: "To rank on Google Maps in Guntur, you need an optimized Google Business Profile, consistent NAP citations across directories, positive customer reviews, and location-specific content on your website. We handle all of these for you.",
  },
  {
    q: "How long does Local SEO take to show results?",
    a: "Local SEO typically shows faster results than organic SEO. Most businesses see improvements in Google Maps rankings within 4 to 8 weeks. Significant ranking improvements typically occur within 3 to 4 months of consistent optimization.",
  },
  {
    q: "What is NAP consistency and why is it important?",
    a: "NAP stands for Name, Address, and Phone number. Consistency across all online platforms is crucial because Google uses this information to verify your business legitimacy and determine local rankings. Inconsistent NAP data can confuse search engines and hurt your visibility.",
  },
  {
    q: "Do you serve businesses outside Guntur and Hyderabad?",
    a: "While we specialize in local SEO for Guntur and Hyderabad, we also serve businesses across Andhra Pradesh and Telangana. Our strategies can be adapted to any local market in India.",
  },
  {
    q: "How much does Local SEO cost?",
    a: "Our Local SEO packages start at affordable rates designed for Indian businesses. We offer customized plans based on your industry, competition level, and goals. Contact us for a free consultation and quote.",
  },
];

export default function LocalSeoPage() {
  useEffect(() => {
    document.title =
      "Local SEO Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Local SEO services for businesses in Guntur and Hyderabad. Rank on Google Maps and attract nearby customers. Free consultation available.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Local SEO Services" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Local SEO Services in Guntur & Hyderabad"
        subtitle="Local SEO"
        description="Appear when local customers search for your services. Our local SEO services in Guntur and Hyderabad drive foot traffic, calls, and online inquiries from your target area."
        theme={SEO_THEME}
      />

      <ServiceWhatIs
        heading="What Is Local SEO?"
        paragraphs={[
          "Local SEO is the practice of optimizing your online presence to attract more business from relevant local searches. It helps businesses promote their products and services to local customers at the exact time they are looking for them online.",
          "For businesses in Guntur and Hyderabad, local SEO is essential. When someone searches for 'best digital marketing agency near me' or 'SEO services in Guntur,' local SEO ensures your business appears prominently in the results, Google Maps, and the local pack.",
        ]}
        bullets={[
          {
            icon: <MapPin className="h-6 w-6" />,
            title: "Google Maps Visibility",
            text: "Rank in the Google Maps 3-pack and attract nearby customers actively searching for your services.",
          },
          {
            icon: <Building2 className="h-6 w-6" />,
            title: "Business Profile Optimization",
            text: "Complete Google Business Profile setup and optimization for maximum local exposure.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "Local Search Rankings",
            text: "Improve organic rankings for location-based keywords relevant to your industry.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Citation Building",
            text: "Build consistent NAP citations across authoritative local and national directories.",
          },
        ]}
        theme={SEO_THEME}
      />

      <IndustryCards theme={SEO_THEME} />

      <BenefitCards theme={SEO_THEME} />

      <ProcessTimeline theme={SEO_THEME} />

      <WhatWeDoCards
        heading="Our Local SEO Services"
        items={localSeoWhatWeDo}
        theme={SEO_THEME}
      />

      <WhyChooseUs theme={SEO_THEME} />

      <TestimonialCards />

      <ServiceFAQ heading="Frequently Asked Questions" items={localSeoFAQ} />

      <ServiceCTA
        heading="Ready To Dominate Local Search?"
        subtext="Get a free Local SEO consultation and discover how we can help your business rank higher in Guntur and Hyderabad."
      />
    </div>
  );
}
