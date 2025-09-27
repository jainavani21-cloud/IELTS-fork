import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";

const featureItems = [
  {
    icon: "🎙️",
    title: "Speaking Practice Labs",
    description:
      "Coach-led live rooms with instant AI pronunciation scoring, peer feedback, and examiner-style follow-up questions.",
    accent: "sky" as const,
  },
  {
    icon: "📝",
    title: "Writing Clinics",
    description:
      "Weekly task 1 & 2 critiques with detailed band descriptors, reformulation exercises, and vocabulary drills.",
    accent: "violet" as const,
  },
  {
    icon: "📊",
    title: "Adaptive Mock Tests",
    description:
      "Cambridge-calibrated question bank that adapts to your mistakes and benchmarks progress every seven days.",
    accent: "emerald" as const,
  },
  {
    icon: "🤖",
    title: "AI Band Score Passport",
    description:
      "Personal dashboard with predictive scoring, micro-skill analytics, and actionable study sprints.",
    accent: "amber" as const,
  },
];

const HomePage = () => (
  <div className="min-vh-100">
    <Navbar />
    <main>
      <Hero />

      <section id="features" className="py-20">
        <div className="container">
          <div className="row align-items-center gy-4 gy-lg-5">
            <div className="col-lg-5">
              <span className="badge bg-white/10 text-white fw-semibold rounded-pill px-3 py-2">
                Why learners trust us
              </span>
              <h2 className="display-5 fw-bold text-white mt-3">
                A blended coaching system designed for rapid band jumps.
              </h2>
              <p className="lead text-white/70 mt-3">
                Each module is engineered with examiners, linguists, and AI
                scientists so you get human empathy, automated precision, and
                smart accountability.
              </p>
              <ul className="list-unstyled d-grid gap-3 text-white/70 mt-4">
                <li className="d-flex gap-3 align-items-start">
                  <span className="badge bg-success-subtle text-success-emphasis rounded-pill mt-1">
                    1
                  </span>
                  Weekly accountability reviews with certified IELTS coaches.
                </li>
                <li className="d-flex gap-3 align-items-start">
                  <span className="badge bg-primary-subtle text-primary-emphasis rounded-pill mt-1">
                    2
                  </span>
                  Smart analytics that translate mistakes into micro-lessons.
                </li>
                <li className="d-flex gap-3 align-items-start">
                  <span className="badge bg-warning-subtle text-warning-emphasis rounded-pill mt-1">
                    3
                  </span>
                  Community accelerators for peer speaking partners across time
                  zones.
                </li>
              </ul>
            </div>
            <div className="col-lg-7">
              <div className="row g-4 g-lg-4">
                {featureItems.map((feature) => (
                  <div className="col-sm-6" key={feature.title}>
                    <FeatureCard {...feature} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="py-20">
        <div className="container">
          <div className="row gy-4 align-items-center">
            <div className="col-lg-6 order-lg-2">
              <div className="glass-card p-4 p-lg-5 rounded-5">
                <h3 className="h2 fw-bold text-white mb-4">
                  Tailored tracks for every goal
                </h3>
                <div className="d-grid gap-4">
                  <div>
                    <h4 className="h5 text-white mb-1">FastTrack (6 weeks)</h4>
                    <p className="text-white/70 mb-0">
                      Ideal for experienced learners needing a final push.
                      Includes 12 live speaking sprints and weekly essay
                      doctoring.
                    </p>
                  </div>
                  <div>
                    <h4 className="h5 text-white mb-1">
                      Foundation (12 weeks)
                    </h4>
                    <p className="text-white/70 mb-0">
                      Build solid fundamentals across all four modules with
                      bilingual coaches and grammar refreshers.
                    </p>
                  </div>
                  <div>
                    <h4 className="h5 text-white mb-1">Premium Mentor Pass</h4>
                    <p className="text-white/70 mb-0">
                      Dedicated mentor, unlimited essay reviews, and exam-day
                      concierge for high-stakes applicants.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="position-relative">
                <div className="ratio ratio-4x3 rounded-5 overflow-hidden shadow-lg">
                  <iframe
                    className="w-100 h-100"
                    src="https://www.youtube.com/embed/ELxGmf9f_ZM?rel=0"
                    title="IELTS Mastery Institute Tour"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="glass-card position-absolute bottom-0 start-0 translate-middle-y p-3 d-inline-flex align-items-center gap-3">
                  <span className="badge bg-gradient-to-r from-rose-500 to-orange-400 text-slate-950 fw-semibold">
                    4.9/5
                  </span>
                  <div className="text-white/70">
                    Trusted by 2600+ Google reviews
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </main>
    <Footer />
  </div>
);

export default HomePage;
