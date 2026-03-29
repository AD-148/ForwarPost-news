/**
 * Classic newspaper footer.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                The Forward <span className="accent">Post</span>
              </div>
              <p>
                Delivering accurate, unbiased news coverage from around the
                world. Stay informed with the stories that matter most.
              </p>
            </div>

            {/* Sections */}
            <div className="footer-column">
              <h4>Sections</h4>
              <ul>
                <li><a href="#general">General</a></li>
                <li><a href="#world">World</a></li>
                <li><a href="#business">Business</a></li>
                <li><a href="#technology">Technology</a></li>
                <li><a href="#sports">Sports</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#advertise">Advertise</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="footer-column">
              <h4>Legal</h4>
              <ul>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#cookies">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>© {year} The Forward Post. All rights reserved.</span>
          <span>Powered by GNews API</span>
        </div>
      </div>
    </footer>
  );
}
