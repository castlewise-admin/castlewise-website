import Image from "next/image";
import Link from "next/link";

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
              style={{ width: "auto", height: 44 }}
            />
            <p>
              Building certainty. Delivering better redevelopment. India&apos;s
              Land Transaction Lifecycle Management company.
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/solutions">Solutions</Link>
              </li>
              <li>
                <Link href="/plans">Society plans</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3>Portals</h3>
            <ul>
              <li>
                <a href="https://platform.castlewise.in">Portal login</a>
              </li>
              <li>
                <a href="https://www.castlewise.in">Register</a>
              </li>
              <li>
                <a href="https://www.castlewise.in">Raise enquiry</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href="tel:+919923125299">9923125299</a>
              </li>
              <li>
                <a href="https://www.castlewise.in">www.castlewise.in</a>
              </li>
              <li>Erandwane, Pune</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer">
            CastleWise facilitates tendering and acts as PMC only when members
            appoint it. CastleWise is not the developer. Register. Explore.
            Succeed. Be Wise choose Castlewise.
          </p>
          <p>© 2026 CastleWise</p>
        </div>
      </div>
    </footer>
  );
}
