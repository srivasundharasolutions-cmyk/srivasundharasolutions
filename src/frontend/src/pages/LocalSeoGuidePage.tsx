import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import FAQItem from "../components/FAQItem";

const WARM = "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)";
const COOL = "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 50%, #2962FF 100%)";

export default function LocalSeoGuidePage() {
  useEffect(() => {
    document.title = "Local SEO Guide for Guntur Businesses | SVS Blog";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Complete local SEO guide for businesses in Guntur and Hyderabad. Step-by-step strategies to rank on Google Maps and dominate local search.",
      );
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a1a" }}>
      {/* Hero Banner — cool gradient */}
      <section
        className="relative py-16 overflow-hidden"
        style={{ background: COOL }}
        data-ocid="blog.local_seo_hero_section"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 100%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: "Local SEO Guide" },
            ]}
          />
          <span
            className="inline-block mb-4 text-xs font-bold px-4 py-1.5 rounded-full text-white"
            style={{
              background: "rgba(255,255,255,0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            Local SEO
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Local SEO Guide for Guntur Businesses
          </h1>
          <div className="flex items-center gap-3 text-sm text-white/80">
            <span>Mar 8, 2026</span>
            <span>\u00b7</span>
            <span>9 min read</span>
            <span>\u00b7</span>
            <span>By Sri Vasundhara Solutions</span>
          </div>
        </div>
      </section>

      <article className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 md:p-12"
            style={{
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              If you run a local business in Guntur or Hyderabad,{" "}
              <strong className="text-white">Local SEO</strong> is your most
              powerful tool for attracting nearby customers. When someone
              searches{" "}
              <em className="text-white/90">
                "digital marketing agency near me"
              </em>{" "}
              or <em className="text-white/90">"best restaurant in Guntur"</em>,
              Google shows local results based on proximity, relevance, and
              prominence. This guide will show you exactly how to rank in those
              local results.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              What is Local SEO?
            </h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Local SEO is the process of optimizing your online presence to
              appear in location-based searches. Unlike regular SEO which
              targets national or global audiences, Local SEO focuses on ranking
              your business for searches made by people in your geographic area
              \u2013 Guntur, Hyderabad, KPHB, Vijayawada, etc.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              The 3 Pillars of Local SEO Success
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                {
                  title: "Proximity",
                  desc: "How close your business is to the searcher. You can't control this, but optimizing your service area in Google Business Profile helps.",
                },
                {
                  title: "Relevance",
                  desc: "How well your business matches the search query. Optimize your GBP categories, website content, and keywords for maximum relevance.",
                },
                {
                  title: "Prominence",
                  desc: "How well-known your business is online. Reviews, citations, backlinks, and mentions all contribute to prominence.",
                },
              ].map(({ title, desc }, i) => (
                <div
                  key={title}
                  className="rounded-xl p-5 text-center"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 text-white font-bold"
                    style={{ background: COOL }}
                  >
                    {i + 1}
                  </div>
                  <h3
                    className="font-bold mb-2 bg-clip-text text-transparent"
                    style={{ backgroundImage: COOL }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm text-white/60">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              Step-by-Step Local SEO Guide for Guntur Businesses
            </h2>
            <div className="space-y-6 mb-8">
              {[
                {
                  step: "Step 1: Claim and Optimize Your Google Business Profile",
                  details: [
                    "Claim your Google Business Profile (GBP) at business.google.com",
                    "Add complete business information: name, address, phone (NAP), website, hours",
                    "Choose the most specific business categories (e.g., 'Digital Marketing Agency')",
                    "Add high-quality photos of your business, team, and work",
                    "Write a keyword-rich business description including 'Guntur' and 'Hyderabad'",
                    "Add your products/services with descriptions and prices",
                    "Enable messaging and Q&A features",
                  ],
                },
                {
                  step: "Step 2: Build Local Citations",
                  details: [
                    "List your business on Justdial, Sulekha, IndiaMART, and TradeIndia",
                    "Ensure NAP consistency across all directories",
                    "Submit to industry-specific directories relevant to your business",
                    "Add your business to Google Maps, Apple Maps, and Bing Maps",
                    "Build citations on local Guntur and Hyderabad business directories",
                  ],
                },
                {
                  step: "Step 3: Generate and Manage Reviews",
                  details: [
                    "Ask satisfied customers to leave Google reviews",
                    "Create a simple review request process (WhatsApp message with direct link)",
                    "Respond to every review \u2013 positive and negative \u2013 professionally",
                    "Aim for a minimum of 10 reviews with a 4.5+ star rating",
                    "Monitor and respond to reviews on Justdial, Facebook, and other platforms",
                  ],
                },
                {
                  step: "Step 4: Create Location-Specific Website Content",
                  details: [
                    "Create dedicated pages for each city you serve (Guntur, Hyderabad, Vijayawada)",
                    "Include location keywords naturally: 'digital marketing agency in Guntur'",
                    "Add your complete address and Google Maps embed to your contact page",
                    "Create content about local events, news, and community involvement",
                    "Use structured data markup (LocalBusiness schema) on your website",
                  ],
                },
              ].map(({ step, details }) => (
                <div
                  key={step}
                  className="rounded-xl p-6"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <h3 className="font-bold text-white mb-3">{step}</h3>
                  <ul className="space-y-2">
                    {details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-white/60"
                      >
                        <span
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                          style={{ background: COOL }}
                        >
                          \u2713
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              Frequently Asked Questions
            </h2>
            <FAQItem
              q="How do I rank my business on Google Maps in Guntur?"
              a="To rank on Google Maps in Guntur: claim and fully optimize your Google Business Profile, build consistent citations on major directories, generate positive customer reviews, create location-specific content on your website, and build local backlinks from Guntur-based websites and news portals."
            />
            <FAQItem
              q="How long does Local SEO take to show results in Hyderabad?"
              a="Local SEO typically shows results faster than organic SEO. Most businesses in Hyderabad see improvements in Google Maps rankings within 4-8 weeks of optimization. Significant ranking improvements take 3-4 months of consistent effort."
            />
            <FAQItem
              q="What is the difference between Local SEO and regular SEO?"
              a="Regular SEO targets national/global rankings for broad keywords. Local SEO targets geographic-specific rankings like 'near me' searches and Google Maps results. Local SEO uses Google Business Profile optimization, local citations, and location-specific content, which regular SEO doesn't focus on."
            />

            <div className="mt-8 rounded-2xl p-6" style={{ background: COOL }}>
              <h3 className="font-bold text-white mb-4 font-display">
                Need Help with Local SEO?
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { to: "/local-seo-services", label: "Local SEO Services" },
                  { to: "/seo-services", label: "Full SEO Services" },
                  { to: "/contact-us", label: "Get Free Local SEO Audit" },
                ].map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className="text-sm font-semibold px-4 py-2 rounded-lg text-white hover:opacity-80 transition-opacity"
                    style={{
                      background: "rgba(255,255,255,0.25)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <section
        className="py-16 mx-4 mb-16 rounded-3xl relative overflow-hidden"
        style={{ background: COOL }}
        data-ocid="blog.local_seo_cta_section"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: WARM }}
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-display">
            Dominate Local Search in Guntur &amp; Hyderabad
          </h2>
          <p className="text-white/80 mb-8">
            Get expert Local SEO help and start ranking on Google Maps today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact-us"
              className="inline-block px-8 py-4 rounded-xl font-bold transition-opacity hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.95)", color: "#2962FF" }}
              data-ocid="blog.local_seo_cta_button"
            >
              Get Free Local SEO Audit
            </Link>
            <a
              href="https://wa.me/919398241974"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-opacity hover:opacity-90"
              style={{
                background: "rgba(255,255,255,0.20)",
                color: "white",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.30)",
              }}
              data-ocid="blog.local_seo_whatsapp_button"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
