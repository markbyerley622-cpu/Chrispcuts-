import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/logo.png" alt="Chrisp Cuts AU" className="footer__logo" />
          <p className="footer__tagline">Crisp Cut. ChrisP Quality.</p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul>
              <li><a href="tel:0404875553">0404 875 553</a></li>
              <li><a href="mailto:ChrispCuts@gmail.com">ChrispCuts@gmail.com</a></li>
              <li>Brisbane, Australia</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; {year} Chrisp Cuts AU. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
