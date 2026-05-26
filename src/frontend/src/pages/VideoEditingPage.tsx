import {
  BarChart3,
  Film,
  Layers,
  Palette,
  Play,
  Smartphone,
  Star,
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
    title: "Promotional Videos",
    description:
      "High-quality promotional videos that showcase your products, services, and brand story.",
    link: "/contact-us",
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Social Media Videos",
    description:
      "Short-form video content optimized for Instagram Reels, YouTube Shorts, and TikTok.",
    link: "/contact-us",
  },
  {
    icon: <Film className="h-6 w-6" />,
    title: "Corporate Videos",
    description:
      "Professional corporate videos, company profiles, and training content.",
    link: "/contact-us",
  },
  {
    icon: <Palette className="h-6 w-6" />,
    title: "Color Grading",
    description:
      "Professional color correction and cinematic color grading to enhance every frame.",
    link: "/contact-us",
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "Testimonial Videos",
    description:
      "Client testimonial and case study videos that build social proof and trust.",
    link: "/contact-us",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Ad Video Production",
    description:
      "Performance video ads for YouTube, Facebook, Instagram, and Google Ads campaigns.",
    link: "/contact-us",
  },
];

const videoBenefits = [
  {
    icon: TrendingUp,
    title: "Higher Engagement",
    description:
      "Video content generates 1200% more shares than text and image content combined.",
  },
  {
    icon: BarChart3,
    title: "Better Conversions",
    description:
      "Landing pages with video convert 80% better than those with only images.",
  },
  {
    icon: Play,
    title: "Longer Watch Times",
    description:
      "Quality editing keeps viewers watching longer, increasing platform reach.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description:
      "Videos formatted for vertical, square, and widescreen across all platforms.",
  },
  {
    icon: Star,
    title: "Brand Authority",
    description:
      "Professional videos position your brand as an industry leader and expert.",
  },
  {
    icon: Zap,
    title: "Fast Production",
    description:
      "Quick turnaround editing with clear revision process and deadlines.",
  },
];

const videoWhyUs = [
  {
    icon: Film,
    title: "Expert Editors",
    description:
      "Professional video editors with 5+ years in promotional and social media content.",
  },
  {
    icon: Palette,
    title: "Cinematic Quality",
    description:
      "Professional color grading, sound design, and transitions for premium output.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    description:
      "Most edits completed in 3‗5 business days with rush options available.",
  },
  {
    icon: Smartphone,
    title: "Multi-Platform",
    description:
      "Every video exported in all required formats and aspect ratios.",
  },
  {
    icon: TrendingUp,
    title: "Result-Oriented",
    description:
      "Editing style optimized for the platform and goal — not just aesthetics.",
  },
  {
    icon: BarChart3,
    title: "Revision Friendly",
    description:
      "Structured feedback process ensures the final video matches your vision.",
  },
];

const videoTestimonials = [
  {
    name: "Nikhil Kapoor",
    position: "Marketing Director, Kapoor Foods",
    quote:
      "Our product video by Sri Vasundhara got 500K views on Instagram in the first week. The editing quality is world-class.",
    rating: 5,
  },
  {
    name: "Asha Thomas",
    position: "Founder, AshaCare Hospital",
    quote:
      "The corporate video they edited for us is stunning. It perfectly captures our hospital's care and professionalism.",
    rating: 5,
  },
  {
    name: "Raj Pillai",
    position: "CEO, Pillai Real Estate",
    quote:
      "Our property tour videos look like high-budget productions. The color grading is exceptional. Highly recommend.",
    rating: 5,
  },
];

const videoFAQ = [
  {
    q: "What types of video editing services do you offer?",
    a: "We offer promotional video editing, social media short-form video (Reels/Shorts), corporate video production editing, color grading, audio mixing, testimonial videos, and advertising video content for all major platforms.",
  },
  {
    q: "How long does video editing take?",
    a: "Short social media videos (under 60 seconds) typically take 2–3 business days. Promotional and corporate videos (2–5 minutes) take 5‗7 business days. Complex productions with extensive effects may take up to 2 weeks.",
  },
  {
    q: "What footage formats do you accept?",
    a: "We accept all common video formats: MP4, MOV, AVI, MXF, ProRes, and RAW footage from any camera or smartphone. Footage can be shared via Google Drive, Dropbox, or WeTransfer.",
  },
  {
    q: "Do you provide music and voiceover?",
    a: "Yes. We source royalty-free background music suited to your brand's tone. For voiceovers, we work with professional voice artists and can provide recordings in Hindi, Telugu, or English.",
  },
  {
    q: "What aspect ratios do you deliver in?",
    a: "We deliver in all formats your campaign requires: 16:9 for YouTube, 9:16 for Reels and Stories, 1:1 for Instagram feed, and 4:5 for Facebook. All in a single project fee.",
  },
  {
    q: "Can you add subtitles and captions?",
    a: "Yes. We add accurate subtitles and captions to all videos — essential for social media where 85% of videos are watched without sound. Captions significantly improve watch time and accessibility.",
  },
];

export default function VideoEditingPage() {
  useEffect(() => {
    document.title = "Video Editing Services | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Professional video editing services in Guntur and Hyderabad. Promotional videos, social media reels, corporate videos, color grading, and ad production.",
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
              { label: "Video Editing" },
            ]}
          />
        </div>
      </div>

      <ServiceHero
        title="Video Editing Services"
        subtitle="Creative Services"
        description="Cinematic promotional videos, social media reels, corporate content, and ad creatives that engage audiences and drive measurable business results."
        theme={SMM_THEME}
      />

      <ServiceWhatIs
        heading="What Is Professional Video Editing?"
        paragraphs={[
          "Professional video editing transforms raw footage into compelling visual stories that engage audiences and drive action. In today's digital landscape, video is the most powerful content format — generating more engagement, conversions, and brand recall than any other medium.",
          "At Sri Vasundhara Solutions, our video editors combine technical expertise with creative storytelling. From cinematic color grading to platform-optimized social media shorts, we deliver videos that elevate your brand and produce measurable ROI.",
        ]}
        bullets={[
          {
            icon: <Film className="h-6 w-6" />,
            title: "Cinematic Quality",
            text: "Professional color grading and sound design for premium output.",
          },
          {
            icon: <Smartphone className="h-6 w-6" />,
            title: "Multi-Platform",
            text: "All aspect ratios delivered: 16:9, 9:16, 1:1, 4:5.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Fast Delivery",
            text: "2–5 business day turnaround for most projects.",
          },
          {
            icon: <TrendingUp className="h-6 w-6" />,
            title: "Results-Driven",
            text: "Editing optimized for engagement, retention, and conversion.",
          },
        ]}
        theme={SMM_THEME}
      />

      <IndustryCards theme={SMM_THEME} />

      <BenefitCards theme={SMM_THEME} benefits={videoBenefits} />

      <ProcessTimeline theme={SMM_THEME} />

      <WhatWeDoCards
        heading="Video Editing Services We Offer"
        items={whatWeDoItems}
        theme={SMM_THEME}
      />

      <WhyChooseUs theme={SMM_THEME} items={videoWhyUs} />

      <TestimonialCards testimonials={videoTestimonials} />

      <ServiceFAQ heading="Frequently Asked Questions" items={videoFAQ} />

      <ServiceCTA
        heading="Ready To Create Compelling Video Content?"
        subtext="Get a free video consultation and see how professional editing can transform your content strategy."
      />
    </div>
  );
}
