import { useState } from "react";
import {
  Sparkles,
  Star,
  Phone,
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Gem,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";

/* Palette: plum #2a1220 · rosewood #9b4a62 · blush #fde9e6 · ivory #fffaf6 · gold #c9a050 */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Jost:wght@300;400;500&display=swap');

.sb-display { font-family: 'Cormorant Garamond', Georgia, serif; }
.sb-body { font-family: 'Jost', system-ui, sans-serif; }

.sb-gold-text {
  background: linear-gradient(100deg, #b98a2e, #f6e3a8 35%, #d4a84b 60%, #b98a2e);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}

@keyframes sb-rise { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@keyframes sb-arch {
  from { opacity: 0; clip-path: inset(100% 0 0 0 round 999px 999px 0 0); }
  to { opacity: 1; clip-path: inset(0 0 0 0 round 999px 999px 0 0); }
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
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=80";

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

function Services() {
  const specialities = [
    "Skin Tag Removal",
    "Microblading (Permanent Eyebrow)",
    "Nail Art",
    "Hydra Facial",
    "Bridal Make-up",
  ];

  const services = [
    {
      icon: <Star size={28} />,
      title: "Skin Tag Removal",
      description:
        "A specialist beauty treatment focused on skin tag removal, with care and attention.",
      items: ["Skin Tag Removal"],
    },
    {
      icon: <Flower2 size={28} />,
      title: "Microblading",
      description:
        "Permanent eyebrow enhancement designed to give your brows a defined and polished look.",
      items: ["Microblading", "Permanent Eyebrow"],
    },
    {
      icon: <Gem size={28} />,
      title: "Nail Art",
      description:
        "Creative nail art to add a beautiful finishing touch to your personal style.",
      items: ["Nail Art"],
    },
    {
      icon: <Sparkles size={28} />,
      title: "Hydra Facial",
      description:
        "A refreshing facial treatment designed to leave your skin feeling clean and hydrated.",
      items: ["Hydra Facial"],
    },
    {
      icon: <Heart size={28} />,
      title: "Bridal Make-up",
      description:
        "Beautiful bridal makeup for your special day, with attention to your preferred look.",
      items: ["Bridal Make-up"],
      to: "/bridal",
    },
  ];

  return (
    <div className="sb-body bg-[#fffaf6] text-[#2a1220]">
      <style>{STYLES}</style>

      {/* PAGE HEADER */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220]">
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-220px] left-[-10%] w-[520px] h-[520px] rounded-full bg-[#c9a050]/15 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center py-20 lg:py-28">
          <div className="sb-hero-copy text-center lg:text-left">
            <Ornament light className="mb-8 justify-center lg:justify-start" />

            <h1 className="sb-display">
              <span className="block text-3xl sm:text-4xl lg:text-5xl italic font-medium leading-[1.15] text-[#f8e8e6]">
                Sheeba's
              </span>
              <span className="sb-gold-text block mt-2 pb-2 pr-2 text-6xl sm:text-7xl lg:text-[7rem] font-bold leading-[0.98] tracking-tight">
                Beauty services
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              Professional beauty services designed to help you look beautiful
              and feel confident.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <a
                href="tel:+917022356243"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                <Phone size={18} />
                Book now
              </a>
              <Link
                to="/bridal"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#e7c777]/60 text-[#f6e3a8] hover:bg-[#e7c777] hover:text-[#2a1220] transition"
              >
                Bridal beauty
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-[#e7c777]/50" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-10 translate-y-10 rounded-t-full border border-[#e7c777]/20" />

            <div className="sb-arch relative rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl shadow-black/60 ring-1 ring-[#e7c777]/40">
              <PhotoWithFallback
                src={HERO_IMAGE}
                alt="Beauty salon and facial treatment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <p className="sb-display text-2xl font-semibold leading-tight">Our Specialities</p>
              <p className="text-xs text-[#6e5a62] mt-0.5">Skin, brows, nails &amp; bridal makeup</p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALIST MARQUEE */}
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

      {/* SERVICES MENU (light) */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1]">
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Ornament className="justify-center mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              Our beauty services
            </h2>
            <p className="mt-5 text-[#6e5a62] font-light leading-7">
              Explore the specialist services available at Sheeba's Beauty Care.
            </p>
          </div>

          <div className="space-y-6">
            {services.map((service) => (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-[2rem] bg-white/90 border border-[#f0d9cf] shadow-lg shadow-[#9b4a62]/10 p-8 md:p-10 grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-14 items-center transition-all duration-500 hover:-translate-y-1 hover:border-[#c9a050]/70 hover:shadow-2xl hover:shadow-[#9b4a62]/20"
              >
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf] opacity-70 group-hover:opacity-100 transition-opacity" />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_0%_0%,rgba(245,198,207,.4),transparent_55%)]"
                />

                <div className="relative flex gap-6">
                  <div className="shrink-0 w-[4.25rem] h-[5.5rem] rounded-t-full rounded-b-xl border border-[#c9a050]/60 bg-gradient-to-b from-[#fde9e6] to-white flex items-center justify-center text-[#9b4a62] group-hover:from-[#e7c777] group-hover:to-[#c9a050] group-hover:text-white transition-all duration-500">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="sb-display text-3xl md:text-4xl font-semibold leading-tight">
                      {service.title}
                    </h3>
                    <span aria-hidden="true" className="block h-px w-10 group-hover:w-28 bg-gradient-to-r from-[#c9a050] to-transparent mt-3 transition-all duration-500" />
                    <p className="text-[#6e5a62] font-light leading-7 mt-3 max-w-sm">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="relative flex flex-col items-start md:items-end gap-5">
                  <ul className="flex flex-wrap md:justify-end gap-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fffaf6] border border-[#e7c777]/60 text-sm text-[#5c4650]"
                      >
                        <Flower2 size={14} className="text-[#c9a050]" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={service.to || "/contact"}
                    className="sb-focus inline-flex items-center gap-2 text-sm text-[#9b4a62] font-medium"
                  >
                    <span className="border-b border-[#9b4a62]/40 group-hover:border-[#9b4a62] pb-0.5 transition">
                      {service.to ? "See bridal beauty" : "Enquire"}
                    </span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220] text-[#fffaf6] py-20 lg:py-28">
        <div aria-hidden="true" className="absolute left-1/2 bottom-[-160px] -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament light className="justify-center mb-8" />
          <h2 className="sb-display text-4xl md:text-7xl font-semibold leading-[1.05]">
            Not sure which service to choose?
          </h2>
          <p className="mt-6 text-[#ecd9d9] font-light leading-8 max-w-xl mx-auto">
            Call us for more information about our beauty services and bookings.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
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
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
