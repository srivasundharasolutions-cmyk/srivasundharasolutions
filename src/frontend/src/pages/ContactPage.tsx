import { Badge } from "@/components/ui/badge";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect } from "react";
import BreadcrumbNav from "../components/BreadcrumbNav";
import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  useEffect(() => {
    document.title =
      "Contact Sri Vasundhara Solutions | Free Digital Marketing Audit";
    const meta = document.querySelector("meta[name='description']");
    if (meta)
      meta.setAttribute(
        "content",
        "Contact Sri Vasundhara Solutions for a free digital marketing audit. Offices in Gorantla, Guntur and Hyderabad. Call +91 9398241974.",
      );
  }, []);

  const contactItems = [
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      value: "+91 9398241974",
      href: "tel:+919398241974",
      gradient: "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
      ocid: "contact.phone_link",
    },
    {
      icon: Mail,
      label: "Email",
      value: "srivasundharasolutions@gmail.com",
      href: "mailto:srivasundharasolutions@gmail.com",
      gradient: "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 100%)",
      ocid: "contact.email_link",
    },
  ];

  return (
    <div className="min-h-screen">
      <section
        style={{
          background:
            "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 50%, #2962FF 100%)",
        }}
        className="py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BreadcrumbNav
            crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
            light
          />
          <Badge
            className="mb-4 border-white/30 text-white"
            style={{ background: "rgba(255,255,255,0.2)" }}
          >
            Free Consultation Available
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-display">
            Contact Sri Vasundhara Solutions
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Book your free digital marketing consultation today. Available for
            businesses in Guntur, Hyderabad, and across India.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6 font-display">
                Get In Touch
              </h2>
              <div className="space-y-4 mb-8">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.ocid}
                      href={item.href}
                      className="flex items-center gap-4 p-4 rounded-xl border border-white/60 hover:shadow-md transition-all duration-200 group backdrop-blur-sm"
                      style={{ background: "rgba(255,255,255,0.85)" }}
                      data-ocid={item.ocid}
                    >
                      <div
                        className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: item.gradient }}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="font-semibold text-foreground text-sm group-hover:opacity-70 transition-opacity">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}

                <div
                  className="flex items-start gap-4 p-4 rounded-xl border border-white/60 backdrop-blur-sm"
                  style={{ background: "rgba(255,255,255,0.85)" }}
                >
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background:
                        "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)",
                    }}
                  >
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">
                      Office Locations
                    </p>
                    <p className="font-semibold text-foreground text-sm">
                      Sri Vasundhara Solutions, Gorantla, Guntur, Andhra Pradesh
                      – 522034
                    </p>
                    <p className="font-semibold text-foreground text-sm mt-1">
                      KPHB Colony, Hyderabad, Telangana – 500072
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/60 backdrop-blur-sm"
                  style={{ background: "rgba(255,255,255,0.85)" }}
                >
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #FF7A00 0%, #FFC400 100%)",
                    }}
                  >
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Working Hours
                    </p>
                    <p className="font-semibold text-foreground text-sm">
                      Mon–Sat: 9AM–6PM IST
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/919398241974?text=Hi%20Sri%20Vasundhara%20Solutions%2C%20I%20need%20digital%20marketing%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 text-white font-bold py-4 px-6 rounded-xl transition-all hover:opacity-90 mb-6 w-full shadow-md"
                style={{
                  background:
                    "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 100%)",
                }}
                data-ocid="contact.whatsapp_cta"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>

              {/* Google Maps Embeds */}
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Gorantla, Guntur Office
                  </p>
                  <div className="rounded-xl overflow-hidden border border-white/60 shadow-sm">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.0!2d80.3800!3d16.2800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4a75!2sGorantla%2C+Guntur%2C+Andhra+Pradesh!5e0!3m2!1sen!2sin!4v1234567892"
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Sri Vasundhara Solutions – Gorantla, Guntur"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    KPHB Colony, Hyderabad Office
                  </p>
                  <div className="rounded-xl overflow-hidden border border-white/60 shadow-sm">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.4!2d78.3915!3d17.4905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91e9!2sKPHB+Colony%2C+Hyderabad!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Sri Vasundhara Solutions – KPHB Colony, Hyderabad"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div
              className="rounded-2xl p-6 border border-white/60 backdrop-blur-sm shadow-sm"
              style={{ background: "rgba(255,255,255,0.85)" }}
            >
              <div
                className="h-1.5 w-full rounded-full mb-6"
                style={{
                  background:
                    "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 50%, #2962FF 100%)",
                }}
              />
              <h2 className="text-xl font-bold text-foreground mb-6 font-display">
                Book Your Free Consultation
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
