import { useState } from "react";
import { Heart, Sparkles, Users, ArrowRight, Phone, Flower2 } from "lucide-react";
import { Link } from "react-router-dom";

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
`;

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1400&q=80";
const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80";

const ESTABLISHED = new Date(2003, 9, 3);
const YEARS_OPEN = Math.floor(
  (Date.now() - ESTABLISHED.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
);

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

function About() {
  const specialities = [
    "Skin Tag / Wart Removal",
    "Microblading",
    "Permanent Eyebrow",
    "Nail Art",
    "Hydra Facial",
    "Airbrush Makeup",
    "Bridal Makeup",
  ];

  const values = [
    { icon: <Heart size={26} />, title: "Care", description: "Every client deserves genuine attention and personalised care." },
    { icon: <Sparkles size={26} />, title: "Quality", description: "We focus on quality products, techniques and professional service." },
    { icon: <Users size={26} />, title: "Trust", description: "We build long-lasting relationships through honest and dependable service." },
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
                About Sheeba's
              </span>
              <span className="sb-gold-text block mt-2 pb-2 pr-2 text-6xl sm:text-7xl lg:text-[6.5rem] font-bold leading-[0.98] tracking-tight">
                Beauty with purpose
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              A welcoming beauty destination since 2003, where professional
              care, relaxation and confidence come together.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <Link
                to="/services"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                Our services
                <ArrowRight size={18} />
              </Link>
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
              <PhotoWithFallback
                src={HERO_IMAGE}
                alt="Professional makeup and beauty care"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <p className="sb-display text-3xl font-semibold leading-tight">Since 2003</p>
              <p className="text-xs text-[#6e5a62] mt-0.5">Serving clients since 3 October 2003</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SPECIALIST IN ================= */}
      <section
        aria-label="Specialist in"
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

      {/* ================= STORY ================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative max-w-md mx-auto lg:max-w-none w-full">
            <div aria-hidden="true" className="absolute -bottom-6 -left-6 w-3/4 h-3/4 rounded-t-full bg-[#fde9e6]" />
            <div aria-hidden="true" className="absolute -top-5 -right-5 w-28 h-28 rounded-full border border-[#c9a050]/60" />

            <PhotoWithFallback
              src={ABOUT_IMAGE}
              alt="Our salon"
              className="relative w-full h-[560px] object-cover rounded-t-full rounded-b-[2.5rem] shadow-2xl shadow-[#2a1220]/20"
            />

            <div className="absolute -bottom-6 right-2 sm:-right-6 bg-[#2a1220] text-[#fffaf6] rounded-3xl px-7 py-5 shadow-2xl border border-[#e7c777]/50 text-center">
              <p className="sb-gold-text sb-display text-5xl font-bold leading-none">{YEARS_OPEN}+</p>
              <p className="sb-display italic text-lg mt-1 text-[#ecd9d9]">Years of care</p>
            </div>
          </div>

          <div>
            <Ornament className="mb-6" />

            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              More than just a parlour.
            </h2>

            <p className="mt-7 text-[#6e5a62] font-light leading-8 text-lg">
              Since{" "}
              <span className="text-[#2a1220] font-medium">3 October 2003</span>
              , our parlour has been built on one simple idea: everyone
              deserves to feel confident and beautiful.
            </p>
            <p className="mt-4 text-[#6e5a62] font-light leading-8 text-lg">
              Led by{" "}
              <span className="text-[#2a1220] font-medium">Sheeba Das</span>,
              Professional Makeup Artist, we provide everything from everyday
              beauty maintenance to important celebrations, in a comfortable
              and welcoming environment.
            </p>
            <p className="mt-4 text-[#6e5a62] font-light leading-8 text-lg">
              Our team focuses on understanding every client's needs and
              creating results that make them feel their best.
            </p>

            <Link
              to="/services"
              className="sb-focus group inline-flex items-center gap-2 mt-9 text-[#9b4a62] font-medium border-b border-[#9b4a62]/40 pb-1 hover:border-[#9b4a62] transition"
            >
              See our services
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="relative overflow-hidden py-24 lg:py-28 bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1]">
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Ornament className="justify-center mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              What we believe in
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="group relative overflow-hidden rounded-[2rem] bg-white/90 border border-[#f0d9cf] shadow-lg shadow-[#9b4a62]/10 p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#c9a050]/70 hover:shadow-2xl hover:shadow-[#9b4a62]/20"
              >
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf] opacity-70 group-hover:opacity-100 transition-opacity" />

                <div className="mx-auto w-[4.5rem] h-24 rounded-t-full rounded-b-xl border border-[#c9a050]/60 bg-gradient-to-b from-[#fde9e6] to-white flex items-center justify-center text-[#9b4a62] group-hover:from-[#e7c777] group-hover:to-[#c9a050] group-hover:text-white transition-all duration-500">
                  {v.icon}
                </div>
                <h3 className="sb-display text-4xl font-semibold mt-7">{v.title}</h3>
                <span aria-hidden="true" className="block mx-auto h-px w-10 group-hover:w-28 bg-gradient-to-r from-transparent via-[#c9a050] to-transparent mt-4 transition-all duration-500" />
                <p className="text-[#6e5a62] font-light mt-4 leading-7">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220] text-[#fffaf6] py-24 lg:py-32">
        <div aria-hidden="true" className="absolute left-1/2 top-0 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament light className="justify-center mb-8" />
          <h2 className="sb-display text-4xl md:text-7xl font-semibold leading-[1.05]">
            Ready to feel your best?
          </h2>
          <p className="mt-6 text-[#ecd9d9] font-light leading-8">
            Call us to book an appointment or ask about a service.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="tel:+917022356243"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
            >
              <Phone size={18} />
              70223 56243
            </a>
            <Link
              to="/contact"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
