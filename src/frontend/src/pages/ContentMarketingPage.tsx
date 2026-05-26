import {
  BookOpen,
  Camera,
  FileText,
  Globe,
  LayoutDashboard,
  PlayCircle,
  Share2,
  TrendingUp,
  Users,
  Video,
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
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";
import type { ServiceTheme } from "../components/ServicePageComponents";

const CONTENT_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
  heroGradient:
    "linear-gradient(135deg, #FFF0F5 0%, #F5F5F5 50%, #FFF0F5 100%)",
  accentColor: "#FF2D8D",
  iconBgClass: "bg-[#FF2D8D]/10",
} as const as ServiceTheme;

export default function ContentMarketingPage() {
  useEffect(() => {
    document.title =
      "Content Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional content marketing services in Guntur and Hyderabad. Blog posts, videos, infographics, case studies, and whitepapers that drive traffic and generate leads.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Content Marketing" },
          ]}
        />
      </div>

      <ServiceHero
        title="Content Marketing Services"
        subtitle="Content Marketing"
        description="Drive traffic, build authority, and generate qualified leads with strategic content marketing services in Guntur and Hyderabad. From blog posts to video content — we create content that converts."
        theme={CONTENT_THEME}
      />

      <ServiceWhatIs
        heading="What Is Content Marketing?"
        paragraphs={[
          "Content marketing is a strategic approach to creating and distributing valuable, relevant content to attract and retain a clearly defined audience. Instead of pitching products, you provide genuinely useful information that helps customers solve problems.",
          "At Sri Vasundhara Solutions, our content marketing services in Guntur and Hyderabad build your brand as a trusted authority. We craft data-driven content strategies that bring organic traffic, nurture leads, and drive consistent business growth.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Organic Traffic Growth",
            text: "High-quality content ranks on Google and brings consistent free traffic to your website month after month.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Lead Nurturing",
            text: "Educate prospects at every stage of the buyer journey to convert cold visitors into paying customers.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Brand Authority",
            text: "Position your business as the go-to expert in your industry through consistent, valuable content.",
          },
          {
            icon: <Share2 className="h-6 w-6" />,
            title: "Social Sharing",
            text: "Shareable content amplifies your reach across social platforms and generates backlinks naturally.",
          },
        ]}
        theme={CONTENT_THEME}
      />

      <IndustryCards theme={CONTENT_THEME} />
      <BenefitCards theme={CONTENT_THEME} />
      <ProcessTimeline theme={CONTENT_THEME} />

      <WhatWeDoCards
        heading="Our Content Marketing Services"
        items={[
          {
            icon: <FileText className="h-6 w-6" />,
            title: "Blog Posts & Articles",
            description:
              "SEO-optimized blog content that ranks on Google and drives consistent organic traffic to your website.",
            link: "/services/content-marketing",
          },
          {
            icon: <Video className="h-6 w-6" />,
            title: "Video Content",
            description:
              "Engaging explainer videos, product demos, and brand stories that captivate and convert your audience.",
            link: "/services/content-marketing",
          },
          {
            icon: <Camera className="h-6 w-6" />,
            title: "Infographics",
            description:
              "Visually compelling infographics that simplify complex data and earn high-quality social shares.",
            link: "/services/content-marketing",
          },
          {
            icon: <BookOpen className="h-6 w-6" />,
            title: "Case Studies",
            description:
              "Detailed success stories showcasing real results that build trust and convince hesitant buyers.",
            link: "/services/content-marketing",
          },
          {
            icon: <LayoutDashboard className="h-6 w-6" />,
            title: "Whitepapers & eBooks",
            description:
              "In-depth resources that establish thought leadership and generate premium leads from your target audience.",
            link: "/services/content-marketing",
          },
          {
            icon: <PlayCircle className="h-6 w-6" />,
            title: "Content Strategy",
            description:
              "Full content calendar planning, keyword research, and topic ideation aligned with your business goals.",
            link: "/services/content-marketing",
          },
        ]}
        theme={CONTENT_THEME}
      />

      <WhyChooseUs theme={CONTENT_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How does content marketing help my business grow?",
            a: "Content marketing builds organic traffic, establishes brand authority, and nurtures leads through the sales funnel. Businesses with strong content marketing generate 3x more leads at 62% lower cost than outbound marketing.",
          },
          {
            q: "How long does content marketing take to show results?",
            a: "Content marketing is a long-term strategy. You typically see initial traffic improvements within 2-4 months, with significant lead generation results within 6-12 months of consistent publishing. The results compound over time.",
          },
          {
            q: "What types of content do you create?",
            a: "We create blog posts, articles, videos, infographics, case studies, whitepapers, eBooks, social media content, email newsletters, and product descriptions — all tailored to your audience and business goals.",
          },
          {
            q: "Do you handle content distribution as well?",
            a: "Yes. We handle complete content distribution including social media posting, email newsletters, SEO optimization, backlink outreach, and content syndication to maximize your content's reach and impact.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for content marketing?",
            a: "We combine deep SEO expertise with creative storytelling to produce content that ranks AND converts. Our content strategies are tailored for businesses in Guntur and Hyderabad, with transparent reporting and measurable ROI.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
