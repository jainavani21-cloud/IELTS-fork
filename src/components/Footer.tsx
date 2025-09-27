const Footer = () => (
  <footer id="contact" className="border-top border-white/10 mt-5 pt-5 pb-4">
    <div className="container">
      <div className="row gy-4">
        <div className="col-lg-4">
          <h3 className="h4 fw-bold text-white">IELTS Mastery Institute</h3>
          <p className="text-white/70 mt-3">
            Level up your IELTS preparation with expert coaches, immersive mock
            labs, and analytics that keep you accountable every week.
          </p>
        </div>
        <div className="col-6 col-lg-2">
          <h4 className="h6 text-uppercase fw-semibold text-white/60">
            Programs
          </h4>
          <ul className="list-unstyled text-white/70 mt-3 d-grid gap-2">
            <li>
              <a
                className="text-white/70 text-decoration-none"
                href="#features"
              >
                Speaking Studio
              </a>
            </li>
            <li>
              <a
                className="text-white/70 text-decoration-none"
                href="#features"
              >
                Writing Workshops
              </a>
            </li>
            <li>
              <a
                className="text-white/70 text-decoration-none"
                href="#features"
              >
                Crash Course
              </a>
            </li>
          </ul>
        </div>
        <div className="col-6 col-lg-3">
          <h4 className="h6 text-uppercase fw-semibold text-white/60">
            Contact
          </h4>
          <ul className="list-unstyled text-white/70 mt-3 d-grid gap-2">
            <li>Email: hello@ieltsmastery.io</li>
            <li>Phone: +44 20 1234 5678</li>
            <li>WhatsApp: +91 98765 43210</li>
          </ul>
        </div>
        <div className="col-lg-3">
          <h4 className="h6 text-uppercase fw-semibold text-white/60">Visit</h4>
          <p className="text-white/70 mt-3 mb-0">
            221B Academic Avenue,
            <br />
            Canary Wharf, London E14 5AB
          </p>
          <a
            href="mailto:hello@ieltsmastery.io"
            className="btn btn-outline-light btn-sm rounded-pill px-3 fw-semibold mt-3"
          >
            Book a call
          </a>
        </div>
      </div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-5 pt-3 border-top border-white/10 text-white/50 gap-3">
        <small>
          © {new Date().getFullYear()} IELTS Mastery Institute. All rights
          reserved.
        </small>
        <div className="d-flex gap-3">
          <a className="text-white/60 text-decoration-none" href="#">
            Privacy
          </a>
          <a className="text-white/60 text-decoration-none" href="#">
            Terms
          </a>
          <a className="text-white/60 text-decoration-none" href="#">
            Instagram
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
