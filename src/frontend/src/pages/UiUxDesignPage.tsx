import {
  BarChart3,
  Eye,
  Layers,
  MousePointer,
  Palette,
  Smartphone,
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
  WEB_THEME,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <Eye className="h-6 w-6" />,
    title: "User Research",
    description:
      "In-depth user interviews, surveys, and analytics review to understand your audience's needs and pain points.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Wireframing",
    description:
      "Low-fidelity wireframes that define the information architecture and user flow before visual design begins.",
    link: "/contact-us",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "UI Design",
    description:
      "High-fidelity visual designs in Figma with your brand identity, typography, and color system.",
    link: "/contact-us",
  },
  {
    icon: <MousePointer className="h-6 w-6" />,
    title: "Prototyping",
    description:
      "Interactive clickable prototypes for user testing and stakeholder review before development.",
    link: "/contact-us",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Usability Testing",
    description:
      "Structured user testing sessions to identify friction points and validate design decisions.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Responsive Design",
    description:
      "Consistent, beautiful experiences across all device sizes and screen resolutions.",
    link: "/contact-us",
  },
];

const uiBenefits = [
  {
    icon: Users,
    title: "Better User Experience",
    description:
      "Intuitive interfaces that users love — reducing friction and increasing satisfaction.",
  },
  {
    icon: BarChart3,
    title: "Higher Conversions",
    description:
      "Strategically designed flows that guide users naturally toward conversion actions.",
  },
  {
    icon: Zap,
    title: "Reduced Bounce Rate",
    description:
      "Engaging designs that keep visitors on-page longer and exploring deeper.",
  },
  {
    icon: Smartphone,
    title: "Mobile Excellence",
    description:
      "Touch-optimized designs for the majority of users browsing on mobile.",
  },
  {
    icon: Eye,
    title: "Brand Consistency",
    description:
      "Unified visual language that reinforces your brand across every touchpoint.",
  },
  {
    icon: Palette,
    title: "Competitive Edge",
    description:
      "Premium design that positions your brand above competitors in perception.",
  },
];

const uiWhyUs = [
  {
    icon: Users,
    title: "User-Centered Process",
    description:
      "Every design decision is rooted in real user research and data — not guesswork.",
  },
  {
    icon: Palette,
    title: "Figma Experts",
    description:
      "Industry-standard Figma design files delivered for seamless developer handoff.",
  },
  {
    icon: BarChart3,
    title: "Conversion Focused",
    description:
      "Beautiful design that also converts — we never sacrifice function for aesthetics.",
  },
  {
    icon: MousePointer,
    title: "Interactive Prototypes",
    description:
      "Clickable prototypes so you see the experience before a line of code is written.",
  },
  {
    icon: Zap,
    title: "Rapid Iteration",
    description:
      "Fast design cycles with structured feedback loops to reach final designs quickly.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "Designed mobile-first to ensure excellence on the devices users rely on most.",
  },
];

const uiTestimonials = [
  {
    name: "Arun Verma",
    position: "CTO, CloudBase Technologies",
    quote:
      "The UX redesign reduced our app's drop-off rate by 65%. The team's user research process was thorough and insightful.",
    rating: 5,
  },
  {
    name: "Divya Menon",
    position: "Founder, StyleHub",
    quote:
      "Our e-commerce conversion rate doubled after the UI overhaul. Stunning visuals and flawless mobile experience.",
    rating: 5,
  },
  {
    name: "Sanjay Mehta",
    position: "CEO, FinTrack Solutions",
    quote:
      "Best UI/UX design team in Hyderabad. They delivered a complex dashboard design that our users actually love to use.",
    rating: 5,
  },
];

const uiFAQ = [
  {
    q: "What is the difference between UI and UX design?",
    a: "UX (User Experience) design focuses on how a product works and feels — the overall journey, information architecture, and usability. UI (User Interface) design focuses on how it looks — the visual elements, colors, typography, and interactive components. Both are essential for a successful digital product.",
  },
  {
    q: "What tools do you use for UI/UX design?",
    a: "We primarily work in Figma for UI design and prototyping. We also use Maze and UsabilityHub for usability testing, Hotjar for heatmaps, and Google Analytics for behavior analysis.",
  },
  {
    q: "Do you provide design handoff files for developers?",
    a: "Yes. All designs are delivered as complete Figma files with design tokens, component libraries, annotations, and developer specifications for precise implementation.",
  },
  {
    q: "How long does a UI/UX design project take?",
    a: "A typical UI/UX project for a 5–10 page website takes 2–4 weeks. More complex applications or products with multiple user types may take 4–8 weeks depending on scope.",
  },
  {
    q: "Do you conduct user testing before finalizing designs?",
    a: "Yes. User testing is a core part of our process. We run moderated or unmoderated sessions with real users to validate designs and identify improvement areas before developer handoff.",
  },
  {
    q: "Can you redesign our existing app's interface?",
    a: "Absolutely. We start with a UX audit of your current interface to identify pain points, then follow our full design process to create a modern, improved experience that your users will love.",
  },
];

export default function UiUxDesignPage() {
  useEffect(() => {
    document.title = "UI/UX Design Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional UI/UX design services in Guntur and Hyderabad. User research, wireframing, Figma prototyping, usability testing, and responsive design.",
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
              { label: "UI/UX Design" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="UI/UX Design Services"
        subtitle="Web Services"
        description="User-centered interface design that increases engagement, reduces bounce rates, and drives conversions. Research-backed, prototype-tested, Figma-delivered."
        theme={WEB_THEME}
      />

      <ServiceWhatIs
        heading="What Is UI/UX Design?"
        paragraphs={[
          "UI/UX design is the process of creating digital products that are both visually appealing and easy to use. Great design is invisible — it guides users naturally, reduces friction, and creates positive experiences that build loyalty and trust.",
          "At Sri Vasundhara Solutions, our UI/UX process starts with user research and ends with tested, developer-ready Figma files. We design for real users, measure with real data, and deliver results through beautiful, functional interfaces.",
        ]}
        bullets={[
          {
            icon: <Eye className="h-6 w-6" />,
            title: "User Research",
            text: "Deep research to understand your users before a single pixel is placed.",
          },
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Wireframing",
            text: "Structured layouts that define flow before visual design begins.",
          },
          {
            icon: <MousePointer className="h-6 w-6" />,
            title: "Prototyping",
            text: "Interactive clickable prototypes for testing before development.",
          },
          {
            icon: <Palette className="h-6 w-6" />,
            title: "Visual Design",
            text: "High-fidelity Figma designs with full component libraries.",
          },
        ]}
        theme={WEB_THEME}
      />

      <IndustryCards theme={WEB_THEME} />

      <BenefitCards theme={WEB_THEME} benefits={uiBenefits} />

      <ProcessTimeline theme={WEB_THEME} />

      <WhatWeDoCards
        heading="Our UI/UX Design Services"
        items={whatWeDoItems}
        theme={WEB_THEME}
      />

      <WhyChooseUs theme={WEB_THEME} items={uiWhyUs} />

      <TestimonialCards testimonials={uiTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={uiFAQ} />

      <ServiceCTA
        heading="Ready To Redesign Your User Experience?"
        subtext="Get a free UX audit and discover how better design can transform your conversion rates."
      />
    </div>
  );
}
