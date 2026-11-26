import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Flower2,
} from "lucide-react";

/* Palette: plum #2a1220 · rosewood #9b4a62 · blush #fde9e6 · ivory #fffaf6 · gold #c9a050 */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@300;400;500&display=swap');

.sb-display { font-family: 'Cormorant Garamond', Georgia, serif; }
.sb-body    { font-family: 'Jost', system-ui, sans-serif; }

.sb-gold-text {
  background: linear-gradient(100deg, #b98a2e, #f6e3a8 35%, #d4a84b 60%, #b98a2e);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}

@keyframes sb-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@keyframes sb-arch {
  from { opacity: 0; clip-path: inset(100% 0 0 0 round 999px 999px 0 0); }
  to   { opacity: 1; clip-path: inset(0 0 0 0 round 999px 999px 0 0); }
}
@keyframes sb-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes sb-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

.sb-hero-copy > * { animation: sb-rise .9s cubic-bezier(.2,.7,.2,1) both; }
.sb-hero-copy > *:nth-child(2) { animation-delay: .12s; }
.sb-hero-copy > *:nth-child(3) { animation-delay: .24s; }
.sb-hero-copy > *:nth-child(4) { animation-delay: .36s; }
.sb-arch { animation: sb-arch 1.4s cubic-bezier(.2,.7,.2,1) both; }
.sb-float { animation: sb-float 6s ease-in-out infinite; }
.sb-marquee-track { animation: sb-marquee 38s linear infinite; }
.sb-marquee:hover .sb-marquee-track { animation-play-state: paused; }

.sb-grain::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5;
  background-image: radial-gradient(rgba(201,160,80,.18) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%);
}

.sb-focus:focus-visible { outline: 2px solid #c9a050; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .sb-hero-copy > *, .sb-arch, .sb-marquee-track, .sb-float { animation: none; }
}

.sb-field {
  width: 100%;
  padding: 1rem 1.25rem;
  border-radius: 1rem;
  border: 1px solid #efd9d3;
  background: #fffaf6;
  color: #2a1220;
  outline: none;
  transition: border-color .2s, box-shadow .2s, background .2s;
}
.sb-field::placeholder { color: #a8949b; }
.sb-field:focus {
  background: #fff;
  border-color: #c9a050;
  box-shadow: 0 0 0 4px rgba(201, 160, 80, .2);
}
`;

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80";

function InstagramIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function Ornament({ className = "", light = false }) {
  const c = light ? "#e7c777" : "#c9a050";
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12" style={{ background: `linear-gradient(90deg, transparent, ${c})` }} />
      <Flower2 size={16} style={{ color: c }} />
      <span className="h-px w-12" style={{ background: `linear-gradient(270deg, transparent, ${c})` }} />
    </div>
  );
}

function PhotoWithFallback({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#2a1220] via-[#6b2f45] to-[#c9a050] flex items-center justify-center ${className}`}
      >
        <Sparkles size={64} className="text-[#f6e3a8]" />
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} />;
}

function InfoRow({ icon, title, children }) {
  return (
    <div className="group flex gap-5">
      <div className="w-14 h-14 shrink-0 rounded-full bg-white border border-[#e7c777]/70 text-[#9b4a62] shadow-sm flex items-center justify-center group-hover:bg-[#2a1220] group-hover:text-[#f6e3a8] group-hover:border-[#2a1220] transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h3 className="sb-display text-3xl font-semibold leading-tight">{title}</h3>
        <div className="mt-1 text-[#6e5a62] font-light leading-7">{children}</div>
      </div>
    </div>
  );
}

