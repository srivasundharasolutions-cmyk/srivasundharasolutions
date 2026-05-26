import {
  BarChart3,
  Globe,
  Layers,
  MessageCircle,
  Phone,
  Settings,
  Smartphone,
  Target,
  TrendingUp,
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

const MOBILE_THEME: ServiceTheme = {
  primaryGradient: "linear-gradient(135deg, #4FC3C7 0%, #16A34A 100%)",
  heroGradient:
    "linear-gradient(135deg, #E6F7F8 0%, #F5F5F5 50%, #E6F7F8 100%)",
  accentColor: "#4FC3C7",
  iconBgClass: "bg-[#4FC3C7]/10",
} as const as ServiceTheme;

export default function MobileAdvertisingPage() {
  useEffect(() => {
    document.title =
      "Mobile Advertising Services in Guntur & Hyderabad | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Mobile advertising services in Guntur and Hyderabad. App campaigns, mobile display ads, SMS marketing, and mobile-first strategies that reach India's 600 million smartphone users.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <BreadcrumbNav
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Mobile Advertising" },
          ]}
        />
      </div>

      <ServiceHero
        title="Mobile Advertising Services"
        subtitle="Mobile Advertising"
        description="Reach India's 600 million+ smartphone users with targeted mobile advertising campaigns. From app promotion to mobile display ads and SMS marketing — comprehensive mobile-first advertising for businesses in Guntur and Hyderabad."
        theme={MOBILE_THEME}
      />

      <ServiceWhatIs
        heading="What Is Mobile Advertising?"
        paragraphs={[
          "Mobile advertising refers to all digital ads designed and optimised specifically for smartphones and tablets. With 78% of all internet usage in India happening on mobile devices, a mobile-first advertising strategy is no longer optional — it's essential for reaching your customers where they actually are.",
          "At Sri Vasundhara Solutions, our mobile advertising services in Guntur and Hyderabad cover the full spectrum: in-app ads, mobile display campaigns, Google App Campaigns, SMS marketing, and WhatsApp integration — all designed with mobile-first user experiences that drive higher engagement and conversions.",
        ]}
        bullets={[
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Mobile-First India",
            text: "78% of Indian internet users browse on smartphones. Mobile advertising is the primary channel to reach customers in Guntur and Hyderabad.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Location-Based Targeting",
            text: "Target mobile users by GPS location, hyperlocal areas, and proximity to your business for precise local advertising.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Higher Engagement",
            text: "Mobile ads deliver 40% higher click-through rates than desktop ads, with stronger emotional responses and purchase intent.",
          },
          {
            icon: <Globe className="h-6 w-6" />,
            title: "App & Web Reach",
            text: "Reach users across mobile apps, mobile browsers, and messaging platforms for complete mobile audience coverage.",
          },
        ]}
        theme={MOBILE_THEME}
      />

      <IndustryCards theme={MOBILE_THEME} />
      <BenefitCards theme={MOBILE_THEME} />
      <ProcessTimeline theme={MOBILE_THEME} />

      <WhatWeDoCards
        heading="Our Mobile Advertising Services"
        items={[
          {
            icon: <Layers className="h-6 w-6" />,
            title: "App Install Campaigns",
            description:
              "Google and Meta App Campaigns designed to maximise app installs at the lowest cost-per-install with smart bidding.",
            link: "/services/mobile-advertising",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Mobile Display Ads",
            description:
              "Responsive mobile banners, interstitial ads, and native ads running across millions of apps and mobile websites.",
            link: "/services/mobile-advertising",
          },
          {
            icon: <MessageCircle className="h-6 w-6" />,
            title: "SMS Marketing",
            description:
              "Bulk SMS campaigns with 98% open rates for promotions, appointment reminders, and transactional notifications.",
            link: "/services/mobile-advertising",
          },
          {
            icon: <Phone className="h-6 w-6" />,
            title: "Call-Only Ads",
            description:
              "Mobile ads designed to generate direct phone calls — ideal for local service businesses, clinics, and real estate.",
            link: "/services/mobile-advertising",
          },
          {
            icon: <Settings className="h-6 w-6" />,
            title: "In-App Advertising",
            description:
              "Target users inside popular apps with banner, interstitial, rewarded, and native ad formats via AdMob and Meta Audience Network.",
            link: "/services/mobile-advertising",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Mobile Landing Pages",
            description:
              "Mobile-optimised landing pages with fast load times and thumb-friendly UX for maximum mobile campaign conversions.",
            link: "/services/mobile-advertising",
          },
        ]}
        theme={MOBILE_THEME}
      />

      <WhyChooseUs theme={MOBILE_THEME} />
      <TestimonialCards />

      <ServiceFAQ
        heading="Frequently Asked Questions"
        items={[
          {
            q: "Why is mobile advertising important for businesses in Guntur?",
            a: "India is a mobile-first nation — over 78% of internet usage happens on smartphones, and this figure is even higher in Tier 2 cities like Guntur. If your ads are not optimised for mobile, you are missing the majority of potential customers who search for local services on their phones.",
          },
          {
            q: "What is the difference between mobile display ads and in-app ads?",
            a: "Mobile display ads appear on mobile websites (through Google Display Network and similar), while in-app ads appear within mobile applications. Both are valuable — mobile display ads offer broad reach while in-app ads provide highly engaged audiences within specific app categories relevant to your target customers.",
          },
          {
            q: "How do you target mobile ads locally in Guntur and Hyderabad?",
            a: "We use GPS-based location targeting to reach users within specific radii of your business, target users in Guntur or Hyderabad city boundaries, and implement hyperlocal targeting around high-traffic areas like markets, malls, and commercial districts where your target customers frequent.",
          },
          {
            q: "Can SMS marketing still work in the age of WhatsApp?",
            a: "Absolutely. SMS delivers a 98% open rate and does not require internet connectivity or an app. It's especially effective for transactional messages (OTPs, appointment confirmations), urgent promotions, and reaching older demographics or areas with limited smartphone penetration. We use it alongside WhatsApp for comprehensive mobile outreach.",
          },
          {
            q: "Why choose Sri Vasundhara Solutions for mobile advertising?",
            a: "We are mobile-first specialists with deep knowledge of mobile user behaviour in Guntur and Hyderabad. Our mobile campaigns are designed for the Indian smartphone user — fast-loading creatives, local language options, and conversion-focused landing pages that work perfectly on every screen size.",
          },
        ]}
      />

      <ServiceCTA />
    </div>
  );
}
