import { useState } from "react";
import {
  Sparkles, Heart, Star, ArrowRight, ArrowUpRight, Phone, MapPin,
  Gem, Droplets, Hand, Flower2,
} from "lucide-react";
import { Link } from "react-router-dom";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80";
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Sheeba's Beauty Care, Clock Tower Bus Stop, Virajpet, Karnataka 571218");

/* Palette: plum #2a1220 · rosewood #9b4a62 · blush #f8e8e6 · ivory #fffaf6 · gold #c9a050 */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@300;400;500&display=swap');

.sb-display { font-family: 'Cormorant Garamond', Georgia, serif; }
.sb-body { font-family: 'Jost', system-ui, sans-serif; }

.sb-gold-text {
  background: linear-gradient(100deg, #b98a2e, #f6e3a8 35%, #d4a84b 60%, #b98a2e);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}

@keyframes sb-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@keyframes sb-arch {
  from { opacity: 0; clip-path: inset(100% 0 0 0 round 999px 999px 0 0); }
  to   { opacity: 1; clip-path: inset(0 0 0 0 round 999px 999px 0 0); }
}
@keyframes sb-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes sb-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes sb-shine { from { background-position: 0% 50%; } to { background-position: 200% 50%; } }

.sb-hero-copy > * { animation: sb-rise .9s cubic-bezier(.2,.7,.2,1) both; }
.sb-hero-copy > *:nth-child(2) { animation-delay: .12s; }
.sb-hero-copy > *:nth-child(3) { animation-delay: .24s; }
.sb-hero-copy > *:nth-child(4) { animation-delay: .36s; }
.sb-hero-copy > *:nth-child(5) { animation-delay: .48s; }
.sb-arch { animation: sb-arch 1.4s cubic-bezier(.2,.7,.2,1) both; }
.sb-float { animation: sb-float 6s ease-in-out infinite; }
.sb-marquee-track { animation: sb-marquee 36s linear infinite; }
.sb-marquee:hover .sb-marquee-track { animation-play-state: paused; }
.sb-shimmer {
  background-size: 200% 100%;
  animation: sb-shine 6s linear infinite;
}

.sb-grain::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5;
  background-image: radial-gradient(rgba(201,160,80,.18) 1px, transparent 1px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 40%, #000 0%, transparent 70%);
}

.sb-focus:focus-visible { outline: 2px solid #c9a050; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .sb-hero-copy > *, .sb-arch, .sb-marquee-track, .sb-float, .sb-shimmer { animation: none; }
}
`;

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
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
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

function Heading({ title, description }) {
  return (
    <div className="mb-14 text-center mx-auto max-w-2xl">
      <Ornament className="justify-center mb-6" />
      <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05] text-[#2a1220]">{title}</h2>
      {description && <p className="mt-5 font-light leading-8 text-[#6e5a62]">{description}</p>}
    </div>
  );
}

function Home() {
  const specialities = [
    "Skin Tag Removal", "Microblading", "Permanent Eyebrow",
    "Nail Art", "Hydra Facial", "Bridal Make-up",
  ];

  const services = [
    { icon: <Sparkles size={26} />, title: "Skin Tag Removal", description: "Skin tag removal service for a cleaner and smoother-looking appearance." },
    { icon: <Gem size={26} />, title: "Microblading", description: "Permanent eyebrow enhancement to create beautifully defined brows." },
    { icon: <Hand size={26} />, title: "Nail Art", description: "Beautiful nail art designs to give your nails an elegant finish." },
    { icon: <Droplets size={26} />, title: "Hydra Facial", description: "A facial treatment focused on cleansing and hydrating your skin." },
    { icon: <Flower2 size={26} />, title: "Bridal Make-up", description: "Beautiful bridal makeup for your special day." },
  ];

  const reasons = [
    { icon: <Star size={22} />, title: "Beauty & Care", description: "Beauty services designed to help you look and feel confident." },
    { icon: <Heart size={22} />, title: "Personal Attention", description: "We focus on understanding your beauty needs and preferences." },
    { icon: <MapPin size={22} />, title: "Convenient Location", description: "Visit Sheeba's Beauty Care near Clock Tower Bus Stop, Virajpet." },
  ];

  return (
    <div className="sb-body bg-[#fffaf6] text-[#2a1220]">
      <style>{STYLES}</style>

      {/* HERO */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220]">
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-220px] left-[-10%] w-[520px] h-[520px] rounded-full bg-[#c9a050]/15 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center py-20 lg:py-28">
          <div className="sb-hero-copy text-center lg:text-left">
            <Ornament light className="mb-8 justify-center lg:justify-start" />

            <h1 className="sb-display">
              <span className="sb-gold-text sb-shimmer block pb-2 pr-2 text-7xl sm:text-8xl lg:text-[8.5rem] font-bold leading-[0.95] tracking-tight">
                Sheeba's
              </span>
              <span className="block mt-2 text-3xl sm:text-4xl lg:text-5xl italic font-medium leading-[1.15] text-[#f8e8e6]">
                Beauty Care
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              Your beauty, our care. Discover beauty services designed to make
              you feel confident and beautiful in Virajpet.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <Link
                to="/services"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+917022356243"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              className="sb-focus inline-flex items-center gap-2 mt-8 text-sm text-[#ecd9d9]/80 hover:text-[#f6e3a8] transition"
            >
              <MapPin size={16} className="text-[#e7c777]" />
              Near Clock Tower Bus Stop, Virajpet
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-[#e7c777]/50" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-10 translate-y-10 rounded-t-full border border-[#e7c777]/20" />

            <div className="sb-arch relative rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl shadow-black/60 ring-1 ring-[#e7c777]/40">
              <PhotoWithFallback src={HERO_IMAGE} alt="Sheeba's Beauty Care" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <div className="flex gap-0.5 text-[#c9a050]" aria-hidden="true">
                <Sparkles size={14} /><Sparkles size={14} /><Sparkles size={14} />
              </div>
              <p className="sb-display text-2xl font-semibold leading-tight mt-1">Sheeba's Beauty Care</p>
              <p className="text-xs text-[#6e5a62] mt-1">Beauty & Make-up Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALITIES MARQUEE */}
      <section
        aria-label="Our services"
        className="sb-marquee bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#b98a2e] text-[#2a1220] overflow-hidden"
      >
        <div className="sb-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {specialities.map((item) => (
                <li key={item} className="flex items-center gap-6 pl-6 py-4 sb-display text-xl md:text-2xl font-semibold italic whitespace-nowrap">
                  {item}
                  <Flower2 size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative order-2 lg:order-1 max-w-md mx-auto lg:max-w-none w-full">
            <div aria-hidden="true" className="absolute -bottom-6 -left-6 w-3/4 h-3/4 rounded-t-full bg-[#f8e8e6]" />
            <div aria-hidden="true" className="absolute -top-5 -right-5 w-28 h-28 rounded-full border border-[#c9a050]/60" />
            <PhotoWithFallback
              src={ABOUT_IMAGE}
              alt="Beauty care"
              className="relative w-full h-[540px] object-cover rounded-t-full rounded-b-[2.5rem] shadow-2xl shadow-[#2a1220]/20"
            />
            <div className="absolute -bottom-5 -right-3 sm:-right-8 bg-[#2a1220] text-[#f6e3a8] rounded-full w-28 h-28 flex flex-col items-center justify-center text-center shadow-xl border border-[#e7c777]/50">
              <Heart size={20} />
              <span className="sb-display text-lg italic leading-tight mt-1">Made with<br />care</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Ornament className="mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              Beauty care that makes you feel special.
            </h2>
            <p className="mt-7 text-[#6e5a62] font-light leading-8 text-lg">
              Welcome to Sheeba's Beauty Care, your beauty care destination in
              Virajpet. We offer selected beauty services to help you look and
              feel your best.
            </p>
            <p className="mt-4 text-[#6e5a62] font-light leading-8 text-lg">
              From Skin Tag Removal and Microblading to Nail Art, Hydra Facial
              and Bridal Make-up, discover our beauty services in one place.
            </p>
            <Link
              to="/about"
              className="sb-focus group inline-flex items-center gap-2 mt-9 text-[#9b4a62] font-medium border-b border-[#9b4a62]/40 pb-1 hover:border-[#9b4a62] transition"
            >
              Read More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1] py-24 lg:py-32">
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <Heading title="Our Beauty Services" description="Explore our beauty care and makeup services." />

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {services.map((s, i) => (
              <div
                key={s.title}
                className={`group relative overflow-hidden rounded-[2rem] p-8 lg:p-10 bg-white/90 border border-[#f0d9cf] shadow-lg shadow-[#9b4a62]/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#c9a050]/70 hover:shadow-2xl hover:shadow-[#9b4a62]/20 ${
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3"
                } ${i === services.length - 1 && services.length % 2 === 1 ? "sm:col-span-2" : ""}`}
              >
                {/* top accent */}
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf] opacity-70 group-hover:opacity-100 transition-opacity" />
                {/* hover glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_20%_0%,rgba(245,198,207,.45),transparent_60%)]"
                />
                {/* watermark icon */}
                <div
                  aria-hidden="true"
                  className="absolute -right-6 -bottom-6 text-[#c9a050]/[0.12] group-hover:text-[#c9a050]/[0.22] transition-colors duration-500 [&>svg]:w-40 [&>svg]:h-40"
                >
                  {s.icon}
                </div>

                <div className="relative">
                  {/* arched crest */}
                  <div className="w-[4.5rem] h-24 rounded-t-full rounded-b-xl border border-[#c9a050]/60 bg-gradient-to-b from-[#fde9e6] to-white flex items-center justify-center text-[#9b4a62] group-hover:from-[#e7c777] group-hover:to-[#c9a050] group-hover:text-white group-hover:border-[#c9a050] transition-all duration-500">
                    {s.icon}
                  </div>

                  <h3 className="sb-display text-3xl lg:text-4xl font-semibold leading-tight mt-7 text-[#2a1220]">
                    {s.title}
                  </h3>

                  <span aria-hidden="true" className="block h-px w-10 group-hover:w-28 bg-gradient-to-r from-[#c9a050] to-transparent mt-4 transition-all duration-500" />

                  <p className="mt-4 font-light leading-7 text-[#6e5a62] max-w-sm">
                    {s.description}
                  </p>

                  <Link
                    to="/contact"
                    className="sb-focus inline-flex items-center gap-2 mt-7 text-sm text-[#9b4a62] font-medium"
                  >
                    <span className="border-b border-[#9b4a62]/40 group-hover:border-[#9b4a62] pb-0.5 transition">
                      Enquire
                    </span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              to="/services"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(201,160,80,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Heading title="Beauty. Care. Confidence." />

          <div className="grid md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-[#c9a050]/30">
            {reasons.map((r) => (
              <div key={r.title} className="px-6 lg:px-12 py-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-t-full rounded-b-2xl bg-gradient-to-b from-[#f8e8e6] to-[#f3d5d3] text-[#9b4a62] flex items-center justify-center shadow-inner">
                  {r.icon}
                </div>
                <h3 className="sb-display text-3xl font-semibold leading-tight mt-6">{r.title}</h3>
                <p className="text-[#6e5a62] font-light mt-3 leading-7">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDRESS */}
      <section className="py-24 lg:py-28 bg-gradient-to-b from-[#fbefe9] to-[#f8e8e6]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Heading title="Visit Sheeba's Beauty Care" description="We welcome you to visit us at our location in Virajpet." />

          <div className="relative max-w-3xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 border border-[#ecd6c8] shadow-2xl shadow-[#2a1220]/10 overflow-hidden">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#b98a2e]" />

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-16 h-16 shrink-0 rounded-full bg-[#2a1220] text-[#f6e3a8] flex items-center justify-center">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="sb-display text-3xl font-semibold">Our Address</h3>
                <address className="not-italic text-[#6e5a62] leading-8 mt-4 font-light">
                  Meera Manna Building<br />
                  Opp. Ganapathy Temple<br />
                  Near Clock Tower Bus Stop<br />
                  Virajpet, South Coorg<br />
                  Karnataka - 571218
                </address>
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="sb-focus inline-flex items-center gap-1.5 mt-4 text-[#9b4a62] font-medium border-b border-[#9b4a62]/40 hover:border-[#9b4a62] transition"
                >
                  Get directions
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="border-t border-[#ecd6c8] mt-8 pt-8">
              <h3 className="sb-display text-2xl font-semibold">Contact Us</h3>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-5">
                {["7022356243", "9448648635"].map((n) => (
                  <a
                    key={n}
                    href={`tel:+91${n}`}
                    className="sb-focus inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#f8e8e6] text-[#7a3550] font-medium hover:bg-[#2a1220] hover:text-[#f6e3a8] transition"
                  >
                    <Phone size={18} />
                    {n}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220] text-[#fffaf6] py-24 lg:py-32">
        <div aria-hidden="true" className="absolute left-1/2 top-0 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament light className="justify-center mb-8" />
          <h2 className="sb-display text-4xl md:text-7xl font-semibold leading-[1.05]">
            Let's make you <span className="italic sb-gold-text">feel beautiful</span>
          </h2>
          <p className="mt-6 text-[#ecd9d9] font-light leading-8 max-w-xl mx-auto">
            Contact Sheeba's Beauty Care to enquire about our services.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="tel:+917022356243"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium hover:-translate-y-0.5 hover:brightness-105 transition shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)]"
            >
              <Phone size={18} />
              7022356243
            </a>
            <Link
              to="/contact"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Floating call button (mobile) */}
      <a
        href="tel:+917022356243"
        aria-label="Call Sheeba's Beauty Care"
        className="sb-focus md:hidden fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[#b98a2e] to-[#e7c777] text-[#2a1220] flex items-center justify-center shadow-xl shadow-black/30"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}

export default Home;
