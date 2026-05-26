import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";

export default function AboutPage() {
  useEffect(() => {
    document.title =
      "About Sri Vasundhara Solutions | Digital Marketing Agency";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Learn about Sri Vasundhara Solutions – a trusted digital marketing agency in Guntur and Hyderabad helping businesses grow online since 2020.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section
        style={{
          background: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
        }}
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            light
          />
          <Badge
            className="mb-4 border-white/30 text-white"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            About Us
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            About Sri Vasundhara Solutions
          </h1>
          <p className="text-lg text-white/80 max-w-2xl">
            Your trusted{" "}
            <strong className="text-white">
              digital marketing agency in Guntur &amp; Hyderabad
            </strong>{" "}
            – helping businesses grow online with ROI-focused digital marketing
            strategies.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="section-heading mb-6">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sri Vasundhara Solutions is a results-driven{" "}
                <strong>digital marketing agency in Guntur</strong> and
                Hyderabad, founded to help small businesses, startups, and local
                enterprises grow their online presence. We specialize in SEO,
                Google Ads, Social Media Marketing, Website Design, and Local
                SEO.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We understand the local market dynamics in Guntur and Hyderabad
                and create customized strategies that deliver measurable
                results. Our team of digital marketing experts combines
                creativity with data to help businesses rank higher on Google,
                generate more leads, and increase revenue.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you're a restaurant in Guntur, a clinic in Hyderabad, or
                a startup anywhere in India, we have the expertise to help you
                succeed online. Our affordable digital marketing services are
                designed to deliver maximum ROI for businesses of all sizes.
              </p>
              <div className="space-y-3">
                {[
                  "100% transparent reporting and communication",
                  "Customized strategies for each business",
                  "ROI-focused campaigns with measurable results",
                  "Local expertise in Guntur and Hyderabad markets",
                  "Bilingual support in Telugu and English",
                  "Affordable pricing for small businesses and startups",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div
                      className="h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background:
                          "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
                      }}
                    >
                      <CheckCircle className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {/* Mission/Vision Card */}
              <div
                className="rounded-2xl p-8 mb-6 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
                }}
              >
                <h3 className="text-2xl font-bold mb-6 font-display">
                  Our Mission &amp; Vision
                </h3>
                <div className="space-y-5">
                  <div
                    className="rounded-xl p-4"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    <h4 className="font-bold text-yellow-300 mb-2">Mission</h4>
                    <p className="text-white/85 text-sm leading-relaxed">
                      To empower businesses in Guntur, Hyderabad, and across
                      India with affordable, results-driven digital marketing
                      strategies that generate real growth and measurable ROI.
                    </p>
                  </div>
                  <div
                    className="rounded-xl p-4"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    <h4 className="font-bold text-yellow-300 mb-2">Vision</h4>
                    <p className="text-white/85 text-sm leading-relaxed">
                      To be the most trusted{" "}
                      <strong className="text-white">
                        digital marketing agency in Andhra Pradesh and Telangana
                      </strong>
                      , known for transparency, innovation, and delivering
                      exceptional client results.
                    </p>
                  </div>
                  <div
                    className="rounded-xl p-4"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    <h4 className="font-bold text-yellow-300 mb-2">Values</h4>
                    <p className="text-white/85 text-sm leading-relaxed">
                      Integrity, innovation, accountability, and client success.
                      We treat every client's business as our own and work
                      relentlessly to achieve their goals.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    value: "50+",
                    label: "Projects Completed",
                    gradient:
                      "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
                  },
                  {
                    value: "20+",
                    label: "Happy Clients",
                    gradient:
                      "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
                  },
                  {
                    value: "5",
                    label: "Core Services",
                    gradient:
                      "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
                  },
                  {
                    value: "100%",
                    label: "Satisfaction Rate",
                    gradient:
                      "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
                  },
                ].map(({ value, label, gradient }) => (
                  <div
                    key={label}
                    className="rounded-xl p-5 text-center border border-white/40 backdrop-blur-sm"
                    style={{ background: "rgba(255,255,255,0.8)" }}
                  >
                    <div
                      className="text-3xl font-bold font-display bg-clip-text text-transparent"
                      style={{
                        backgroundImage: gradient,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author / E-E-A-T Section */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #f0f4ff 0%, #f5f0ff 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-10">Meet Our Expert</h2>
          <div
            className="rounded-2xl p-6 sm:p-10 border border-white/60 shadow-lg backdrop-blur-sm"
            style={{ background: "rgba(255,255,255,0.9)" }}
            data-ocid="about.expert.section"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Image Column */}
              <div className="flex justify-center md:justify-start">
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, #FF2D8D, #FF7A00, #00C2FF)",
                    padding: "4px",
                    borderRadius: "50%",
                    boxShadow:
                      "0 0 30px rgba(255, 45, 141, 0.4), 0 0 60px rgba(0, 194, 255, 0.2)",
                    display: "inline-block",
                  }}
                >
                  <img
                    src="/assets/founder-photo.png"
                    alt="Gajjalakonda Srinu - Digital Marketing Expert & Founder"
                    className="rounded-full object-cover object-top w-40 h-40 md:w-52 md:h-52"
                    style={{ display: "block" }}
                    data-ocid="about.expert.image"
                  />
                </div>
              </div>

              {/* Content Column */}
              <div className="text-center md:text-left">
                <h3
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 font-display"
                  data-ocid="about.expert.name"
                >
                  Gajjalakonda Srinu
                </h3>
                <p
                  className="text-base sm:text-lg font-semibold mb-5 bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                  data-ocid="about.expert.role"
                >
                  Digital Marketing Expert & Founder
                </p>
                <p
                  className="text-muted-foreground leading-relaxed text-sm sm:text-base"
                  data-ocid="about.expert.description"
                >
                  With hands-on experience in SEO, Google Ads, and performance
                  marketing, Gajjalakonda Srinu leads the strategy and
                  freelancer team at Sri Vasundhara Solutions. He specializes in
                  helping businesses worldwide across multiple industries
                  improve their online visibility, generate quality leads, and
                  achieve sustainable business growth through data-driven
                  digital marketing strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-10">
            Our Digital Marketing Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "SEO Services in Guntur & Hyderabad",
                desc: "Rank higher on Google with proven SEO strategies.",
                to: "/seo-services",
                gradient: "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
              },
              {
                title: "Google Ads Services",
                desc: "High-ROI Google Ads campaigns for lead generation.",
                to: "/google-ads-services",
                gradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
              },
              {
                title: "Social Media Marketing",
                desc: "Grow your brand and generate leads on social platforms.",
                to: "/social-media-marketing",
                gradient: "linear-gradient(135deg, #FF7A00 0%, #FFC400 100%)",
              },
              {
                title: "Website Design",
                desc: "Fast, mobile-first, SEO-friendly websites.",
                to: "/website-design",
                gradient: "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
              },
              {
                title: "Local SEO Services",
                desc: "Improve local rankings in Guntur and Hyderabad.",
                to: "/local-seo-services",
                gradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
              },
              {
                title: "Contact Us",
                desc: "Get a free consultation and digital marketing audit.",
                to: "/contact-us",
                gradient: "linear-gradient(135deg, #FF2D8D 0%, #8A2BE2 100%)",
              },
            ].map(({ title, desc, to, gradient }, i) => (
              <Link
                key={title}
                to={to}
                className="group rounded-xl p-5 border border-white/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm block"
                style={{ background: "rgba(255,255,255,0.8)" }}
                data-ocid={`about.service.${i + 1}`}
              >
                <div
                  className="h-1.5 w-12 rounded-full mb-4 group-hover:w-full transition-all duration-500"
                  style={{ background: gradient }}
                />
                <h3 className="font-bold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-display">
            Ready to Work With Us?
          </h2>
          <p className="text-white/85 mb-8">
            Get a free digital marketing consultation and audit for your
            business today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact-us">
              <Button
                className="text-white font-bold px-8 py-4 text-base shadow-lg hover:opacity-90 transition-opacity border-0"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.4)",
                }}
                data-ocid="about.cta_button"
              >
                Get Free Audit
              </Button>
            </Link>
            <a
              href="https://wa.me/919398241974"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-lg transition-all hover:opacity-90 text-white"
              style={{
                background: "rgba(0,0,0,0.2)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
