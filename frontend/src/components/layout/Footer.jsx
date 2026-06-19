export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">SOOTHRA</h3>
            <p>
              The Thread of Knowledge.
              <br />
              Premium doctor-guided cannabinoid wellness.
            </p>
          </div>
          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#about">About</a>
            <a href="#science">Science</a>
            <a href="#products">Products</a>
            <a href="#doctors">Doctors</a>
          </div>
          <div className="footer-links">
            <h4>Support</h4>
            <a href="#">FAQ</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
          <div className="footer-links">
            <h4>Connect</h4>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">WhatsApp</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 SOOTHRA. All rights reserved. AYUSH Licensed. Products are prescription-only medicines.</p>
          <p className="footer-disclaimer">
            Disclaimer: SOOTHRA products are Schedule E(1) medicines available only through licensed medical
            practitioners. Not for self-medication.
          </p>
        </div>
      </div>
    </footer>
  )
}
