import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image
              src="/castlewise-logo.png"
              alt="CastleWise"
              width={200}
              height={52}
            />
            <p>Building the future of land transactions in India — redevelopment, made transparent.</p>
          </div>

          <div>
            <h3>Product</h3>
            <ul>
              <li><a href="#products">Digital Tendering</a></li>
              <li><a href="#products">End-to-End</a></li>
              <li><a href="#pricing">Society plans</a></li>
              <li><a href="#audiences">For developers</a></li>
            </ul>
          </div>

          <div>
            <h3>Portals</h3>
            <ul>
              <li><a href="#portal">Society portal</a></li>
              <li><a href="#audiences">Developer portal</a></li>
              <li><a href="https://platform.castlewise.in">Portal login</a></li>
              <li><a href="#enquiry">Raise enquiry</a></li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href="tel:+919096969827">+91 90969 69827</a></li>
              <li><a href="https://www.castlewise.in">www.castlewise.in</a></li>
              <li><a href="#trust">Facilitator role</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer">
            CastleWise facilitates the tendering process and may act as PMC when appointed by members. CastleWise is not the developer.
          </p>
          <p>© 2026 CastleWise</p>
        </div>
      </div>
    </footer>
  );
}
