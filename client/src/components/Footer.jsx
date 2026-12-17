import { NAV_LINKS } from './Navbar.jsx';

/**
 * Semantic page footer with developer attribution and internal anchor navigation.
 */
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">© {new Date().getFullYear()} Roswell Cruz. Built with React &amp; Vite.</p>

        <nav aria-label="Footer navigation">
          <ul className="footer-links">
            <li>
              <a href="#hero" className="footer-link">
                Top
              </a>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
