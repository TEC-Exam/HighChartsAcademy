import "./Footer.css";

/* Footer – matches "Footer" in Figma. */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copyright">© 2026 Highsoft · Highcharts Academy</p>
        <nav aria-label="Footer">
          <ul className="footer__links">
            <li>
              <a href="/help">Help centre</a>
            </li>
            <li>
              <a href="/privacy">Privacy</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
