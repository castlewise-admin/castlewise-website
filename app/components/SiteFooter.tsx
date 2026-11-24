import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <Image
            src="/castlewise-logo.png"
            alt="CastleWise"
            width={150}
            height={48}
            style={{ height: 40, width: "auto" }}
          />
          <p>
            Building certainty. Delivering better redevelopment. CastleWise
            facilitates tendering and acts as PMC only when members appoint it.
            It is not the developer.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <Link href="/about">About</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/plans">Plans</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <a href="tel:+919923125299">9923125299</a>
            <br />
            <a href="https://www.castlewise.in">www.castlewise.in</a>
            <br />
            Erandwane, Pune 411004
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <p>© 2026 CastleWise</p>
      </div>
    </footer>
  );
}
