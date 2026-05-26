import {
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  MapPin,
  Users,
} from "lucide-react";

const WARM = "linear-gradient(135deg, #FF2D8D 0%, #FF7A00 50%, #FFC400 100%)";
const COOL = "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 50%, #2962FF 100%)";
const DEPTH = "linear-gradient(135deg, #2962FF 0%, #8A2BE2 100%)";

const openings = [
  {
    title: "SEO Specialist",
    type: "Full-Time",
    location: "Guntur / Remote",
    description:
      "We are looking for an experienced SEO Specialist to develop and execute search engine optimization strategies for our clients across India.",
    requirements: [
      "2+ years of SEO experience",
      "Proficiency in Google Search Console, Ahrefs, or SEMrush",
      "Strong knowledge of on-page and off-page SEO",
      "Experience with local SEO and Google Business Profile",
    ],
    gradient: WARM,
  },
  {
    title: "Google Ads Manager",
    type: "Full-Time",
    location: "Hyderabad / Remote",
    description:
      "Join our paid advertising team to manage and optimize Google Ads campaigns for clients in e-commerce, real estate, healthcare, and education sectors.",
    requirements: [
      "Google Ads certification preferred",
      "1+ year managing PPC campaigns",
      "Experience with conversion tracking and analytics",
      "Strong data analysis and reporting skills",
    ],
    gradient: COOL,
  },
  {
    title: "Social Media Executive",
    type: "Full-Time",
    location: "Guntur / Hybrid",
    description:
      "Drive engagement and brand awareness for our clients through creative social media strategies on Instagram, Facebook, LinkedIn, and YouTube.",
    requirements: [
      "1+ year in social media marketing",
      "Proficiency in content creation tools (Canva, CapCut, etc.)",
      "Experience with Reels, Shorts, and paid social ads",
      "Strong written communication in English and Telugu",
    ],
    gradient: DEPTH,
  },
  {
    title: "Web Designer",
    type: "Full-Time",
    location: "Guntur / Remote",
    description:
      "Design and develop SEO-friendly, responsive websites for businesses across industries using WordPress, HTML/CSS, and modern UI frameworks.",
    requirements: [
      "Experience with WordPress and page builders",
      "Knowledge of HTML, CSS, and basic JavaScript",
      "Portfolio of designed websites",
      "Understanding of Core Web Vitals and speed optimization",
    ],
    gradient: WARM,
  },
];

