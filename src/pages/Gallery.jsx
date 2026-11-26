import { useEffect, useState } from "react";
import {
  Sparkles,
  X,
  Phone,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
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
@keyframes sb-fade { from { opacity: 0; } to { opacity: 1; } }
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
.sb-lightbox { animation: sb-fade .25s ease both; }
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
  .sb-hero-copy > *, .sb-lightbox, .sb-arch, .sb-marquee-track, .sb-float { animation: none; }
}
`;

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const HERO_IMAGE = u("photo-1522337360788-8b13dee7a37e", 1400);

/* ratio gives the masonry its varied rhythm */
const IMAGES = [
  { src: u("photo-1560066984-138dadb4c035"), alt: "Salon makeup session", ratio: "aspect-[3/4]" },
  { src: u("photo-1487412947147-5cebf100ffc2"), alt: "Makeup artist at work", ratio: "aspect-square" },
  { src: u("photo-1522337360788-8b13dee7a37e"), alt: "Hair styling", ratio: "aspect-[4/5]" },
  { src: u("photo-1604654894610-df63bc536371"), alt: "Nail care", ratio: "aspect-[4/3]" },
  { src: u("photo-1516975080664-ed2fc6a32937"), alt: "Makeup look", ratio: "aspect-[3/4]" },
  { src: u("photo-1570172619644-dfd03ed5d881"), alt: "Salon interior", ratio: "aspect-square" },
];

const HIGHLIGHTS = [
  "Bridal Looks",
  "Airbrush Makeup",
  "Hair Styling",
  "Nail Art",
  "Hydra Facial",
  "Microblading",
  "Salon Moments",
];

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

function PhotoWithFallback({ src, alt, className = "", iconSize = 40 }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#2a1220] via-[#6b2f45] to-[#c9a050] flex items-center justify-center ${className}`}
      >
        <Sparkles size={iconSize} className="text-[#f6e3a8]" />
      </div>
    );
  }

  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
  );
}

function Gallery() {
  const [active, setActive] = useState(null);

  const step = (dir) =>
    setActive((i) => (i === null ? i : (i + dir + IMAGES.length) % IMAGES.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const lightboxBtn =
    "sb-focus w-12 h-12 rounded-full bg-white/5 border border-[#e7c777]/60 text-[#f6e3a8] flex items-center justify-center hover:bg-[#e7c777] hover:text-[#2a1220] transition";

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
                Sheeba's gallery of
              </span>
              <span className="sb-gold-text block mt-2 pb-2 pr-2 text-6xl sm:text-7xl lg:text-[7rem] font-bold leading-[0.98] tracking-tight">
                Beauty moments
              </span>
            </h1>

            <p className="mt-8 text-[#ecd9d9] font-light text-lg leading-8 max-w-lg mx-auto lg:mx-0">
              Explore our beauty work, salon atmosphere and transformations.
            </p>

            <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
              <a
                href="#photos"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium shadow-[0_12px_34px_-10px_rgba(231,199,119,.7)] hover:-translate-y-0.5 hover:brightness-105 transition"
              >
                View photos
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
              <PhotoWithFallback
                src={HERO_IMAGE}
                alt="Hair and beauty work from the studio"
                iconSize={64}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/60 via-transparent to-[#9b4a62]/10" />
            </div>

            <div className="sb-float absolute -left-3 sm:-left-10 bottom-14 bg-[#fffaf6] text-[#2a1220] rounded-2xl px-5 py-4 shadow-2xl border border-[#e7c777]/40">
              <p className="sb-display text-2xl font-semibold leading-tight">Our Gallery</p>
              <p className="text-xs text-[#6e5a62] mt-0.5">Looks, details &amp; salon moments</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS (marquee) ================= */}
      <section
        aria-label="Gallery highlights"
        className="sb-marquee bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#b98a2e] text-[#2a1220] overflow-hidden"
      >
        <div className="sb-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-6 pl-6 py-4 sb-display text-xl md:text-2xl font-semibold italic whitespace-nowrap">
                  {item}
                  <Flower2 size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ================= GALLERY (light) ================= */}
      <section
        id="photos"
        className="relative overflow-hidden py-20 lg:py-28 scroll-mt-20 bg-gradient-to-b from-[#fff3ef] via-[#fdeae6] to-[#fff6f1]"
      >
        <div aria-hidden="true" className="absolute -top-32 left-[-10%] w-[520px] h-[520px] rounded-full bg-[#f5c6cf]/50 blur-3xl" />
        <div aria-hidden="true" className="absolute bottom-[-200px] right-[-10%] w-[520px] h-[520px] rounded-full bg-[#f3dca0]/40 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <Ornament className="justify-center mb-6" />
            <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.05]">
              A look inside our studio
            </h2>
            <p className="mt-5 text-[#6e5a62] font-light leading-8">
              Tap any photo to see it larger.
            </p>
          </div>

          <div className="columns-2 md:columns-3 gap-4 md:gap-6">
            {IMAGES.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open photo: ${img.alt}`}
                className="sb-focus group relative block w-full mb-4 md:mb-6 break-inside-avoid overflow-hidden rounded-[1.75rem] bg-white p-2 border border-[#e7c777]/50 shadow-lg shadow-[#9b4a62]/10 text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#c9a050] hover:shadow-2xl hover:shadow-[#9b4a62]/20"
              >
                <div className="relative overflow-hidden rounded-[1.25rem]">
                  <PhotoWithFallback
                    src={img.src}
                    alt={img.alt}
                    className={`w-full ${img.ratio} object-cover group-hover:scale-105 transition-transform duration-700`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#2a1220]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300" />
                  <span className="absolute left-5 bottom-4 sb-display text-2xl font-semibold text-[#fffaf6] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                    {img.alt}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="sb-grain relative overflow-hidden bg-[#2a1220] text-[#fffaf6] py-20 lg:py-28">
        <div aria-hidden="true" className="absolute left-1/2 bottom-[-160px] -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[#9b4a62]/40 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament light className="justify-center mb-8" />
          <h2 className="sb-display text-4xl md:text-7xl font-semibold leading-[1.05]">
            Like what you see?
          </h2>
          <p className="mt-6 text-[#ecd9d9] font-light leading-8 max-w-xl mx-auto">
            Book your appointment and let us create your look.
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

      {/* ================= LIGHTBOX ================= */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={IMAGES[active].alt}
          onClick={() => setActive(null)}
          className="sb-lightbox fixed inset-0 z-50 bg-[#1a0b13]/95 backdrop-blur-sm flex flex-col items-center justify-center p-5"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className={`${lightboxBtn} absolute top-5 right-5`}
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Previous photo"
            className={`${lightboxBtn} absolute left-3 sm:left-6 top-1/2 -translate-y-1/2`}
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Next photo"
            className={`${lightboxBtn} absolute right-3 sm:right-6 top-1/2 -translate-y-1/2`}
          >
            <ChevronRight size={22} />
          </button>

          <img
            src={IMAGES[active].src}
            alt={IMAGES[active].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-[calc(100%-6rem)] rounded-3xl object-contain shadow-2xl ring-1 ring-[#e7c777]/40"
          />

          <p className="sb-display italic text-2xl text-[#f6e3a8] mt-5">
            {IMAGES[active].alt}
          </p>
        </div>
      )}
    </div>
  );
}

export default Gallery;
