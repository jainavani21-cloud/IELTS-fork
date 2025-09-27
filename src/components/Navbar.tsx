import { useState } from "react";

const menuLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Why Us", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <nav className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="container d-flex align-items-center justify-content-between gap-3 py-3">
          <a
            href="#hero"
            className="d-flex align-items-center gap-3 text-decoration-none"
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle bg-gradient-to-br from-sky-500 to-emerald-400 text-slate-950 fw-bold"
              style={{ width: "48px", height: "48px" }}
            >
              IM
            </div>
            <span className="fw-semibold fs-4 text-white">
              IELTS Mastery Institute
            </span>
          </a>

          <div className="d-none d-lg-flex align-items-center gap-4">
            {menuLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="fw-medium text-white/70 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary rounded-pill px-4 py-2 fw-semibold shadow-sm"
            >
              Book Free Demo
            </a>
          </div>

          <button
            type="button"
            className="btn btn-outline-light btn-sm d-lg-none"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`container d-lg-none pb-3 ${isMenuOpen ? "" : "d-none"}`}
        >
          <div className="glass-card p-4 d-flex flex-column gap-3">
            {menuLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="fw-medium text-white/70"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary rounded-pill fw-semibold"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Free Demo
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
