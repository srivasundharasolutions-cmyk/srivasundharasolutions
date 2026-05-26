import { Link } from "@tanstack/react-router";
import { Check, Shield, Star, Zap } from "lucide-react";
import { useState } from "react";

const WARM = "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)";
const COOL = "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 50%, #2962FF 100%)";
const DEPTH = "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)";

const plans = [
  {
    name: "Starter",
    price: "₹8,999",
    period: "/month",
    description: "Perfect for small businesses starting their digital journey.",
    gradient: COOL,
    icon: <Zap className="w-6 h-6 text-white" />,
    features: [
      "Basic SEO Optimization",
      "Google Ads Setup",
      "Social Media Management",
      "5 Target Keywords",
      "Monthly Performance Report",
      "Email Support",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹17,999",
    period: "/month",
    description:
      "Ideal for businesses ready to scale and dominate local markets.",
    gradient: WARM,
    icon: <Star className="w-6 h-6 text-white" />,
    features: [
      "Everything in Starter",
      "15 Target Keywords",
      "Bi-Weekly Performance Report",
      "Phone Support",
      "Conversion Rate Optimization",
      "Content Marketing",
      "Google Ads Management",
      "Competitor Analysis",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "₹29,999",
    period: "/month",
    description:
      "For established businesses seeking complete digital domination.",
    gradient: DEPTH,
    icon: <Shield className="w-6 h-6 text-white" />,
    features: [
      "Everything in Growth",
      "30 Target Keywords",
      "Weekly Performance Report",
      "Dedicated Account Manager",
      "Advanced Analytics Dashboard",
      "Priority 24/7 Support",
      "ORM & Brand Monitoring",
      "Full Website Maintenance",
    ],
    popular: false,
  },
];

const faqs = [
  {
    q: "Are there any setup fees?",
    a: "No. All our plans are all-inclusive with zero setup fees. You pay only the monthly subscription and any ad spend budget.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes. You can upgrade or downgrade your plan at any time. Changes take effect from the next billing cycle.",
  },
  {
    q: "Is there a contract or minimum commitment?",
    a: "We recommend a minimum 3-month commitment for SEO results, but there are no long-term contracts. Cancel anytime with 30 days notice.",
  },
  {
    q: "Do you offer custom pricing for enterprise clients?",
    a: "Absolutely. We offer fully custom packages for agencies, enterprises, and businesses with unique requirements. Contact us for a tailored quote.",
  },
];

function FAQAccordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden border border-white/20"
      style={{
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
      }}
    >
      <button
        type="button"
        className="w-full flex justify-between items-center p-5 text-left gap-4"
        onClick={() => setOpen(!open)}
        data-ocid="pricing.faq_toggle"
      >
        <span className="font-semibold text-white text-sm md:text-base">
          {q}
        </span>
        <span
          className="text-white/70 text-xl shrink-0 transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-white/70 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function PricingPage() {
  return (
    <main className="min-h-screen" style={{ background: "#0a0a1a" }}>
      {/* Hero */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden"
        data-ocid="pricing.hero_section"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(135deg, #FF2D8D 0%, #2962FF 50%, #8A2BE2 100%)",
          }}
        />
        <div
          className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10 blur-3xl"
          style={{ background: WARM }}
        />
        <div
          className="absolute bottom-10 right-10 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: COOL }}
        />
        <div className="relative max-w-4xl mx-auto">
          <div
            className="inline-block text-xs font-bold px-4 py-2 rounded-full text-white mb-6"
            style={{ background: WARM }}
          >
            TRANSPARENT PRICING
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Choose the Right Plan
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: WARM }}
            >
              for Your Business
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
            Affordable digital marketing packages for businesses in Guntur,
            Hyderabad, and across India. No hidden charges. No lock-in
            contracts.
          </p>
          <Link
            to="/contact-us"
            className="inline-block px-8 py-4 rounded-xl text-white font-bold text-lg transition-opacity hover:opacity-90"
            style={{ background: WARM }}
            data-ocid="pricing.hero_cta_button"
          >
            Get Free Consultation
          </Link>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4" data-ocid="pricing.plans_section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              All plans include transparent reporting and dedicated support
            </h2>
            <p className="text-white/60">
              Scale at your own pace. Upgrade or cancel anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className="relative rounded-3xl flex flex-col"
                style={{
                  background: plan.popular
                    ? "rgba(255,255,255,0.10)"
                    : "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(24px)",
                  border: plan.popular
                    ? "2px solid transparent"
                    : "1px solid rgba(255,255,255,0.10)",
                  backgroundClip: plan.popular ? "padding-box" : undefined,
                  boxShadow: plan.popular
                    ? "0 0 0 2px transparent, inset 0 0 0 2px transparent"
                    : "none",
                }}
                data-ocid={`pricing.plan_card.${i + 1}`}
              >
                {plan.popular && (
                  <div
                    className="absolute inset-0 rounded-3xl -z-10"
                    style={{ background: WARM, padding: "2px" }}
                  >
                    <div
                      className="w-full h-full rounded-3xl"
                      style={{ background: "#0f0f23" }}
                    />
                  </div>
                )}
                {plan.popular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-white text-xs font-bold"
                    style={{ background: WARM }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: plan.gradient }}
                  >
                    {plan.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-end gap-1 mb-3">
                    <span
                      className="text-4xl font-bold bg-clip-text text-transparent"
                      style={{ backgroundImage: plan.gradient }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-white/50 mb-1">{plan.period}</span>
                  </div>
                  <p className="text-white/60 text-sm mb-6">
                    {plan.description}
                  </p>
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-sm text-white/80"
                      >
                        <span
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: plan.gradient }}
                        >
                          <Check
                            className="w-2.5 h-2.5 text-white"
                            strokeWidth={3}
                          />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact-us"
                    className="block text-center py-3.5 rounded-xl text-white font-bold transition-opacity hover:opacity-90"
                    style={{ background: plan.gradient }}
                    data-ocid={`pricing.plan_cta.${i + 1}`}
                  >
                    {plan.popular ? "Get Started Now" : "Get Started"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-white/50 text-sm mt-8">
            Need a custom plan?{" "}
            <Link
              to="/contact-us"
              className="text-white/80 underline underline-offset-2 hover:text-white"
            >
              Contact us for enterprise pricing
            </Link>{" "}
            — fully customized packages available for agencies and large
            businesses.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4" data-ocid="pricing.benefits_section">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Why Our Clients Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "No Hidden Fees",
                desc: "All costs are disclosed upfront. What you see is what you pay.",
                g: WARM,
              },
              {
                title: "ROI-Focused",
                desc: "Every rupee spent is tracked and optimized for maximum return.",
                g: COOL,
              },
              {
                title: "Dedicated Manager",
                desc: "A single point of contact for all your marketing needs.",
                g: DEPTH,
              },
              {
                title: "Flexible Plans",
                desc: "Upgrade, downgrade, or cancel anytime with no penalties.",
                g: WARM,
              },
              {
                title: "Transparent Reports",
                desc: "Weekly and monthly reports with real data, not vanity metrics.",
                g: COOL,
              },
              {
                title: "Fast Turnaround",
                desc: "Campaigns go live within 72 hours of onboarding.",
                g: DEPTH,
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
                data-ocid={`pricing.benefit_card.${i + 1}`}
              >
                <div
                  className="text-sm font-bold mb-3 bg-clip-text text-transparent"
                  style={{ backgroundImage: item.g }}
                >
                  {item.title}
                </div>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4" data-ocid="pricing.faq_section">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <FAQAccordion key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-4 mx-4 mb-16 rounded-3xl relative overflow-hidden"
        style={{ background: DEPTH }}
        data-ocid="pricing.cta_section"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: WARM }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Not Sure Which Plan Is Right for You?
          </h2>
          <p className="text-white/80 mb-8">
            Talk to our experts and get a custom plan tailored for your business
            goals and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919398241974"
              className="inline-block px-6 py-3.5 rounded-xl text-white font-bold border-2 border-white/40 hover:border-white/80 transition-colors"
              data-ocid="pricing.call_button"
            >
              Call +91 9398241974
            </a>
            <Link
              to="/contact-us"
              className="inline-block px-6 py-3.5 rounded-xl font-bold transition-opacity hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.95)", color: "#2962FF" }}
              data-ocid="pricing.custom_quote_button"
            >
              Request a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
