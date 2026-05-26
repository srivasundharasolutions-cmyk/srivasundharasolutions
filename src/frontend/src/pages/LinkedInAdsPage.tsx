import {
  BarChart3,
  Briefcase,
  Globe,
  Mail,
  MessageCircle,
  Settings,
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
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";
import type { ServiceTheme } from "../components/ServicePageComponents";

const LINKEDIN_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
  heroGradient:
    "linear-gradient(135deg, #F0F4FF 0%, #F5F5F5 50%, #F0F4FF 100%)",
  accentColor: "#2962FF",
  iconBgClass: "bg-[#2962FF]/10",
} as const as ServiceTheme;

export default function LinkedInAdsPage() {
  useEffect(() => {
    document.title =
      "LinkedIn Ads Management Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "LinkedIn Ads management services in Guntur and Hyderabad. B2B advertising, sponsored content, InMail campaigns, and lead gen forms that reach decision-makers and generate quality business leads.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "LinkedIn Ads" },
          ]}
        />
      </div>

      <ServiceHero
        title="LinkedIn Ads Management"
        subtitle="LinkedIn Advertising"
        description="Reach decision-makers, executives, and business professionals with precision B2B advertising on LinkedIn. Expert LinkedIn Ads management in Guntur and Hyderabad that generates qualified business leads and drives enterprise sales."
        theme={LINKEDIN_THEME}
      />

      <ServiceWhatIs
        heading="What Are LinkedIn Ads?"
        paragraphs={[
          "LinkedIn Ads is the premier B2B advertising platform, giving you access to 900+ million professionals worldwide, including CEOs, directors, managers, and key decision-makers. No other platform offers such precise professional targeting based on job title, industry, company size, and seniority.",
          "At Sri Vasundhara Solutions, our LinkedIn Ads management services in Guntur and Hyderabad are designed specifically for B2B businesses, IT companies, educational institutions, and professional service firms looking to generate high-quality business leads and close larger deals faster.",
        ]}
        bullets={[
          {
            icon: <Briefcase className="h-6 w-6" />,
            title: "B2B Decision Maker Reach",
            text: "Target by job title, seniority, department, company size, and industry to reach the exact people who make purchasing decisions.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Precision Professional Targeting",
            text: "LinkedIn's unique professional data lets you target audiences unavailable on any other advertising platform.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Higher Lead Quality",
            text: "LinkedIn leads convert 3x better than other social platforms because they come from professionals actively engaging with business content.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Global Business Reach",
            text: "Expand your B2B reach beyond Guntur and Hyderabad to target prospects across India and internationally.",
          },
        ]}
        theme={LINKEDIN_THEME}
      />

      <IndustryCards theme={LINKEDIN_THEME} />
      <BenefitCards theme={LINKEDIN_THEME} />
      <ProcessTimeline theme={LINKEDIN_THEME} />

      <WhatWeDoCards
        heading="Our LinkedIn Advertising Services"
        items={[
          {
            icon: <MessageCircle className="h-6 w-6" />,
            title: "Sponsored Content",
            description:
              "Native ads that appear directly in the LinkedIn feed — single image, carousel, and video formats targeting your ideal B2B audience.",
            link: "/services/linkedin-ads",
          },
          {
            icon: <Mail className="h-6 w-6" />,
            title: "InMail Campaigns",
            description:
              "Personalised direct message ads sent to LinkedIn inboxes with extremely high open and response rates for high-value outreach.",
            link: "/services/linkedin-ads",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Lead Gen Forms",
            description:
              "Native LinkedIn lead generation forms with pre-filled professional data for frictionless, high-volume B2B lead capture.",
            link: "/services/linkedin-ads",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Text & Dynamic Ads",
            description:
              "Sidebar and spotlight ads for brand awareness and retargeting LinkedIn profile visitors and website visitors.",
            link: "/services/linkedin-ads",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Audience Targeting",
            description:
              "Advanced targeting by job function, skills, groups, company followers, and LinkedIn Matched Audiences for laser-precise reach.",
            link: "/services/linkedin-ads",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Campaign Optimisation",
            description:
              "Continuous bid management, creative testing, audience refinement, and landing page optimisation to lower cost-per-lead.",
            link: "/services/linkedin-ads",
          },
        ]}
        theme={LINKEDIN_THEME}
      />

      <WhyChooseUs theme={LINKEDIN_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "Is LinkedIn advertising worth it for businesses in Guntur and Hyderabad?",
            a: "For B2B businesses, IT companies, educational institutions, and professional service firms in Hyderabad especially, LinkedIn Ads deliver excellent ROI. Hyderabad's large IT and corporate sector makes it ideal for LinkedIn B2B campaigns targeting tech companies, startups, and large enterprises.",
          },
          {
            q: "What is the minimum budget for LinkedIn Ads?",
            a: "LinkedIn's minimum daily budget is approximately ₹830 (around $10 USD). For meaningful results, we recommend starting with ₹25,000–₹50,000 per month. LinkedIn CPCs are higher than other platforms but lead quality and sales conversion rates justify the premium for B2B businesses.",
          },
          {
            q: "What types of businesses should use LinkedIn Ads?",
            a: "LinkedIn Ads are ideal for B2B companies, IT/software firms, recruitment agencies, educational institutes, consulting companies, financial services, and any business whose customers are professionals or whose sales cycle involves multiple decision-makers.",
          },
          {
            q: "How do LinkedIn Lead Gen Forms work?",
            a: "LinkedIn Lead Gen Forms are native forms within LinkedIn ads that auto-populate with the user's LinkedIn profile data (name, email, job title, company). This removes form friction and typically delivers 3-5x higher conversion rates compared to directing users to an external landing page.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for LinkedIn Ads?",
            a: "We are specialists in B2B digital marketing with deep expertise in LinkedIn Ads for IT companies, educational institutions, and professional service firms in Hyderabad and Guntur. Our campaigns consistently generate decision-maker leads at competitive cost-per-lead with transparent weekly reporting.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
