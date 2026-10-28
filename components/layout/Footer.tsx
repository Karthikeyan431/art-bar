import Link from "next/link";

const footerLinks = ["Home", "Portraits", "Classes", "About", "Contact"];
const supportLinks = ["FAQ", "Shipping", "Returns", "Terms", "Privacy"];

export function Footer() {
  return <footer id="contact">
    <div className="shell footer-grid">
      <div className="footer-brand"><Link className="wordmark" href="/">ART BAR<span>PORTRAITS · CLASSES · CREATIVE LIFE</span></Link><p>Quietly made for people who keep stories close.</p><div className="social-links"><a href="#instagram" aria-label="Instagram">◎</a><a href="#youtube" aria-label="YouTube">◉</a><a href="#pinterest" aria-label="Pinterest">◌</a></div></div>
      <div><h3>Explore</h3>{footerLinks.map((link) => <Link href={link === "Portraits" ? "/portraits" : `/#${link.toLowerCase()}`} key={link}>{link}</Link>)}</div>
      <div><h3>Support</h3>{supportLinks.map((link) => <a href="#contact" key={link}>{link}</a>)}</div>
      <div className="footer-note"><p>ART IS A MEMORY YOU CAN HOLD.</p><i>More than art,<br />a brighter you.</i></div>
    </div>
    <div className="shell footer-bottom"><span>© 2026 ART BAR. All rights reserved.</span><span>Made with ♥ for creators</span></div>
  </footer>;
}