const culture = [
  {
    icon: <Users className="w-7 h-7 text-white" />,
    title: "We Are Growing",
    desc: "Join a fast-growing agency and be part of building something meaningful from the ground up.",
    gradient: WARM,
  },
  {
    icon: <BookOpen className="w-7 h-7 text-white" />,
    title: "Learn & Grow",
    desc: "Monthly training, certifications, and workshops. We invest in your professional development every month.",
    gradient: COOL,
  },
  {
    icon: <Award className="w-7 h-7 text-white" />,
    title: "Great Benefits",
    desc: "Flexible hours, remote-friendly roles, performance bonuses, and a collaborative young team that loves what they do.",
    gradient: DEPTH,
  },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen" style={{ background: "#0a0a1a" }}>
      {/* Hero */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden"
        data-ocid="careers.hero_section"
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "linear-gradient(135deg, #4CCB3B 0%, #00C2FF 40%, #8A2BE2 100%)",
          }}
        />
        <div
          className="absolute top-16 left-8 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: COOL }}
        />
        <div
          className="absolute bottom-8 right-8 w-60 h-60 rounded-full opacity-10 blur-3xl"
          style={{ background: DEPTH }}
        />
        <div className="relative max-w-4xl mx-auto">
          <div
            className="inline-block text-xs font-bold px-4 py-2 rounded-full text-white mb-6"
            style={{ background: COOL }}
          >
            WE ARE HIRING
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Join Our Team
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: COOL }}
            >
              Build Your Career
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8">
            Join a fast-growing digital marketing agency serving businesses
            across Guntur, Hyderabad, and India. Build your career with a team
            that values results, creativity, and growth.
          </p>
          <a
            href="mailto:srivasundharasolutions@gmail.com?subject=Job Application - Sri Vasundhara Solutions"
            className="inline-block px-8 py-4 rounded-xl text-white font-bold text-lg transition-opacity hover:opacity-90"
            style={{ background: COOL }}
            data-ocid="careers.hero_apply_button"
          >
            Apply Now
          </a>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 px-4" data-ocid="careers.culture_section">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Life at Sri Vasundhara Solutions
          </h2>
          <p className="text-white/60 text-center mb-12">
            We believe great work comes from great people. Here is what makes us
            different.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {culture.map((c, i) => (
              <div
                key={c.title}
                className="rounded-3xl p-8 text-center"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
                data-ocid={`careers.culture_card.${i + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: c.gradient }}
                >
                  {c.icon}
                </div>
                <h3
                  className="text-xl font-bold mb-3 bg-clip-text text-transparent"
                  style={{ backgroundImage: c.gradient }}
                >
                  {c.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4" data-ocid="careers.openings_section">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-3">
            Current Openings
          </h2>
          <p className="text-center text-white/60 mb-12">
            Send your resume to{" "}
            <a
              href="mailto:srivasundharasolutions@gmail.com"
              className="underline underline-offset-2 hover:text-white/90 transition-colors"
              style={{ color: "#00C2FF" }}
            >
              srivasundharasolutions@gmail.com
            </a>
          </p>
          <div className="space-y-6">
            {openings.map((job, i) => (
              <div
                key={job.title}
                className="rounded-3xl p-8"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
                data-ocid={`careers.job_card.${i + 1}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                  <div>
                    <h3
                      className="text-2xl font-bold mb-2 bg-clip-text text-transparent"
                      style={{ backgroundImage: job.gradient }}
                    >
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <span
                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full text-white/70"
                        style={{ background: "rgba(255,255,255,0.10)" }}
                      >
                        <Clock className="w-3 h-3" />
                        {job.type}
                      </span>
                      <span
                        className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full text-white/70"
                        style={{ background: "rgba(255,255,255,0.10)" }}
                      >
                        <MapPin className="w-3 h-3" />
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`mailto:srivasundharasolutions@gmail.com?subject=Application for ${job.title}`}
                    className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm transition-opacity hover:opacity-90 shrink-0"
                    style={{ background: job.gradient }}
                    data-ocid={`careers.apply_button.${i + 1}`}
                  >
                    Apply for this Role <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
                <p className="text-white/60 text-sm mb-5 leading-relaxed">
                  {job.description}
                </p>
                <div>
                  <h4 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-3">
                    Requirements
                  </h4>
                  <ul className="space-y-2">
                    {job.requirements.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-3 text-sm text-white/70"
                      >
                        <span
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                          style={{ background: job.gradient }}
                        >
                          ✓
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Application */}
      <section
        className="py-20 px-4 mx-4 mb-16 rounded-3xl relative overflow-hidden"
        style={{ background: DEPTH }}
        data-ocid="careers.open_application_section"
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{ background: COOL }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Do Not See a Role That Fits?
          </h2>
          <p className="text-white/80 mb-8">
            We are always open to meeting talented professionals. Send us your
            resume and we will reach out when the right opportunity comes up.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:srivasundharasolutions@gmail.com?subject=Open Application - Sri Vasundhara Solutions"
              className="inline-block px-6 py-3.5 rounded-xl font-bold text-white transition-opacity hover:opacity-90"
              style={{
                background: "rgba(255,255,255,0.20)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.30)",
              }}
              data-ocid="careers.open_apply_button"
            >
              Send Open Application
            </a>
            <a
              href="https://wa.me/919398241974?text=Hello%20I%20want%20digital%20marketing%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3.5 rounded-xl font-bold transition-opacity hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.95)", color: "#2962FF" }}
              data-ocid="careers.whatsapp_button"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