function Contact() {
  const whatsappNumber = "917022356243";

  /* Address from the studio flyer */
  const mapQuery = encodeURIComponent(
    "Manna's Building, Opposite Ganapathi Temple, Virajpet, Kodagu, Karnataka 571218"
  );

  const highlights = [
    "Call Us",
    "WhatsApp Us",
    "Visit the Studio",
    "Book Your Appointment",
    "Virajpet",
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const phone = data.get("phone");
    const service = data.get("service");
    const message = data.get("message");

    const whatsappMessage = encodeURIComponent(
      `Hello Sheeba's Beauty Care & Makeup Studio,

I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}

Message:
${message}`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank");
  };

  const serviceOptions = [
    "Bridal Makeup",
    "Professional Makeup",
    "Airbrush Makeup",
    "Microblading",
    "Permanent Eyebrow",
    "Hydra Facial",
    "Skin Tag / Wart Removal",
    "Nail Art",
    "Hair Treatment",
    "Other",
  ];

  return (
    <div className="sb-body bg-[#fffaf6] text-[#2a1220]">
      <style>{STYLES}</style>

      {/* ================= PAGE HEADER ================= */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220]">
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-220px] left-[-10%] w-[520px] h-[520px] rounded-full bg-[#c9a050]/15 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center py-20 lg:py-28">
          <div className="sb-hero-copy text-center lg:text-left">
            <Ornament light className="mb-8 justify-center lg:justify-start" />

            <h1 className="sb-display">
              <span className="block text-3xl sm:text-4xl lg:text-5xl italic font-medium leading-[1.15] text-[#f8e8e6]">
                Contact Sheeba's
              </span>
              <span className="sb-gold-text block mt-2 pb-2 pr-2 text-6xl sm:text-7xl lg:text-[7rem] font-bold leading-[0.98] tracking-tight">
                Let's talk beauty
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              Have a question or want to book an appointment? Contact Sheeba's
              Beauty Care &amp; Makeup Studio.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <a
                href="#book"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                Book appointment
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:+917022356243"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
              >
                <Phone size={18} />
                Call now
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-[#e7c777]/50" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-10 translate-y-10 rounded-t-full border border-[#e7c777]/20" />

            <div className="sb-arch relative rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl shadow-black/60 ring-1 ring-[#e7c777]/40">
              <PhotoWithFallback src={HERO_IMAGE} alt="Makeup artist at work" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <p className="sb-display text-2xl font-semibold leading-tight">Get in Touch</p>
              <p className="text-xs text-[#6e5a62] mt-0.5">Appointments by call or WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS (marquee) ================= */}
      <section
        aria-label="How to reach us"
        className="sb-marquee bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#b98a2e] text-[#2a1220] overflow-hidden"
      >
        <div className="sb-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-6 pl-6 py-4 sb-display text-xl md:text-2xl font-semibold italic whitespace-nowrap">
                  {item}
                  <Flower2 size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="book"
        className="relative overflow-hidden py-20 lg:py-28 scroll-mt-20 bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1]"
      >
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20">
          {/* ---------- Left: details ---------- */}
          <div>
            <Ornament className="mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              Visit Sheeba's Beauty Care
            </h2>

            <p className="text-[#6e5a62] font-light leading-8 mt-5 max-w-md text-lg">
              We provide professional makeup and beauty care services designed
              to help you feel confident and beautiful for every occasion.
            </p>

            <div className="mt-10 space-y-8">
              <InfoRow icon={<MapPin size={22} />} title="Address">
                Manna's Building
                <br />
                Opp. Ganapathi Temple
                <br />
                Virajpet - 571218
              </InfoRow>

              <InfoRow icon={<Phone size={22} />} title="Phone">
                <a href="tel:+917022356243" className="sb-focus block hover:text-[#9b4a62] transition">
                  +91 70223 56243
                </a>
                <a href="tel:+919448648635" className="sb-focus block hover:text-[#9b4a62] transition">
                  +91 94486 48635
                </a>
              </InfoRow>

              <InfoRow icon={<MessageCircle size={22} />} title="WhatsApp">
                <a
                  href="https://wa.me/917022356243"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-focus hover:text-[#9b4a62] transition"
                >
                  Chat with us for bookings
                </a>
              </InfoRow>

              <InfoRow icon={<Mail size={22} />} title="Email">
                <a
                  href="mailto:sheeba275das@gmail.com"
                  className="sb-focus break-all hover:text-[#9b4a62] transition"
                >
                  sheeba275das@gmail.com
                </a>
              </InfoRow>

              <InfoRow icon={<InstagramIcon size={22} />} title="Instagram">
                <a
                  href="https://www.instagram.com/_makeup_by_sheeba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-focus hover:text-[#9b4a62] transition"
                >
                  @_makeup_by_sheeba
                </a>
              </InfoRow>

              <InfoRow icon={<Clock size={22} />} title="Opening hours">
                Appointment based
                <br />
                Contact us for available timings
              </InfoRow>
            </div>
          </div>

          {/* ---------- Right: form ---------- */}
          <div className="relative self-start">
            <div aria-hidden="true" className="absolute -bottom-5 -right-5 w-3/4 h-3/4 rounded-[2.5rem] bg-[#f5c6cf]/50" />
            <div className="relative overflow-hidden bg-white rounded-[2.5rem] p-8 md:p-12 border border-[#e7c777]/50 shadow-2xl shadow-[#9b4a62]/15">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf]" />

              <h3 className="sb-display text-4xl md:text-5xl font-semibold leading-tight">
                Book an appointment
              </h3>
              <p className="text-[#6e5a62] font-light mt-3 leading-7">
                Fill in your details and we'll connect with you on WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5 mt-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Your name</label>
                  <input id="name" name="name" type="text" required placeholder="Enter your name" className="sb-field" />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone number</label>
                  <input id="phone" name="phone" type="tel" required placeholder="Enter your phone number" className="sb-field" />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">Select service</label>
                  <select id="service" name="service" required defaultValue="" className="sb-field">
                    <option value="" disabled>Choose a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us what service you are interested in..."
                    className="sb-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="sb-focus w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(201,160,80,.8)] hover:-translate-y-0.5 hover:brightness-105 transition"
                >
                  <Send size={18} />
                  Send enquiry on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="relative h-[450px] bg-[#fde9e6]">
        <iframe
          title="Sheeba's Beauty Care & Makeup Studio Location"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          className="w-full h-full border-0 [filter:sepia(.2)_saturate(.9)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="sb-focus absolute left-5 bottom-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2a1220] text-[#f6e3a8] text-sm font-medium shadow-lg shadow-black/30 hover:bg-[#9b4a62] transition"
        >
          <MapPin size={16} />
          Get directions
        </a>
      </section>
    </div>
  );
}

export default Contact;
