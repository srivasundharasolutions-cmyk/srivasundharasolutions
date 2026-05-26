import {
  BarChart3,
  Film,
  Layers,
  Palette,
  Play,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import {
  BenefitCards,
  IndustryCards,
  ProcessTimeline,
  SMM_THEME,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  ServiceWhatIs,
  TestimonialCards,
  WhatWeDoCards,
  WhyChooseUs,
} from "../components/ServicePageComponents";

const whatWeDoItems = [
  {
    icon: <Play className="h-6 w-6" />,
    title: "Animated Explainer Videos",
    description:
      "2D and 3D animated explainers that simplify complex products, services, or concepts.",
    link: "/contact-us",
  },
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Logo Animation",
    description:
      "Dynamic logo reveals and sting animations for video intros, outros, and brand content.",
    link: "/contact-us",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Infographic Animation",
    description:
      "Data-driven animated infographics that make statistics and information engaging.",
    link: "/contact-us",
  },
  {
    icon: <Film className="h-6 w-6" />,
    title: "Title Sequences",
    description:
      "Professional animated title sequences and lower-third graphics for video content.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Social Media Animations",
    description:
      "Animated posts, stories, and ads that stop the scroll and drive engagement.",
    link: "/contact-us",
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Ad Motion Graphics",
    description:
      "Animated video ads for YouTube, Facebook, and Google that capture attention in seconds.",
    link: "/contact-us",
  },
];

const motionBenefits = [
  {
    icon: TrendingUp,
    title: "Increased Engagement",
    description:
      "Animated content holds attention 3–5x longer than static visuals on social media.",
  },
  {
    icon: BarChart3,
    title: "Better Comprehension",
    description:
      "Animation explains complex ideas faster and more memorably than text alone.",
  },
  {
    icon: Sparkles,
    title: "Premium Brand Image",
    description:
      "Motion graphics signal a professional, modern brand that invests in quality.",
  },
  {
    icon: Play,
    title: "Higher Ad Performance",
    description:
      "Animated ads outperform static images in click-through and conversion rates.",
  },
  {
    icon: Layers,
    title: "Versatile Content",
    description:
      "One animation repurposed for YouTube, Instagram, LinkedIn, and web use.",
  },
  {
    icon: Zap,
    title: "Timeless Assets",
    description:
      "Quality motion graphics remain effective and relevant for years of use.",
  },
];

const motionWhyUs = [
  {
    icon: Film,
    title: "After Effects Experts",
    description:
      "Adobe After Effects specialists creating smooth, professional animations.",
  },
  {
    icon: Sparkles,
    title: "Creative Storytelling",
    description:
      "Every animation tells a story that engages viewers and communicates clearly.",
  },
  {
    icon: Palette,
    title: "Brand Aligned",
    description:
      "Motion style, colors, and typography matched perfectly to your brand identity.",
  },
  {
    icon: Zap,
    title: "Fast Production",
    description: "Logo animations in 3‗5 days; explainer videos in 10–14 days.",
  },
  {
    icon: TrendingUp,
    title: "Performance Focused",
    description:
      "Animations optimized for the specific platform and campaign objective.",
  },
  {
    icon: BarChart3,
    title: "Transparent Process",
    description:
      "Storyboard approval before production so there are no surprises.",
  },
];

const motionTestimonials = [
  {
    name: "Arjun Menon",
    position: "Founder, Menon EduTech",
    quote:
      "The animated explainer video increased our app sign-ups by 34%. Best motion graphics team in Hyderabad.",
    rating: 5,
  },
  {
    name: "Preethi Iyer",
    position: "Marketing Director, IyerTech",
    quote:
      "Our logo animation is stunning — it's become our brand's signature. The quality rivals what we've seen from top agencies.",
    rating: 5,
  },
  {
    name: "Sudhir Agarwal",
    position: "CEO, Agarwal Fintech",
    quote:
      "The product explainer they animated made our complex financial product immediately understandable. Worth every rupee.",
    rating: 5,
  },
];

const motionFAQ = [
  {
    q: "What is motion graphics?",
    a: "Motion graphics is the art of animating graphic design elements — text, shapes, icons, and illustrations — to create engaging, information-rich video content. Unlike traditional video, motion graphics don't require live footage; everything is created digitally.",
  },
  {
    q: "How long does a motion graphics video take?",
    a: "Logo animations take 3–5 business days. Simple social media animations take 2–4 days. Full animated explainer videos (60–90 seconds) take 10–15 business days including storyboard, design, and animation phases.",
  },
  {
    q: "Do I need to provide a script?",
    a: "We can provide the script as part of our service. We work with professional copywriters to craft compelling scripts for explainer videos. Alternatively, you can provide your own script and we'll work from that.",
  },
  {
    q: "What software do you use?",
    a: "We primarily use Adobe After Effects for complex animation, along with Illustrator for asset creation. For 3D elements, we use Cinema 4D. All source files are included in final delivery.",
  },
  {
    q: "Can you add a voiceover to the animated video?",
    a: "Yes. We work with professional voice artists in English, Hindi, and Telugu. We record, produce, and sync the voiceover with your animation for a polished final product.",
  },
  {
    q: "What video formats do you deliver?",
    a: "We deliver in MP4 (H.264 and H.265), MOV (ProRes), and WebM formats. We provide the correct specifications for YouTube, Instagram, Facebook, and web embedding.",
  },
];

export default function MotionGraphicsPage() {
  useEffect(() => {
    document.title = "Motion Graphics Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional motion graphics services in Guntur and Hyderabad. Animated explainer videos, logo animation, infographic animation, and ad creatives. Get a free quote.",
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
              { label: "Motion Graphics" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Motion Graphics Services"
        subtitle="Creative Services"
        description="Animated explainer videos, logo animations, infographic animations, and motion ad creatives that captivate audiences and elevate your brand above competitors."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Are Motion Graphics?"
        paragraphs={[
          "Motion graphics is the art of bringing graphic design to life through animation. Animated explainer videos, logo reveals, kinetic typography, and data animations — all create engaging experiences that communicate faster and more memorably than any static medium.",
          "At Sri Vasundhara Solutions, our After Effects specialists craft motion graphics that perfectly align with your brand identity. Whether it's a 5-second logo sting or a 90-second product explainer, we deliver studio-quality animation with transparent timelines and revision rounds.",
        ]}
        bullets={[
          {
            icon: <Play className="h-6 w-6" />,
            title: "Explainer Videos",
            text: "Animated explainers that simplify complex products and services.",
          },
          {
            icon: <Sparkles className="h-6 w-6" />,
            title: "Logo Animation",
            text: "Dynamic logo reveals for video intros and brand content.",
          },
          {
            icon: <BarChart3 className="h-6 w-6" />,
            title: "Infographic Animations",
            text: "Data and statistics brought to life through motion.",
          },
          {
            icon: <Layers className="h-6 w-6" />,
            title: "Social Animations",
            text: "Animated posts and ads that stop the scroll.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={motionBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Motion Graphics Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={motionWhyUs} />

      <TestimonialCards testimonials={motionTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={motionFAQ} />

      <ServiceCTA
        heading="Ready To Animate Your Brand?"
        subtext="Get a free motion graphics consultation and see how animation can transform your content strategy."
      />
    </div>
  );
}
