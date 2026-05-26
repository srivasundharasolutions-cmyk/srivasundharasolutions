import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";

const blogPosts = [
  {
    slug: "/what-is-seo",
    cat: "SEO",
    gradient: "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
    title: "What is SEO and How Does It Work in 2026?",
    excerpt:
      "Learn everything about Search Engine Optimization and how to rank your business on Google in 2026. Essential guide for businesses in Guntur and Hyderabad.",
    date: "Mar 15, 2026",
    readTime: "8 min read",
  },
  {
    slug: "/google-ads-guide",
    cat: "Google Ads",
    gradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
    title: "Google Ads vs SEO – Which is Better for Your Business?",
    excerpt:
      "Compare paid vs organic marketing strategies to decide which works best for your business goals and budget in Hyderabad.",
    date: "Mar 12, 2026",
    readTime: "7 min read",
  },
  {
    slug: "/social-media-tips",
    cat: "Social Media",
    gradient: "linear-gradient(135deg, #FF7A00 0%, #FFC400 100%)",
    title: "Social Media Marketing Tips for Small Businesses in Hyderabad",
    excerpt:
      "Practical social media strategies to grow your local business, increase engagement, and generate leads in Hyderabad and Guntur.",
    date: "Mar 10, 2026",
    readTime: "6 min read",
  },
  {
    slug: "/local-seo-guide",
    cat: "Local SEO",
    gradient: "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
    title: "Local SEO Guide for Guntur Businesses",
    excerpt:
      "Complete guide to improving local search results in Guntur and Hyderabad. Step-by-step Local SEO strategies for small businesses.",
    date: "Mar 8, 2026",
    readTime: "9 min read",
  },
  {
    slug: "/digital-marketing-strategies",
    cat: "Strategy",
    gradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
    title: "Best Digital Marketing Strategies for Startups in 2026",
    excerpt:
      "Discover the most effective digital marketing strategies for startups and small businesses to grow online in 2026.",
    date: "Mar 5, 2026",
    readTime: "10 min read",
  },
];

export default function BlogPage() {
  useEffect(() => {
    document.title = "Digital Marketing Blog | SEO Tips & Strategies | SVS";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Expert digital marketing blog with SEO tips, Google Ads guides, and social media strategies for businesses in Guntur and Hyderabad.",
      );
  }, []);

  return (
    <div className="min-h-screen">
      <section
        style={{
          background:
            "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)",
        }}
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
            light
          />
          <Badge
            className="mb-4 border-white/30 text-white"
            style={{ background: "rgba(255,255,255,0.2)" }}
          >
            Digital Marketing Blog
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Digital Marketing Blog – SEO Tips, Google Ads &amp; Strategies
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Expert digital marketing insights, SEO strategies, and Google Ads
            guides for businesses in Guntur, Hyderabad, and across India.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <Link
                key={post.slug}
                to={post.slug}
                className="group rounded-2xl border border-white/60 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 block backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.85)" }}
                data-ocid={`blog.item.${i + 1}`}
              >
                {/* Gradient top bar */}
                <div
                  className="h-1.5 w-full"
                  style={{ background: post.gradient }}
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                      style={{ background: post.gradient }}
                    >
                      {post.cat}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {post.date}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      · {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-bold text-foreground mb-3 font-display text-lg leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span
                    className="text-sm font-semibold flex items-center gap-1 bg-clip-text text-transparent group-hover:gap-2 transition-all"
                    style={{
                      backgroundImage: post.gradient,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Read Article{" "}
                    <ArrowRight
                      className="h-3 w-3"
                      style={{ color: "#2962FF" }}
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Internal Links */}
          <div
            className="mt-16 rounded-2xl p-8 border border-white/60 backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, #f0f4ff 0%, #f5f0ff 100%)",
            }}
          >
            <h2 className="text-xl font-bold text-foreground mb-4 font-display">
              Our Digital Marketing Services
            </h2>
            <p className="text-muted-foreground mb-6">
              Ready to grow your business? Explore our services:
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                {
                  label: "SEO Services in Guntur",
                  to: "/seo-services",
                  gradient: "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
                },
                {
                  label: "Google Ads Services",
                  to: "/google-ads-services",
                  gradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
                },
                {
                  label: "Social Media Marketing",
                  to: "/social-media-marketing",
                  gradient: "linear-gradient(135deg, #FF7A00 0%, #FFC400 100%)",
                },
                {
                  label: "Website Design",
                  to: "/website-design",
                  gradient: "linear-gradient(135deg, #00C2FF 0%, #2962FF 100%)",
                },
                {
                  label: "Local SEO Services",
                  to: "/local-seo-services",
                  gradient: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
                },
                {
                  label: "Contact Us",
                  to: "/contact-us",
                  gradient: "linear-gradient(135deg, #FF2D8D 0%, #8A2BE2 100%)",
                },
              ].map(({ label, to, gradient }, i) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity shadow-sm"
                  style={{ background: gradient }}
                  data-ocid={`blog.service_link.${i + 1}`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
