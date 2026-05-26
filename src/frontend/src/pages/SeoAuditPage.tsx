import {
  BarChart3,
  CheckCircle,
  Link as LinkIcon,
  Search,
  Settings,
  Shield,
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

export default function SeoAuditPage() {
  useEffect(() => {
    document.title =
      "SEO Audit Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Comprehensive SEO audit services in Guntur and Hyderabad. Technical, on-page, and backlink audits with a clear action plan to fix ranking issues.",
      );
  }, []);

  const whatWeDoItems = [
    {
      icon: <Settings className="h-6 w-6" />,
      title: "Technical SEO Audit",
      description:
        "Crawl errors, site speed, Core Web Vitals, mobile-friendliness, and indexability issues uncovered and resolved.",
      link: "/contact-us",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "On-Page SEO Audit",
      description:
        "Title tags, meta descriptions, heading structure, keyword usage, and content quality reviewed across every page.",
      link: "/contact-us",
    },
    {
      icon: <LinkIcon className="h-6 w-6" />,
      title: "Backlink Audit",
      description:
        "Full link profile analysis to identify toxic backlinks, disavow candidates, and link building opportunities.",
      link: "/contact-us",
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Competitor Analysis",
      description:
        "Benchmark your rankings, content gaps, and domain authority against top competitors in your niche.",
      link: "/contact-us",
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Action Plan Report",
      description:
        "A prioritised, step-by-step roadmap of fixes ranked by impact so your team knows exactly what to do first.",
      link: "/contact-us",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Penalty Recovery Review",
      description:
        "Identify and resolve Google manual actions or algorithmic penalties dragging down your organic traffic.",
      link: "/contact-us",
    },
  ];

  const faqItems = [
    {
      q: "What is an SEO audit?",
      a: "An SEO audit is a comprehensive health check of your website that identifies technical issues, on-page weaknesses, and off-page opportunities that are preventing it from ranking higher in search results.",
    },
    {
      q: "How long does an SEO audit take?",
      a: "A thorough audit for a small-to-medium website typically takes 5–10 business days. Larger sites with thousands of pages may require additional time for a full crawl and analysis.",
    },
    {
      q: "What do I get at the end of the audit?",
      a: "You receive a detailed PDF report covering all technical, on-page, and off-page findings, plus a prioritised action plan so you can start fixing the most impactful issues immediately.",
    },
    {
      q: "Will the audit tell me why my rankings dropped?",
      a: "Yes. We cross-reference traffic drops with Google algorithm update dates, backlink changes, and on-page modifications to pinpoint the root cause of any ranking decline.",
    },
    {
      q: "Do you fix the issues found during the audit?",
      a: "We offer both audit-only and audit-plus-implementation packages. If you choose implementation, our team handles every fix outlined in the action plan on your behalf.",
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
              { label: "SEO Audit" },
            ]}
          />
        </div>
      </div>
      <ServiceHero
        title="SEO Audit Services"
        subtitle="SEO Audit"
        description="Uncover every technical, on-page, and backlink issue holding your website back with a detailed SEO audit and a clear action plan. Serving Guntur and Hyderabad. Call +91 9398241974."
        theme={SEO_THEME}
      />
      <ServiceWhatIs
        heading="What Is an SEO Audit?"
        paragraphs={[
          "An SEO audit is a systematic examination of your website across three pillars — technical SEO, on-page optimisation, and backlink profile — to identify every issue preventing higher rankings.",
          "Businesses in Guntur and Hyderabad use our audits as a roadmap: fix the issues we surface, and your organic traffic grows predictably.",
        ]}
        bullets={[
          {
            icon: <Settings className="h-6 w-6" />,
            title: "Technical Health",
            text: "Crawlability, speed, and mobile issues fixed at the root.",
          },
          {
            icon: <Search className="h-6 w-6" />,
            title: "On-Page Gaps",
            text: "Every page reviewed for keyword targeting and content quality.",
          },
          {
            icon: <LinkIcon className="h-6 w-6" />,
            title: "Link Profile",
            text: "Toxic backlinks removed, quality links identified.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Competitor Benchmarking",
            text: "Know exactly where you stand versus your top rivals.",
          },
        ]}
        theme={SEO_THEME}
      />
      <IndustryCards theme={SEO_THEME} />
      <BenefitCards theme={SEO_THEME} />
      <ProcessTimeline theme={SEO_THEME} />
      <WhatWeDoCards
        heading="Our SEO Audit Services"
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
