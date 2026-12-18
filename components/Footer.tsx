import Link from "next/link";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, defaultWhatsAppMessage } from "@/lib/whatsapp";

export function Footer() {
  const wa = buildWhatsAppUrl(defaultWhatsAppMessage());
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="AMAGIFTY home">
              <span className="brand-mark">AMAGIFTY</span>
              <span className="brand-sub">Visuals &amp; Events</span>
            </Link>
            <p>
              Event coverage, content creation and social media management &mdash; crafted to
              capture the moments that matter.
            </p>
          </div>

          <div>
            <p className="footer-title">Navigate</p>
            <ul className="footer-links">
              {site.nav.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
              <li><Link href="/book-event">Book an Event</Link></li>
              <li><Link href="/request-social-media-quote">Request a Social Media Quote</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-title">Connect</p>
            <ul className="footer-links">
              <li><a href={wa} target="_blank" rel="noopener noreferrer">WhatsApp / {site.phoneLocal}</a></li>
              <li><a href={site.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={site.socials.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></li>
              <li><a href={site.socials.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href={site.socials.x} target="_blank" rel="noopener noreferrer">X</a></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Built with care. Original media remains the property of its owners.</p>
        </div>
      </div>
    </footer>
  );
}
