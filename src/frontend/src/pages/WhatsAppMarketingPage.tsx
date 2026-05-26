import {
  Bell,
  CheckCircle,
  Globe,
  MessageCircle,
  MessageSquare,
  Phone,
  Settings,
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

const WHATSAPP_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #4FC3C7 0%, #16A34A 100%)",
  heroGradient:
    "linear-gradient(135deg, #E6F7F8 0%, #F5F5F5 50%, #E6F7F8 100%)",
  accentColor: "#4FC3C7",
  iconBgClass: "bg-[#4FC3C7]/10",
} as const as ServiceTheme;

export default function WhatsAppMarketingPage() {
  useEffect(() => {
    document.title =
      "WhatsApp Marketing Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "WhatsApp marketing services in Guntur and Hyderabad. Broadcast campaigns, WhatsApp Business API, customer engagement, and automated messaging that drives conversions.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "WhatsApp Marketing" },
          ]}
        />
      </div>

      <ServiceHero
        title="WhatsApp Marketing Services"
        subtitle="WhatsApp Marketing"
        description="Reach millions of customers instantly with targeted WhatsApp campaigns. WhatsApp Business API integration, bulk broadcasts, and automated messaging for businesses in Guntur and Hyderabad."
        theme={WHATSAPP_THEME}
      />

      <ServiceWhatIs
        heading="What Is WhatsApp Marketing?"
        paragraphs={[
          "WhatsApp Marketing uses India's most popular messaging platform to connect businesses directly with customers. With 98% message open rates and over 500 million users in India alone, WhatsApp outperforms every other marketing channel in reach and engagement.",
          "At Sri Vasundhara Solutions, our WhatsApp marketing services in Guntur and Hyderabad leverage the official WhatsApp Business API for bulk messaging, automated customer journeys, and real-time customer support — all 100% compliant with WhatsApp's business policies.",
        ]}
        bullets={[
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "98% Open Rate",
            text: "WhatsApp messages are opened by 98% of recipients — compared to just 20% for email and 5% for social media posts.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Instant Delivery",
            text: "Messages reach customers in real-time with read receipts, making time-sensitive promotions incredibly effective.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Direct Engagement",
            text: "Two-way conversations build stronger customer relationships than one-directional email or social media campaigns.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "Massive Reach",
            text: "Access over 500 million WhatsApp users in India — the single largest addressable audience in the country.",
          },
        ]}
        theme={WHATSAPP_THEME}
      />

      <IndustryCards theme={WHATSAPP_THEME} />
      <BenefitCards theme={WHATSAPP_THEME} />
      <ProcessTimeline theme={WHATSAPP_THEME} />

      <WhatWeDoCards
        heading="Our WhatsApp Marketing Services"
        items={[
          {
            icon: <MessageCircle className="h-6 w-6" />,
            title: "Broadcast Campaigns",
            description:
              "Send targeted promotional messages, offers, and updates to thousands of customers simultaneously.",
            link: "/services/whatsapp-marketing",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "WhatsApp Business API",
            description:
              "Official API integration for enterprise-scale messaging with automation, templates, and webhook support.",
            link: "/services/whatsapp-marketing",
          },
          {
            icon: <Bell className="h-6 w-6" />,
            title: "Automated Messaging",
            description:
              "Set up welcome messages, order confirmations, appointment reminders, and follow-up sequences automatically.",
            link: "/services/whatsapp-marketing",
          },
          {
            icon: <MessageSquare className="h-6 w-6" />,
            title: "Customer Support Chat",
            description:
              "Use WhatsApp as a live support channel with chatbot integration for instant, scalable customer service.",
            link: "/services/whatsapp-marketing",
          },
          {
            icon: <CheckCircle className="h-6 w-6" />,
            title: "Catalogue & Shopping",
            description:
              "Showcase your products and services via WhatsApp catalogues and enable direct purchases through chat.",
            link: "/services/whatsapp-marketing",
          },
          {
            icon: <Phone className="h-6 w-6" />,
            title: "Click-to-WhatsApp Ads",
            description:
              "Run Facebook and Instagram ads that open WhatsApp conversations directly for instant lead capture.",
            link: "/services/whatsapp-marketing",
          },
        ]}
        theme={WHATSAPP_THEME}
      />

      <WhyChooseUs theme={WHATSAPP_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "Is bulk WhatsApp marketing legal?",
            a: "Yes — when done through the official WhatsApp Business API with proper opt-in consent from recipients. We ensure 100% compliance with WhatsApp Business Policy and Meta's messaging guidelines, protecting your number from being banned.",
          },
          {
            q: "How many messages can I send per day?",
            a: "Through the WhatsApp Business API, you can send unlimited messages to opted-in contacts. Message limits depend on your business verification tier, starting at 1,000 conversations per day and scaling up to unlimited for fully verified businesses.",
          },
          {
            q: "Can WhatsApp marketing work for small businesses in Guntur?",
            a: "Absolutely. WhatsApp marketing is especially effective for small and local businesses in Guntur and Hyderabad. Restaurants, clinics, retail shops, and service providers all see excellent engagement and repeat business from WhatsApp campaigns.",
          },
          {
            q: "What types of messages can I send on WhatsApp Business?",
            a: "You can send promotional offers, product launches, appointment reminders, order updates, event invitations, customer surveys, and support messages. All templates require prior approval from Meta for bulk sending.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for WhatsApp marketing?",
            a: "We handle everything — API setup, template creation and approval, campaign management, and performance reporting. Our WhatsApp marketing campaigns for businesses in Guntur and Hyderabad consistently achieve open rates above 90% with strong lead generation results.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
