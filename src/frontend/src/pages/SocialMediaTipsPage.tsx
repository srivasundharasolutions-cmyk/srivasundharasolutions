import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import FAQItem from "../components/FAQItem";

const DEPTH = "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)";
const WARM = "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)";

export default function SocialMediaTipsPage() {
  useEffect(() => {
    document.title =
      "Social Media Marketing Tips for Small Businesses | SVS Blog";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Practical social media marketing tips for small businesses in Hyderabad and Guntur. Grow your brand and generate leads on Facebook, Instagram, and LinkedIn.",
      );
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a1a" }}>
      {/* Hero Banner — depth gradient */}
      <section
        className="relative py-16 overflow-hidden"
        style={{ background: DEPTH }}
        data-ocid="blog.social_media_hero_section"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 100%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: "Social Media Tips" },
            ]}
          />
          <span
            className="inline-block mb-4 text-xs font-bold px-4 py-1.5 rounded-full text-white"
            style={{
              background: "rgba(255,255,255,0.25)",
              backdropFilter: "blur(8px)",
            }}
          >
            Social Media
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Social Media Marketing Tips for Small Businesses in Hyderabad
          </h1>
          <div className="flex items-center gap-3 text-sm text-white/80">
            <span>Mar 10, 2026</span>
            <span>\u00b7</span>
            <span>6 min read</span>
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
              Social media has transformed how businesses in Hyderabad and
              Guntur connect with customers. With over 600 million internet
              users in India and rapidly growing social media usage in Andhra
              Pradesh and Telangana,{" "}
              <strong className="text-white">
                social media marketing for local businesses in Hyderabad
              </strong>{" "}
              is no longer optional \u2013 it's essential.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              Why Social Media Matters for Hyderabad Businesses
            </h2>
            <p className="text-white/70 leading-relaxed mb-4">
              Indian consumers increasingly research businesses on social media
              before making purchasing decisions. Whether you're a restaurant in
              KPHB, a clinic in Guntur, or a startup in Hyderabad, your social
              media presence directly impacts customer trust and acquisition.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                { stat: "467M+", desc: "Indian social media users in 2026" },
                {
                  stat: "3.2 hrs",
                  desc: "Average daily social media time in India",
                },
                {
                  stat: "78%",
                  desc: "Users research brands on Instagram before buying",
                },
                {
                  stat: "4x",
                  desc: "Higher engagement with bilingual content",
                },
              ].map(({ stat, desc }) => (
                <div
                  key={stat}
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <div
                    className="text-2xl font-bold bg-clip-text text-transparent font-display mb-1"
                    style={{ backgroundImage: DEPTH }}
                  >
                    {stat}
                  </div>
                  <p className="text-sm text-white/60">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              10 Social Media Marketing Tips for Small Businesses
            </h2>
            <div className="space-y-5 mb-8">
              {[
                {
                  tip: "1. Choose the Right Platforms",
                  desc: "Don't try to be everywhere. For B2C businesses in Guntur and Hyderabad, focus on Facebook and Instagram. For B2B businesses, LinkedIn is most effective. Start with 2-3 platforms and master them before expanding.",
                },
                {
                  tip: "2. Post Consistently",
                  desc: "Consistency is more important than volume. Posting 3-4 times per week consistently outperforms posting 20 times one week and nothing the next. Create a content calendar and stick to it.",
                },
                {
                  tip: "3. Create Bilingual Content",
                  desc: "Businesses in Andhra Pradesh and Telangana see 4x higher engagement when posting content in both Telugu and English. Connect with your local community by communicating in their preferred language.",
                },
                {
                  tip: "4. Use Local Hashtags",
                  desc: "Hashtags like #Guntur, #Hyderabad, #KPHB, #AndhraPradesh, #Telangana help local customers discover your business. Research popular local hashtags relevant to your industry.",
                },
                {
                  tip: "5. Share Customer Testimonials",
                  desc: "User-generated content and customer reviews are the most trusted content on social media. Request satisfied customers to share their experiences and feature them on your profiles.",
                },
                {
                  tip: "6. Use Instagram Reels & Short Videos",
                  desc: "Short-form video content gets 3x more engagement than static posts on Instagram and Facebook. Create product demos, behind-the-scenes content, and educational videos for maximum reach.",
                },
                {
                  tip: "7. Run Targeted Local Ads",
                  desc: "Facebook and Instagram ads allow you to target specific cities like Guntur and Hyderabad, even specific areas like KPHB. With \u20b9500-\u20b91000/day, you can reach thousands of local potential customers.",
                },
                {
                  tip: "8. Engage With Your Audience",
                  desc: "Reply to every comment and message within 24 hours. Engaging with your audience builds relationships, increases algorithm visibility, and shows potential customers that you're responsive and professional.",
                },
                {
                  tip: "9. Track Your Analytics",
                  desc: "Use Facebook Insights and Instagram Analytics to understand what content performs best. Post more of what works and less of what doesn't. Data-driven decisions lead to better ROI.",
                },
                {
                  tip: "10. Collaborate With Local Influencers",
                  desc: "Partner with micro-influencers (1,000-50,000 followers) in Hyderabad and Guntur for authentic product promotions. Local influencers often have highly engaged regional audiences.",
                },
              ].map(({ tip, desc }) => (
                <div
                  key={tip}
                  className="pl-4"
                  style={{ borderLeft: "3px solid", borderImage: `${DEPTH} 1` }}
                >
                  <h3 className="font-bold text-white">{tip}</h3>
                  <p className="text-sm text-white/60 mt-1">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              Platform Guide for Hyderabad Businesses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                {
                  platform: "Facebook",
                  best: "Restaurants, retail, services",
                  reach: "300M+ India users",
                  tip: "Facebook Groups and local community pages are powerful for Guntur and Hyderabad businesses.",
                },
                {
                  platform: "Instagram",
                  best: "Fashion, food, lifestyle, salons",
                  reach: "500M+ India users",
                  tip: "Reels and Stories drive maximum organic reach. Use location tags for Hyderabad and Guntur.",
                },
                {
                  platform: "LinkedIn",
                  best: "B2B, professional services, IT",
                  reach: "100M+ India users",
                  tip: "Best platform for IT companies and professional services in Hyderabad's tech corridor.",
                },
                {
                  platform: "YouTube",
                  best: "Education, tutorials, brand building",
                  reach: "467M+ India users",
                  tip: "Telugu-language YouTube content gets massive organic reach in Andhra Pradesh and Telangana.",
                },
              ].map(({ platform, best, reach, tip }) => (
                <div
                  key={platform}
                  className="rounded-xl p-5"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <h3
                    className="font-bold mb-2 bg-clip-text text-transparent"
                    style={{ backgroundImage: DEPTH }}
                  >
                    {platform}
                  </h3>
                  <p className="text-xs text-white/50 mb-1">Best for: {best}</p>
                  <p className="text-xs text-white/50 mb-2">Reach: {reach}</p>
                  <p className="text-xs text-white/70">{tip}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 font-display">
              Frequently Asked Questions
            </h2>
            <FAQItem
              q="How often should a small business post on social media?"
              a="For small businesses in Hyderabad and Guntur, posting 3-5 times per week on your main platform is ideal. Consistency matters more than frequency. Quality content 3 times a week outperforms poor content posted daily."
            />
            <FAQItem
              q="What is the best social media platform for businesses in Guntur?"
              a="For most local businesses in Guntur \u2013 restaurants, clinics, retail shops \u2013 Facebook and Instagram offer the best reach and targeting. Facebook is particularly strong for the 35+ demographic, while Instagram dominates the 18-34 age group."
            />
            <FAQItem
              q="How much does social media marketing cost in Hyderabad?"
              a="Professional social media management in Hyderabad starts from \u20b93,000-\u20b98,000/month depending on the number of platforms, posts, and ad management. Our Growth Plan at \u20b917,999/month includes complete social media management across 3 platforms."
            />

            <div className="mt-8 rounded-2xl p-6" style={{ background: DEPTH }}>
              <h3 className="font-bold text-white mb-4 font-display">
                Explore Our Social Media Services
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    to: "/social-media-marketing",
                    label: "Social Media Marketing Services",
                  },
                  { to: "/seo-services", label: "SEO Services" },
                  { to: "/contact-us", label: "Get Free Strategy Call" },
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
        style={{ background: DEPTH }}
        data-ocid="blog.social_media_cta_section"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: WARM }}
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4 font-display">
            Grow Your Social Media Presence Today
          </h2>
          <p className="text-white/80 mb-8">
            Expert social media management for businesses in Hyderabad and
            Guntur.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact-us"
              className="inline-block px-8 py-4 rounded-xl font-bold transition-opacity hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.95)", color: "#8A2BE2" }}
              data-ocid="blog.social_media_cta_button"
            >
              Get Free Strategy Call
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
              data-ocid="blog.social_media_whatsapp_button"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
