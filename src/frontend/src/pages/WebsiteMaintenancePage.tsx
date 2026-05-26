import {
  BarChart3,
  CheckCircle,
  Clock,
  Database,
  Lock,
  RefreshCw,
  Server,
  Shield,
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
  WEB_THEME,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: "Regular Updates",
    description:
      "WordPress core, plugin, and theme updates applied safely with compatibility testing.",
    link: "/contact-us",
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: "Security Monitoring",
    description:
      "24/7 malware scanning, firewall management, and immediate threat response.",
    link: "/contact-us",
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: "Daily Backups",
    description:
      "Automated daily backups stored offsite with one-click restoration capability.",
    link: "/contact-us",
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: "Uptime Monitoring",
    description:
      "Real-time uptime monitoring with instant alerts and rapid recovery protocols.",
    link: "/contact-us",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Performance Optimization",
    description:
      "Regular speed audits, database cleanup, and performance tuning for fast load times.",
    link: "/contact-us",
  },
  {
    icon: <CheckCircle className="h-6 w-6" />,
    title: "Content Updates",
    description:
      "Text, image, and page updates so your website always reflects current business information.",
    link: "/contact-us",
  },
];

const maintBenefits = [
  {
    icon: Shield,
    title: "Enhanced Security",
    description:
      "Proactive protection against hackers, malware, and emerging vulnerabilities.",
  },
  {
    icon: Clock,
    title: "Maximum Uptime",
    description:
      "99.9% uptime guarantee with rapid response to any outage or issue.",
  },
  {
    icon: Zap,
    title: "Faster Performance",
    description:
      "Regular optimizations keep your site running at peak speed continuously.",
  },
  {
    icon: Database,
    title: "Safe Backups",
    description:
      "Daily automated backups protect against data loss from any cause.",
  },
  {
    icon: BarChart3,
    title: "Better Rankings",
    description:
      "Google favors secure, fast, and updated websites in search rankings.",
  },
  {
    icon: RefreshCw,
    title: "Always Current",
    description:
      "Latest software versions ensure compatibility, performance, and security.",
  },
];

const maintWhyUs = [
  {
    icon: Shield,
    title: "Proactive Approach",
    description:
      "We fix issues before they affect your visitors or search rankings.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    description: "Critical issues resolved within hours, not days.",
  },
  {
    icon: Database,
    title: "Automated Backups",
    description:
      "Daily backups with instant restore capability for complete peace of mind.",
  },
  {
    icon: BarChart3,
    title: "Monthly Reports",
    description:
      "Detailed maintenance reports showing every update and optimization applied.",
  },
  {
    icon: Lock,
    title: "Security Experts",
    description:
      "Certified security professionals protecting your website and business data.",
  },
  {
    icon: Zap,
    title: "Performance Focus",
    description:
      "Regular speed audits and optimizations keep your site at peak performance.",
  },
];

const maintTestimonials = [
  {
    name: "Sunil Gupta",
    position: "Owner, Gupta Jewellers",
    quote:
      "Our website has had zero downtime since Sri Vasundhara took over maintenance. They're always one step ahead of problems.",
    rating: 5,
  },
  {
    name: "Dr. Lakshmi Rao",
    position: "Director, CareFirst Hospital",
    quote:
      "The security monitoring saved us from a major hack attempt. Professional, fast, and completely reliable.",
    rating: 5,
  },
  {
    name: "Ravi Krishnan",
    position: "CEO, Krishnan Exports",
    quote:
      "Monthly reports are detailed and transparent. Our site speed improved by 40% after their first performance audit.",
    rating: 5,
  },
];

const maintFAQ = [
  {
    q: "What does website maintenance include?",
    a: "Our maintenance packages cover WordPress core/plugin/theme updates, security monitoring, daily backups, uptime monitoring, performance optimization, and up to 2 hours of content updates per month.",
  },
  {
    q: "How often do you update plugins and themes?",
    a: "We monitor for updates daily and apply them within 48 hours of release, after compatibility testing on a staging copy of your site to ensure nothing breaks.",
  },
  {
    q: "What happens if my website gets hacked?",
    a: "We respond within 2 hours for active security incidents. We remove all malware, identify the entry point, apply fixes, and restore a clean backup if needed — at no extra charge under our security plans.",
  },
  {
    q: "How are backups stored?",
    a: "Daily backups are stored in secure offsite cloud storage. We retain 30 days of backup history, allowing restoration to any point within the past month.",
  },
  {
    q: "Can you maintain websites built by another developer?",
    a: "Yes. We take over maintenance for any existing website regardless of who built it. We start with a full technical audit to establish a baseline and then implement our maintenance protocols.",
  },
  {
    q: "Do I get a monthly maintenance report?",
    a: "Yes. Every month you receive a detailed report listing all updates applied, security scans performed, backups completed, uptime statistics, and any issues identified and resolved.",
  },
];

export default function WebsiteMaintenancePage() {
  useEffect(() => {
    document.title = "Website Maintenance Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional website maintenance services in Guntur and Hyderabad. Security monitoring, updates, backups, uptime monitoring, and performance optimization.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Website Maintenance" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Website Maintenance Services"
        subtitle="Web Services"
        description="Keep your website fast, secure, and always up-to-date with our professional maintenance packages for businesses in Guntur and Hyderabad."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is Website Maintenance?"
        paragraphs={[
          "Website maintenance is the ongoing process of monitoring, updating, and optimizing your website to ensure it performs at its best at all times. A neglected website quickly becomes a security risk, ranking liability, and poor user experience.",
          "At Sri Vasundhara Solutions, we provide comprehensive monthly maintenance plans that handle every technical aspect of your website — so you can focus on running your business while we keep your site fast, secure, and up-to-date.",
        ]}
        bullets={[
          {
            icon: <Shield className="h-6 w-6" />,
            title: "Security",
            text: "Ongoing protection against malware, hacks, and vulnerabilities.",
          },
          {
            icon: <RefreshCw className="h-6 w-6" />,
            title: "Updates",
            text: "Core, plugin, and theme updates applied safely every week.",
          },
          {
            icon: <Database className="h-6 w-6" />,
            title: "Backups",
            text: "Daily automated backups with instant restore capability.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Performance",
            text: "Regular optimizations to maintain peak loading speed.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={maintBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="What Our Maintenance Covers"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={maintWhyUs} />

      <TestimonialCards testimonials={maintTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={maintFAQ} />

      <ServiceCTA
        heading="Ready To Protect Your Website?"
        subtext="Get a free maintenance audit and discover exactly what your website needs to stay secure and fast."
      />
    </div>
  );
}
