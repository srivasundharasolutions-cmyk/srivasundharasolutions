import {
  AlertTriangle,
  BarChart3,
  Bell,
  Globe,
  MessageCircle,
  Search,
  Shield,
  Star,
  TrendingUp,
  Users,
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

const ORM_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
  heroGradient:
    "linear-gradient(135deg, #E6FAFF 0%, #F5F5F5 50%, #E6FAFF 100%)",
  accentColor: "#00C2FF",
  iconBgClass: "bg-[#00C2FF]/10",
} as const as ServiceTheme;

export default function OnlineReputationPage() {
  useEffect(() => {
    document.title =
      "Online Reputation Management (ORM) Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Online Reputation Management (ORM) services in Guntur and Hyderabad. Review management, brand monitoring, crisis management, and sentiment analysis to protect and enhance your brand's online reputation.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Online Reputation Management" },
          ]}
        />
      </div>

      <ServiceHero
        title="Online Reputation Management"
        subtitle="ORM Services"
        description="Protect, build, and restore your brand's online reputation. Our ORM services in Guntur and Hyderabad monitor your digital presence, manage reviews, and strategically suppress negative content to build lasting brand trust."
        theme={ORM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Online Reputation Management?"
        paragraphs={[
          "Online Reputation Management (ORM) is the practice of monitoring, influencing, and improving how your brand appears online. In today's digital world, 93% of consumers read reviews before making a purchase decision — your online reputation directly impacts your sales.",
          "At Sri Vasundhara Solutions, our ORM services in Guntur and Hyderabad combine proactive reputation building, review management, negative content suppression, and crisis response to ensure your brand is presented in the best possible light across all online platforms.",
        ]}
        bullets={[
          {
            icon: <Shield className="h-6 w-6" />,
            title: "Brand Protection",
            text: "Monitor and protect your brand from negative reviews, false information, and reputation attacks across the web.",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Review Management",
            text: "Generate positive reviews, respond professionally to negative feedback, and maintain a stellar average rating.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Search Result Improvement",
            text: "Push positive content to the top of Google search results and bury damaging content on deeper pages.",
          },
          {
            icon: <Bell className="h-6 w-6" />,
            title: "Real-Time Monitoring",
            text: "24/7 monitoring across Google, social media, review sites, and news to catch reputation threats instantly.",
          },
        ]}
        theme={ORM_THEME}
      />

      <IndustryCards theme={ORM_THEME} />
      <BenefitCards theme={ORM_THEME} />
      <ProcessTimeline theme={ORM_THEME} />

      <WhatWeDoCards
        heading="Our ORM Services"
        items={[
          {
            icon: <Search className="h-6 w-6" />,
            title: "Brand Monitoring",
            description:
              "Track every mention of your brand across Google, social media, news sites, forums, and review platforms in real time.",
            link: "/services/online-reputation-management",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Review Management",
            description:
              "Manage Google Reviews, Justdial, and social media reviews with professional responses and proactive review generation campaigns.",
            link: "/services/online-reputation-management",
          },
          {
            icon: <AlertTriangle className="h-6 w-6" />,
            title: "Crisis Management",
            description:
              "Rapid response protocols for brand crises — negative viral content, false accusations, and PR emergencies.",
            link: "/services/online-reputation-management",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Sentiment Analysis",
            description:
              "AI-powered sentiment monitoring to understand public perception and identify reputation risks before they escalate.",
            link: "/services/online-reputation-management",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Negative Content Suppression",
            description:
              "Push negative search results off page 1 by publishing and optimising authoritative positive content about your brand.",
            link: "/services/online-reputation-management",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Online Profile Building",
            description:
              "Create and optimise professional profiles on all major platforms to establish a positive, authoritative online presence.",
            link: "/services/online-reputation-management",
          },
        ]}
        theme={ORM_THEME}
      />

      <WhyChooseUs theme={ORM_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "How long does it take to improve online reputation?",
            a: "Simple review improvement can show results within 4-8 weeks. Suppressing negative search results typically takes 3-6 months of consistent content publishing and link building. Crisis management begins immediately upon engagement. We provide a realistic timeline based on your specific situation.",
          },
          {
            q: "Can negative Google reviews be removed?",
            a: "Reviews that violate Google's policies (fake reviews, spam, off-topic) can be flagged for removal directly through Google. For policy-compliant negative reviews, we focus on generating more positive reviews to dilute their impact and responding professionally to demonstrate excellent customer service.",
          },
          {
            q: "What is included in your ORM monitoring service?",
            a: "We monitor Google Reviews, Facebook reviews, Justdial, IndiaMART, news articles, social media mentions, blog posts, and forum discussions. You receive weekly reputation reports and immediate alerts for any critical negative mentions.",
          },
          {
            q: "Does ORM help with Google search results?",
            a: "Yes. We create and optimise positive content (website pages, press releases, social media profiles, articles) specifically targeting your brand keywords. Over time, this authoritative content outranks negative content in search results.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for ORM?",
            a: "We have successfully managed online reputations for businesses across Guntur and Hyderabad. Our transparent monthly reports, proactive monitoring, and proven suppression strategies ensure your brand maintains the trust and credibility it deserves.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
