import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© 2026 Highsoft · Highcharts Academy</p>
        <nav aria-label="Footer">
          <ul className="footer-links">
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