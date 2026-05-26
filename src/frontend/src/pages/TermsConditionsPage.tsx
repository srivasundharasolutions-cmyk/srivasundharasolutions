import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";

export default function TermsConditionsPage() {
  useEffect(() => {
    document.title = "Terms & Conditions | Sri Vasundhara Solutions";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Terms and Conditions governing the use of Sri Vasundhara Solutions services. Read our payment terms, IP rights, and disclaimers.",
      );
  }, []);

  const sections = [
    {
      title: "1. Services",
      content:
        "Sri Vasundhara Solutions provides digital marketing services including SEO, Google Ads management, social media marketing, website design, and lead generation. Service scope, deliverables, and timelines are defined in individual service agreements between Sri Vasundhara Solutions and the client.",
    },
    {
      title: "2. Payment Terms",
      content:
        "Payments are due as per the agreed schedule outlined in your service agreement. Monthly retainer services require advance payment before work commences. Ad spend budgets for Google Ads and Meta campaigns are separate from management fees and are billed directly by the respective platforms.",
    },
    {
      title: "3. Intellectual Property",
      content:
        "Upon receipt of full payment, clients own the deliverables including website code, content, and designs created specifically for them. Sri Vasundhara Solutions retains rights to our proprietary processes, tools, and methodologies used in delivering services.",
    },
    {
      title: "4. Results Disclaimer",
      content:
        "Digital marketing results depend on multiple factors including market conditions, competition levels, budget allocated, and platform algorithm changes. We cannot guarantee specific search engine rankings, traffic volumes, or lead quantities. We commit to best-practice execution, transparent reporting, and continuous optimization.",
    },
    {
      title: "5. Confidentiality",
      content:
        "Both parties agree to maintain the confidentiality of proprietary business information, trade secrets, and sensitive data shared during the engagement. This obligation survives the termination of the service agreement.",
    },
    {
      title: "6. Termination",
      content:
        "Either party may terminate the service agreement with 30 days written notice. All work completed and expenses incurred up to the termination date are billable and payable by the client.",
    },
    {
      title: "7. Governing Law",
      content:
        "These terms are governed by the laws of India. Any disputes arising from these terms or our services shall be resolved in the courts of Guntur, Andhra Pradesh.",
    },
    {
      title: "8. Contact",
      content:
        "For questions about these Terms and Conditions, contact us at: srivasundharasolutions@gmail.com | +91 9398241974 | Sri Vasundhara Solutions, Gorantla, Guntur, Andhra Pradesh.",
    },
  ];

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
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Terms & Conditions" },
            ]}
            light
          />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/80">Last Updated: March 2026</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-muted-foreground leading-relaxed mb-8">
            These Terms and Conditions govern your use of Sri Vasundhara
            Solutions services. By engaging our services, you agree to be bound
            by these terms. Please read them carefully before proceeding.
          </p>

          <div className="space-y-6">
            {sections.map((section, i) => (
              <div
                key={section.title}
                className="rounded-2xl p-6 border border-white/60 backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.85)" }}
              >
                <h2
                  className="text-xl font-bold mb-3 font-display bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      i % 3 === 0
                        ? "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)"
                        : i % 3 === 1
                          ? "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)"
                          : "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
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
        </div>
      </section>
    </div>
  );
}
