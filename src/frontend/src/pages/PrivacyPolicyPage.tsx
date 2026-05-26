import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = "Privacy Policy | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Privacy Policy for Sri Vasundhara Solutions — how we collect, use, and protect your personal information.",
      );
  }, []);

  const sections = [
    {
      title: "1. Information We Collect",
      content:
        "We may collect information you provide directly: name, email address, phone number, business type, and service inquiries submitted through contact forms. We also automatically collect: IP address, browser type, pages visited, and time spent on pages via Google Analytics (GA4) with tracking ID G-97CDFPRMHZ.",
    },
    {
      title: "2. How We Use Your Information",
      content:
        "We use collected information to: respond to inquiries and provide services, send marketing communications with your consent, analyze website usage to improve our services, and comply with legal obligations. We will never use your information for purposes unrelated to the above without your explicit consent.",
    },
    {
      title: "3. Cookies & Tracking",
      content:
        "Our website uses cookies including Google Analytics cookies (G-97CDFPRMHZ) to understand user behavior. You can opt out via your browser settings or Google\u2019s opt-out tools available at https://tools.google.com/dlpage/gaoptout.",
    },
    {
      title: "4. Data Sharing",
      content:
        "We do not sell your personal data. We may share data with trusted service providers (Google Analytics, email services) under strict confidentiality agreements. We will disclose information if required by law or to protect the rights and safety of our business and users.",
    },
    {
      title: "5. Data Security",
      content:
        "We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, use, or disclosure. While we strive to protect your data, no method of internet transmission or electronic storage is 100% secure.",
    },
    {
      title: "6. Your Rights",
      content:
        "You have the right to access, correct, or delete your personal data held by us. To exercise these rights, please contact us at srivasundharasolutions@gmail.com. We will respond to all requests within 30 days.",
    },
    {
      title: "7. Contact Us",
      content:
        "Sri Vasundhara Solutions | Gorantla, Guntur, Andhra Pradesh, India \u2013 522034 | Phone: +91 9398241974 | Email: srivasundharasolutions@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen">
      <section
        style={{
          background: "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
        }}
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
            light
          />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Privacy Policy
          </h1>
          <p className="text-white/70">Last Updated: March 2026</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="text-muted-foreground leading-relaxed">
            Sri Vasundhara Solutions (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;) operates the website
            https://srivasundhrasolutions.in. This Privacy Policy explains how
            we collect, use, disclose, and safeguard your information when you
            visit our site. Please read this policy carefully. If you disagree
            with its terms, please discontinue use of the site.
          </p>

          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl p-6 border border-white/60 backdrop-blur-sm"
              style={{ background: "rgba(255,255,255,0.85)" }}
            >
              <h2
                className="text-xl font-bold mb-3 font-display bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {section.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
