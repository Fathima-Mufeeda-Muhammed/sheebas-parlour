import {
  MapPin,
  Phone,
  Clock,
  ArrowUpRight,
  ArrowUp,
  MessageCircle,
  Flower2,
} from "lucide-react";
import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

/* Palette: plum #2a1220 · rosewood #9b4a62 · blush #fde9e6 · ivory #fffaf6 · gold #c9a050 */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@300;400;500&display=swap');

.sb-display { font-family: 'Cormorant Garamond', Georgia, serif; }
.sb-body { font-family: 'Jost', system-ui, sans-serif; }

.sb-gold-text {
  background: linear-gradient(100deg, #d9b45a, #f6e3a8 45%, #e7c777 70%, #d9b45a);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}

.sb-focus:focus-visible { outline: 2px solid #c9a050; outline-offset: 3px; }
`;

/* ================= SOCIAL ICONS ================= */

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v8h4v-8h3.5l.5-4H13V9c0-.6.4-1 1-1z" />
    </svg>
  );
}

/* ================= LINKS ================= */

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Bridal", to: "/bridal" },
  { label: "Contact Us", to: "/contact" },
];

const serviceLinks = [
  { label: "Skin Tag Removal", to: "/services" },
  { label: "Microblading", to: "/services" },
  { label: "Permanent Eyebrow", to: "/services" },
  { label: "Nail Art", to: "/services" },
  { label: "Hydra Facial", to: "/services" },
  { label: "Bridal Make-up", to: "/bridal" },
];

const socialClass =
  "sb-focus w-11 h-11 rounded-full bg-white/5 border border-[#e7c777]/50 flex items-center justify-center text-[#f6e3a8] hover:bg-[#e7c777] hover:border-[#e7c777] hover:text-[#2a1220] hover:-translate-y-0.5 transition-all duration-300";

/* ================= PIECES ================= */

function ColumnTitle({ children }) {
  return (
    <>
      <h3 className="sb-display text-2xl font-semibold text-[#fffaf6] mb-2">{children}</h3>
      <span
        aria-hidden="true"
        className="block w-12 h-px bg-gradient-to-r from-[#c9a050] to-transparent mb-6"
      />
    </>
  );
}

function FooterLinkList({ title, links }) {
  return (
    <div>
      <ColumnTitle>{title}</ColumnTitle>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="sb-focus group inline-flex items-center gap-2 text-[#ecd9d9] font-light hover:text-[#f6e3a8] transition-colors"
            >
              <span className="w-0 group-hover:w-3 h-px bg-[#f6e3a8] transition-all duration-300" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({ icon, children, align = "center" }) {
  return (
    <div className={`flex gap-4 ${align === "start" ? "items-start" : "items-center"}`}>
      <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 border border-[#e7c777]/50 flex items-center justify-center text-[#f6e3a8]">
        {icon}
      </div>
      <div className="text-sm text-[#ecd9d9] font-light leading-6">{children}</div>
    </div>
  );
}

/* ================= FOOTER ================= */

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="sb-body relative bg-gradient-to-b from-[#2a1220] via-[#240f1a] to-[#180911] text-[#fffaf6] overflow-hidden">
      <style>{STYLES}</style>

      {/* top gold edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf]"
      />

      {/* soft glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#9b4a62]/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -right-24 w-96 h-96 rounded-full bg-[#c9a050]/15 blur-3xl" />

      {/* BOOKING BANNER */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#b98a2e] via-[#d9b45a] to-[#f3dca0] text-[#2a1220] px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-black/50">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 w-56 h-56 rounded-full border border-[#2a1220]/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 w-40 h-40 rounded-full border border-[#2a1220]/15" />
          <Flower2 aria-hidden="true" size={120} className="pointer-events-none absolute right-8 bottom-[-20px] text-[#2a1220]/10 hidden md:block" />

          <div className="relative text-center md:text-left">
            <h3 className="sb-display text-3xl md:text-5xl leading-tight font-semibold">
              Ready for your beauty transformation?
            </h3>
            <p className="mt-3 max-w-md font-light text-[#2a1220]/80">
              Book your appointment today and let us take care of your beauty needs.
            </p>
          </div>

          <a
            href="https://wa.me/917022356243"
            target="_blank"
            rel="noopener noreferrer"
            className="sb-focus relative inline-flex items-center gap-2 bg-[#2a1220] text-[#f6e3a8] px-8 py-4 rounded-full font-medium hover:bg-black hover:-translate-y-0.5 transition whitespace-nowrap shadow-lg shadow-black/30"
          >
            Book appointment
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-12 lg:gap-14">

          {/* BRAND */}
          <div>
            <Link to="/" className="sb-focus inline-flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="Sheeba's Beauty Care"
                className="w-16 h-16 object-contain rounded-full bg-white p-1 border border-[#e7c777]/70 shadow-sm"
              />
              <div>
                <h2 className="sb-display text-3xl font-semibold leading-none">Sheeba's</h2>
                <p className="sb-gold-text sb-display italic text-lg mt-1">Beauty Care</p>
              </div>
            </Link>

            <p className="text-[#ecd9d9] font-light leading-7 text-sm max-w-sm">
              Professional beauty care and makeup services dedicated to enhancing
              your natural beauty, confidence and special moments.
            </p>

            <div className="flex items-center gap-3 mt-7">
              <a
                href="https://www.instagram.com/_makeup_by_sheeba?lqvp=cnh6cnN4YjJqYXc4&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={socialClass}
              >
                <InstagramIcon size={18} />
              </a>

              <a
                href="https://www.facebook.com/share/1CVeUr9SnH/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={socialClass}
              >
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          <FooterLinkList title="Quick links" links={quickLinks} />
          <FooterLinkList title="Our services" links={serviceLinks} />

          {/* CONTACT */}
          <div>
            <ColumnTitle>Contact us</ColumnTitle>

            <div className="space-y-5">
              <ContactRow icon={<MapPin size={18} />} align="start">
                Meera Manna Building
                <br />
                Opp. Ganapathy Temple
                <br />
                Near Clock Tower Bus Stop
                <br />
                Virajpet, South Coorg
                <br />
                Karnataka - 571218
              </ContactRow>

              <ContactRow icon={<Phone size={18} />}>
                <a href="tel:+917022356243" className="sb-focus hover:text-[#f6e3a8] transition-colors">
                  +91 70223 56243
                </a>
              </ContactRow>

              <ContactRow icon={<Phone size={18} />}>
                <a href="tel:+919448648635" className="sb-focus hover:text-[#f6e3a8] transition-colors">
                  +91 94486 48635
                </a>
              </ContactRow>

              <ContactRow icon={<MessageCircle size={18} />}>
                Contact us on WhatsApp
                <br />
                for enquiries & bookings
              </ContactRow>

              <ContactRow icon={<Clock size={18} />} align="start">
                <span className="text-[#fffaf6] font-medium">Opening hours</span>
                <br />
                <span className="text-[#b9a3ab]">
                  Please contact us for appointment timings
                </span>
              </ContactRow>
            </div>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="relative border-t border-[#e7c777]/20 bg-black/25">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#b9a3ab] text-sm text-center md:text-left">
            © {currentYear} Sheeba's Beauty Care. All rights reserved.
          </p>

          <p className="sb-display italic text-xl text-[#f6e3a8]">
            Beauty • Care • Confidence
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="sb-focus w-10 h-10 rounded-full bg-white/5 border border-[#e7c777]/50 flex items-center justify-center text-[#f6e3a8] hover:bg-[#e7c777] hover:border-[#e7c777] hover:text-[#2a1220] transition-colors"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
