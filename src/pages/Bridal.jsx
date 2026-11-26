import { useState } from "react";
import {
  Check,
  Heart,
  Sparkles,
  ArrowRight,
  Phone,
  MessageCircle,
  Flower2,
} from "lucide-react";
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

const BRIDAL_IMAGE =
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=85";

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

function Bridal() {
  const highlights = [
    "Bridal Makeup",
    "Airbrush Makeup",
    "Bridal Hair",
    "Engagement Look",
    "Reception Look",
    "Complete Bridal Package",
  ];

  const services = [
    {
      icon: <Sparkles size={26} />,
      title: "Bridal makeup",
      description:
        "A personalised bridal makeup look created around your features, skin tone, outfit and personal style.",
    },
    {
      icon: <Heart size={26} />,
      title: "Bridal hair",
      description:
        "Elegant hairstyles designed to complement your wedding outfit, jewellery and overall bridal look.",
    },
    {
      icon: <Check size={26} />,
      title: "Complete bridal package",
      description:
        "A complete beauty experience covering the important preparations before your wedding day.",
    },
  ];

  const looks = [
    "Bridal Makeup",
    "Airbrush Makeup",
    "Bridal Hair",
    "Engagement Look",
    "Reception Look",
    "Bridal Package",
  ];

  return (
    <div className="sb-body bg-[#fffaf6] text-[#2a1220]">
      <style>{STYLES}</style>

      {/* ================= HERO ================= */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220]">
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-220px] left-[-10%] w-[520px] h-[520px] rounded-full bg-[#c9a050]/15 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center py-20 lg:py-28">
          <div className="sb-hero-copy text-center lg:text-left">
            <Ornament light className="mb-8 justify-center lg:justify-start" />

            <h1 className="sb-display">
              <span className="block text-3xl sm:text-4xl lg:text-5xl italic font-medium leading-[1.15] text-[#f8e8e6]">
                Sheeba's bridal beauty
              </span>
              <span className="sb-gold-text block mt-2 pb-2 pr-2 text-6xl sm:text-7xl lg:text-[6.5rem] font-bold leading-[0.98] tracking-tight">
                Your day. Your moment.
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              At Sheeba's Beauty Care &amp; Makeup Studio, we create elegant
              bridal looks designed around your features, outfit and personal
              style.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                Book bridal consultation
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+917022356243"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
              >
                <Phone size={18} />
                Call us
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-[#e7c777]/50" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-10 translate-y-10 rounded-t-full border border-[#e7c777]/20" />

            <div className="sb-arch relative rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl shadow-black/60 ring-1 ring-[#e7c777]/40">
              <PhotoWithFallback
                src={BRIDAL_IMAGE}
                alt="Bridal beauty and makeup"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <div className="flex gap-0.5 text-[#c9a050]" aria-hidden="true">
                <Heart size={14} /><Heart size={14} /><Heart size={14} />
              </div>
              <p className="sb-display text-2xl font-semibold leading-tight mt-1">Bridal Beauty</p>
              <p className="text-xs text-[#6e5a62] mt-0.5">Made for your special day</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS (marquee) ================= */}
      <section
        aria-label="Bridal highlights"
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

      {/* ================= BRIDAL SERVICES (light) ================= */}
      <section className="relative overflow-hidden py-24 lg:py-32 bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1]">
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Ornament className="justify-center mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              Everything for your big day
            </h2>
            <p className="font-light text-[#6e5a62] mt-5 leading-8">
              Beautiful and personalised bridal services to help you look
              confident and feel special on your wedding day.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-[2rem] bg-white/90 border border-[#f0d9cf] shadow-lg shadow-[#9b4a62]/10 p-9 lg:p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#c9a050]/70 hover:shadow-2xl hover:shadow-[#9b4a62]/20"
              >
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf] opacity-70 group-hover:opacity-100 transition-opacity" />

                <div className="mx-auto w-[4.5rem] h-24 rounded-t-full rounded-b-xl border border-[#c9a050]/60 bg-gradient-to-b from-[#fde9e6] to-white flex items-center justify-center text-[#9b4a62] group-hover:from-[#e7c777] group-hover:to-[#c9a050] group-hover:text-white transition-all duration-500">
                  {s.icon}
                </div>
                <h3 className="sb-display text-3xl md:text-4xl font-semibold mt-7 leading-tight">
                  {s.title}
                </h3>
                <span aria-hidden="true" className="block mx-auto h-px w-10 group-hover:w-28 bg-gradient-to-r from-transparent via-[#c9a050] to-transparent mt-4 transition-all duration-500" />
                <p className="text-[#6e5a62] font-light mt-4 leading-7">{s.description}</p>
              </div>
            ))}
          </div>

          <ul className="flex flex-wrap justify-center gap-3 mt-14">
            {looks.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e7c777]/60 text-sm text-[#5c4650] shadow-sm"
              >
                <Flower2 size={14} className="text-[#c9a050]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-5">
          <div className="relative overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] bg-white border border-[#e7c777]/60 shadow-2xl shadow-[#9b4a62]/15 px-8 sm:px-16 pt-24 pb-16 text-center">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#fde9e6] to-transparent" />
            <Flower2 aria-hidden="true" size={160} className="absolute -right-8 -bottom-8 text-[#c9a050]/10" />

            <div className="relative">
              <Ornament className="justify-center mb-8" />

              <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
                Feel beautiful. Feel confident.
              </h2>

              <p className="max-w-2xl mx-auto text-[#6e5a62] font-light leading-8 mt-7 text-lg">
                Your wedding day deserves a beauty experience that feels
                personal, comfortable and memorable. Our professional makeup
                services are created to enhance your natural beauty while
                complementing your bridal style.
              </p>

              <Link
                to="/contact"
                className="sb-focus inline-flex items-center gap-2 mt-9 px-8 py-4 rounded-full bg-[#2a1220] text-[#fffaf6] hover:bg-[#9b4a62] transition shadow-lg shadow-[#2a1220]/20"
              >
                Enquire about bridal makeup
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220] text-[#fffaf6] py-24 lg:py-32">
        <div aria-hidden="true" className="absolute left-1/2 top-0 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament light className="justify-center mb-8" />

          <h2 className="sb-display text-4xl md:text-7xl font-semibold leading-[1.05]">
            Let's create your bridal look
          </h2>

          <p className="mt-6 text-[#ecd9d9] font-light leading-8 max-w-xl mx-auto">
            Contact Sheeba's Beauty Care &amp; Makeup Studio to discuss your
            bridal makeup requirements and appointment.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="https://wa.me/917022356243"
              target="_blank"
              rel="noopener noreferrer"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
            >
              <MessageCircle size={18} />
              WhatsApp us
            </a>
            <a
              href="tel:+917022356243"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
            >
              <Phone size={18} />
              Call 70223 56243
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Bridal;
