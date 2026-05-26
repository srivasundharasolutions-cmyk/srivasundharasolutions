import { Link } from "@tanstack/react-router";
import {
  BarChart,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronRight,
  GitBranch,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

/* ── MEGA MENU DATA ────────────────────────────────────────────────── */
const megaMenuColumns = [
  {
    heading: "Digital Marketing",
    items: [
      { label: "SEO", to: "/seo-services" },
      { label: "SEM", to: "/google-ads-services" },
      { label: "Social Media Marketing", to: "/social-media-marketing" },
      { label: "SMO", to: "/services/social-media-management" },
      { label: "PPC Advertising", to: "/google-ads-services" },
      { label: "Content Marketing", to: "/services/content-marketing" },
      { label: "Email Marketing", to: "/services/email-marketing" },
      { label: "WhatsApp Marketing", to: "/services/whatsapp-marketing" },
      { label: "Influencer Marketing", to: "/services/influencer-marketing" },
      { label: "Affiliate Marketing", to: "/services/affiliate-marketing" },
      {
        label: "Online Reputation (ORM)",
        to: "/services/online-reputation-management",
      },
    ],
  },
  {
    heading: "Advertising",
    items: [
      { label: "Google Ads Management", to: "/google-ads-services" },
      { label: "Facebook Ads", to: "/facebook-marketing" },
      { label: "Instagram Ads", to: "/instagram-marketing" },
      { label: "YouTube Ads", to: "/youtube-ads" },
      { label: "LinkedIn Ads", to: "/services/linkedin-ads" },
      { label: "Display Advertising", to: "/display-ads" },
      { label: "Retargeting Ads", to: "/services/retargeting-ads" },
      { label: "Mobile Advertising", to: "/services/mobile-advertising" },
    ],
  },
  {
    heading: "SEO Services",
    items: [
      { label: "Local SEO", to: "/local-seo-services" },
      { label: "Technical SEO", to: "/technical-seo" },
      { label: "On-Page SEO", to: "/on-page-seo" },
      { label: "Off-Page SEO", to: "/off-page-seo" },
      { label: "E-commerce SEO", to: "/services/ecommerce-seo" },
      { label: "SEO Audit", to: "/services/seo-audit" },
      { label: "Keyword Research", to: "/services/keyword-research" },
      { label: "Link Building", to: "/services/link-building" },
      { label: "Guest Posting", to: "/services/guest-posting" },
      { label: "GMB Optimization", to: "/services/gmb-optimization" },
    ],
  },
  {
    heading: "Social Media",
    items: [
      { label: "Facebook Marketing", to: "/facebook-marketing" },
      { label: "Instagram Marketing", to: "/instagram-marketing" },
      { label: "LinkedIn Marketing", to: "/services/linkedin-marketing" },
      { label: "Twitter/X Marketing", to: "/services/twitter-marketing" },
      { label: "YouTube Marketing", to: "/youtube-ads" },
      { label: "Pinterest Marketing", to: "/services/pinterest-marketing" },
      {
        label: "Social Media Management",
        to: "/services/social-media-management",
      },
      { label: "Social Media Branding", to: "/services/social-media-branding" },
      { label: "Reels & Shorts Marketing", to: "/services/reels-marketing" },
    ],
  },
  {
    heading: "Web Services",
    items: [
      { label: "Website Design", to: "/website-design" },
      { label: "WordPress Development", to: "/services/wordpress-development" },
      { label: "Landing Page Design", to: "/services/landing-page-design" },
      { label: "E-commerce Development", to: "/ecommerce-website-design" },
      { label: "Website Maintenance", to: "/services/website-maintenance" },
      { label: "UI/UX Design", to: "/services/ui-ux-design" },
      { label: "Website Redesign", to: "/services/website-redesign" },
      { label: "Speed Optimization", to: "/services/speed-optimization" },
    ],
  },
  {
    heading: "Creative Services",
    items: [
      { label: "Logo Design", to: "/services/logo-design" },
      { label: "Graphic Design", to: "/services/graphic-design" },
      { label: "Video Editing", to: "/services/video-editing" },
      { label: "Motion Graphics", to: "/services/motion-graphics" },
      { label: "Brand Identity Design", to: "/services/brand-identity-design" },
      { label: "Banner Design", to: "/services/banner-design" },
      { label: "Brochure Design", to: "/services/brochure-design" },
      {
        label: "Social Media Creatives",
        to: "/services/social-media-creatives",
      },
    ],
  },
];

const aboutDropdown = [
  { label: "About Company", to: "/about-us", icon: Building2 },
  { label: "Portfolio", to: "/services", icon: Briefcase },
  { label: "Case Studies", to: "/services", icon: BarChart },
  { label: "Our Process", to: "/about-us", icon: GitBranch },
  { label: "Testimonials", to: "/about-us", icon: Star },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const aboutTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openAbout = () => {
    if (aboutTimer.current) clearTimeout(aboutTimer.current);
    setAboutOpen(true);
  };
  const closeAbout = () => {
    aboutTimer.current = setTimeout(() => setAboutOpen(false), 120);
  };
  const openServices = () => {
    if (servicesTimer.current) clearTimeout(servicesTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    servicesTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  const toggleMobileSection = (section: string) =>
    setMobileExpanded((prev) => (prev === section ? null : section));

  return (
    <div className="min-h-screen bg-background font-body">
      {/* ── HEADER ──────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm"
        data-ocid="header.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center shrink-0"
              data-ocid="header.home_link"
            >
              <img
                src="/assets/uploads/svs_logo_new.png"
                alt="Sri Vasundhara Solutions Logo"
                className="h-12 w-auto"
                loading="eager"
              />
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              <Link
                to="/"
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                data-ocid="nav.home_link"
              >
                Home
              </Link>

              {/* About Dropdown */}
              <div
                className="relative"
                onMouseEnter={openAbout}
                onMouseLeave={closeAbout}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                  data-ocid="nav.about_dropdown"
                  aria-expanded={aboutOpen}
                >
                  About Us <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {aboutOpen && (
                  <div
                    className="absolute top-full left-0 mt-1 w-52 card-glass rounded-xl shadow-glass border border-white/60 py-2 z-50"
                    data-ocid="nav.about_menu"
                    onMouseEnter={openAbout}
                    onMouseLeave={closeAbout}
                  >
                    {aboutDropdown.map(({ label, to, icon: Icon }) => (
                      <Link
                        key={to + label}
                        to={to}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-blue-50 hover:text-primary transition-colors"
                        onClick={() => setAboutOpen(false)}
                        data-ocid="nav.about_item"
                      >
                        <Icon
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--brand-blue)" }}
                        />
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services Mega Menu */}
              <div
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                  data-ocid="nav.services_dropdown"
                  aria-expanded={servicesOpen}
                >
                  Services <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {servicesOpen && (
                  <div
                    className="fixed left-0 right-0 top-16 z-50"
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                    data-ocid="nav.services_mega_menu"
                  >
                    <div
                      className="max-w-7xl mx-auto card-glass rounded-b-2xl shadow-glass border-t-2 border-x border-b border-white/60"
                      style={{ borderTopColor: "var(--brand-pink)" }}
                    >
                      {/* gradient top bar */}
                      <div className="h-0.5 gradient-warm-bg" />
                      <div className="p-6 grid grid-cols-6 gap-4">
                        {megaMenuColumns.map((col) => (
                          <div key={col.heading}>
                            <p
                              className="text-xs font-bold uppercase tracking-wider mb-3"
                              style={{ color: "var(--brand-blue)" }}
                            >
                              {col.heading}
                            </p>
                            <ul className="space-y-1.5">
                              {col.items.map((item) => (
                                <li key={item.to + item.label}>
                                  <Link
                                    to={item.to}
                                    className="flex items-center gap-1.5 text-xs text-foreground hover:text-primary transition-colors group"
                                    onClick={() => setServicesOpen(false)}
                                    data-ocid="nav.mega_service_link"
                                  >
                                    <ChevronRight className="h-2.5 w-2.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 px-6 py-3 flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          Need help choosing the right service?
                        </p>
                        <Link
                          to="/contact-us"
                          className="btn-gradient text-xs px-4 py-2 rounded-lg"
                          onClick={() => setServicesOpen(false)}
                          data-ocid="nav.services_cta"
                        >
                          Get Free Consultation
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/pricing"
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                data-ocid="nav.pricing_link"
              >
                Pricing
              </Link>
              <Link
                to="/blog"
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                data-ocid="nav.blog_link"
              >
                Blog
              </Link>
              <Link
                to="/careers"
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                data-ocid="nav.careers_link"
              >
                Careers
              </Link>
              <Link
                to="/contact-us"
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
                data-ocid="nav.contact_link"
              >
                Contact Us
              </Link>
            </nav>

            {/* Desktop Right CTA */}
            <div className="hidden lg:block">
              <Link to="/contact-us" data-ocid="header.consultation_button">
                <button
                  type="button"
                  className="btn-gradient text-sm px-5 py-2.5 rounded-lg"
                >
                  Get Free Consultation
                </button>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              data-ocid="header.mobile_menu_button"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="lg:hidden bg-white border-t border-gray-100 overflow-y-auto max-h-[80vh]"
            data-ocid="header.mobile_menu"
          >
            <div className="px-4 py-3 space-y-1">
              {[
                { label: "Home", to: "/" },
                { label: "Pricing", to: "/pricing" },
                { label: "Blog", to: "/blog" },
                { label: "Careers", to: "/careers" },
                { label: "Contact Us", to: "/contact-us" },
              ].map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className="block py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.mobile_link"
                >
                  {label}
                </Link>
              ))}

              {/* About collapsible */}
              <div>
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-gray-50"
                  onClick={() => toggleMobileSection("about")}
                  data-ocid="nav.mobile_about_toggle"
                >
                  About Us
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "about" && (
                  <div className="pl-4 pb-1">
                    {aboutDropdown.map(({ label, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        className="flex items-center gap-2 py-2 px-3 text-sm text-muted-foreground hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                        data-ocid="nav.mobile_about_item"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services collapsible */}
              <div>
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2.5 px-3 text-sm font-medium rounded-lg hover:bg-gray-50"
                  onClick={() => toggleMobileSection("services")}
                  data-ocid="nav.mobile_services_toggle"
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileExpanded === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded === "services" && (
                  <div className="pl-4 pb-1 space-y-2">
                    {megaMenuColumns.map((col) => (
                      <div key={col.heading}>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-3 py-1">
                          {col.heading}
                        </p>
                        {col.items.map((item) => (
                          <Link
                            key={item.to + item.label}
                            to={item.to}
                            className="block py-1.5 px-3 text-sm text-foreground hover:text-primary"
                            onClick={() => setMobileOpen(false)}
                            data-ocid="nav.mobile_service_item"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-2">
                <a
                  href="tel:+919398241974"
                  className="flex items-center gap-2 py-2.5 px-3 text-sm font-medium rounded-lg bg-blue-50 text-primary"
                  data-ocid="header.mobile_phone_link"
                >
                  <Phone className="h-4 w-4" /> +91 9398241974
                </a>
                <Link to="/contact-us" onClick={() => setMobileOpen(false)}>
                  <button
                    type="button"
                    className="btn-gradient w-full justify-center text-sm"
                    data-ocid="header.mobile_cta_button"
                  >
                    Get Free Consultation
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── MAIN CONTENT ────────────────────────────────── */}
      <main>{children}</main>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <footer className="bg-gray-950 text-white" data-ocid="footer.section">
        {/* Gradient top border */}
        <div className="h-[3px] gradient-warm-bg" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            {/* ── COLUMN 1: BRAND + SOCIAL ── */}
            <div className="lg:col-span-1">
              <img
                src="/assets/uploads/svs_logo_new.png"
                alt="Sri Vasundhara Solutions Logo"
                className="h-12 w-auto mb-4"
                loading="lazy"
              />
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                Premium digital marketing agency in Guntur and Hyderabad.
                Helping businesses grow online with data-driven SEO, Google Ads,
                and Social Media strategies.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  {
                    icon: SiFacebook,
                    href: "https://www.facebook.com/srivasundharasolutions",
                    label: "Facebook",
                    grad: "linear-gradient(135deg,#1877F2,#0d47a1)",
                  },
                  {
                    icon: SiInstagram,
                    href: "https://www.instagram.com/srivasundharasolutions",
                    label: "Instagram",
                    grad: "linear-gradient(135deg,#FF2D8D,#FF7A00)",
                  },
                  {
                    icon: Linkedin,
                    href: "https://www.linkedin.com/company/srivasundharasolutions",
                    label: "LinkedIn",
                    grad: "linear-gradient(135deg,#2962FF,#1565C0)",
                  },
                  {
                    icon: SiYoutube,
                    href: "https://www.youtube.com/@srivasundharasolutions",
                    label: "YouTube",
                    grad: "linear-gradient(135deg,#FF0000,#c62828)",
                  },
                  {
                    icon: SiX,
                    href: "https://twitter.com/srivasundhara",
                    label: "Twitter/X",
                    grad: "linear-gradient(135deg,#333,#555)",
                  },
                ].map(({ icon: Icon, href, label, grad }, i) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        grad;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "transparent";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(255,255,255,0.07)";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        "rgba(255,255,255,0.1)";
                    }}
                    data-ocid={`footer.social.${i + 1}`}
                  >
                    <Icon className="h-4 w-4 text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* ── COLUMN 2: QUICK LINKS ── */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Home", to: "/" },
                  { label: "About Us", to: "/about-us" },
                  { label: "Services", to: "/services" },
                  { label: "Portfolio", to: "/portfolio" },
                  { label: "Blog", to: "/blog" },
                  { label: "Contact Us", to: "/contact-us" },
                ].map(({ label, to }, i) => (
                  <li key={to + label}>
                    <Link
                      to={to}
                      className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group relative"
                      data-ocid={`footer.nav.${i + 1}`}
                    >
                      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      <span className="relative">
                        {label}
                        <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-gradient-to-r from-[#FF2D8D] via-[#FF7A00] to-[#FFC400] group-hover:w-full transition-all duration-300" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── COLUMN 3: OUR SERVICES ── */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Our Services
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "SEO", to: "/seo-services" },
                  { label: "Google Ads", to: "/google-ads-services" },
                  {
                    label: "Social Media Marketing",
                    to: "/social-media-marketing",
                  },
                  { label: "Website Design", to: "/website-design" },
                  { label: "Local SEO", to: "/local-seo-services" },
                  { label: "Lead Generation", to: "/lead-generation" },
                ].map(({ label, to }, i) => (
                  <li key={to + label}>
                    <Link
                      to={to}
                      className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group relative"
                      data-ocid={`footer.service.${i + 1}`}
                    >
                      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      <span className="relative">
                        {label}
                        <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-gradient-to-r from-[#FF2D8D] via-[#FF7A00] to-[#FFC400] group-hover:w-full transition-all duration-300" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── COLUMN 4: SUPPORT ── */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Support
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Privacy Policy", to: "/privacy-policy" },
                  { label: "Terms & Conditions", to: "/terms-and-conditions" },
                  { label: "Refund Policy", to: "/refund-policy" },
                  { label: "Sitemap", to: "/sitemap.xml" },
                ].map(({ label, to }, i) => (
                  <li key={label}>
                    {to.startsWith("/sitemap") ? (
                      <a
                        href={to}
                        className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group relative"
                        data-ocid={`footer.support.${i + 1}`}
                      >
                        <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        <span className="relative">
                          {label}
                          <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-gradient-to-r from-[#FF2D8D] via-[#FF7A00] to-[#FFC400] group-hover:w-full transition-all duration-300" />
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={to}
                        className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5 group relative"
                        data-ocid={`footer.support.${i + 1}`}
                      >
                        <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        <span className="relative">
                          {label}
                          <span className="absolute left-0 -bottom-0.5 w-0 h-[1.5px] bg-gradient-to-r from-[#FF2D8D] via-[#FF7A00] to-[#FFC400] group-hover:w-full transition-all duration-300" />
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── COLUMN 5: CONTACT DETAILS ── */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Contact Us
              </h4>
              <div className="space-y-3 text-xs text-gray-400">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: "var(--brand-cyan)" }}
                  />
                  <span className="leading-relaxed">
                    Guntur, Andhra Pradesh – 522001
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 mt-0.5"
                    style={{ color: "var(--brand-cyan)" }}
                  />
                  <span className="leading-relaxed">
                    KPHB, Hyderabad, Telangana – 500072
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--brand-cyan)" }}
                  />
                  <a
                    href="tel:+919398241974"
                    className="hover:text-white transition-colors duration-200"
                  >
                    +91 9398241974
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--brand-cyan)" }}
                  />
                  <a
                    href="mailto:srivasundharasolutions@gmail.com"
                    className="hover:text-white transition-colors duration-200 break-all"
                  >
                    srivasundharasolutions@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── BOTTOM COPYRIGHT BAR ── */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-xs">
              &copy; {new Date().getFullYear()} Sri Vasundhara Solutions. All
              Rights Reserved.
            </p>
            <div className="flex gap-4">
              <Link
                to="/privacy-policy"
                className="text-gray-500 hover:text-white text-xs transition-colors duration-200"
                data-ocid="footer.privacy_link"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-and-conditions"
                className="text-gray-500 hover:text-white text-xs transition-colors duration-200"
                data-ocid="footer.terms_link"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ── FLOATING BUTTONS ────────────────────────────── */}
      <a
        href="https://wa.me/919398241974?text=Hello%20I%20want%20digital%20marketing%20services"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-6 z-50 h-14 w-14 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-glow-blue"
        style={{ background: "linear-gradient(135deg,#25D366,#128C7E)" }}
        data-ocid="floating.whatsapp_button"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href="tel:+919398241974"
        aria-label="Call Sri Vasundhara Solutions"
        className="fixed bottom-24 right-4 sm:bottom-28 sm:right-6 z-50 h-14 w-14 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
        style={{ background: "var(--gradient-depth)" }}
        data-ocid="floating.call_button"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
