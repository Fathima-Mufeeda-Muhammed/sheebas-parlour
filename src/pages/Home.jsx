
import { useState } from "react";
import {
  Sparkles,
  Heart,
  Star,
  ArrowRight,
  ArrowUpRight,
  Phone,
  MapPin,
  Gem,
  Droplets,
  Hand,
  Flower2,
} from "lucide-react";
import { Link } from "react-router-dom";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

.sb-display {
  font-family: 'Cormorant Garamond', Georgia, serif;
}

.sb-body {
  font-family: 'Jost', system-ui, sans-serif;
}

.sb-gold-text {
  background: linear-gradient(
    100deg,
    #a9791c,
    #f0d58a 40%,
    #c89a32 65%,
    #a9791c
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@keyframes sb-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes sb-arch {
  from {
    opacity: 0;
    clip-path: inset(100% 0 0 0 round 999px 999px 0 0);
  }
  to {
    opacity: 1;
    clip-path: inset(0 0 0 0 round 999px 999px 0 0);
  }
}

@keyframes sb-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.sb-hero-copy > * {
  animation: sb-rise .9s cubic-bezier(.2,.7,.2,1) both;
}

.sb-hero-copy > *:nth-child(2) {
  animation-delay: .12s;
}

.sb-hero-copy > *:nth-child(3) {
  animation-delay: .24s;
}

.sb-hero-copy > *:nth-child(4) {
  animation-delay: .36s;
}

.sb-arch {
  animation: sb-arch 1.3s cubic-bezier(.2,.7,.2,1) both;
}

.sb-marquee-track {
  animation: sb-marquee 38s linear infinite;
}

.sb-marquee:hover .sb-marquee-track {
  animation-play-state: paused;
}

.sb-focus:focus-visible {
  outline: 2px solid #b8892b;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .sb-hero-copy > *,
  .sb-arch,
  .sb-marquee-track {
    animation: none;
  }
}
`;

function PhotoWithFallback({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#1c1712] via-[#4a3a1f] to-[#b8892b] flex items-center justify-center ${className}`}
      >
        <Sparkles size={64} className="text-[#f0d58a]" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function Ornament({ className = "" }) {
  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-[#b8892b]/60" />
      <span className="w-1.5 h-1.5 rotate-45 bg-[#b8892b]" />
      <span className="h-px w-10 bg-[#b8892b]/60" />
    </div>
  );
}

function Heading({ title, description }) {
  return (
    <div className="mb-14 text-center mx-auto max-w-2xl">
      <Ornament className="justify-center mb-6" />

      <h2 className="sb-display text-4xl md:text-5xl font-semibold leading-[1.1] text-[#1c1712]">
        {title}
      </h2>

      {description && (
        <p className="sb-body font-light mt-5 leading-8 text-stone-600">
          {description}
        </p>
      )}
    </div>
  );
}

function Home() {
  // Only the services mentioned on the original banner
  const specialities = [
    "Skin Tag Removal",
    "Microblading",
    "Permanent Eyebrow",
    "Nail Art",
    "Hydra Facial",
    "Bridal Make-up",
  ];

  const services = [
    {
      icon: <Sparkles size={24} />,
      title: "Skin Tag Removal",
      description:
        "Skin tag removal service for a cleaner and smoother-looking appearance.",
    },
    {
      icon: <Gem size={24} />,
      title: "Microblading",
      description:
        "Permanent eyebrow enhancement to create beautifully defined brows.",
    },
    {
      icon: <Hand size={24} />,
      title: "Nail Art",
      description:
        "Beautiful nail art designs to give your nails an elegant finish.",
    },
    {
      icon: <Droplets size={24} />,
      title: "Hydra Facial",
      description:
        "A facial treatment focused on cleansing and hydrating your skin.",
    },
    {
      icon: <Flower2 size={24} />,
      title: "Bridal Make-up",
      description:
        "Beautiful bridal makeup for your special day.",
    },
  ];

  const reasons = [
    {
      icon: <Star size={22} />,
      title: "Beauty & Care",
      description:
        "Beauty services designed to help you look and feel confident.",
    },
    {
      icon: <Heart size={22} />,
      title: "Personal Attention",
      description:
        "We focus on understanding your beauty needs and preferences.",
    },
    {
      icon: <MapPin size={22} />,
      title: "Convenient Location",
      description:
        "Visit Sheeba's Beauty Care near Clock Tower Bus Stop, Virajpet.",
    },
  ];

  return (
    <div className="sb-body bg-[#fbf7ef] text-[#1c1712]">
      <style>{STYLES}</style>

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#1c1712]">
        <div
          aria-hidden="true"
          className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-[#b8892b]/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute bottom-[-200px] left-[-10%] w-[480px] h-[480px] rounded-full bg-[#c98f84]/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center py-20 lg:py-28">

          <div className="sb-hero-copy">
            <Ornament className="mb-8" />

            <h1 className="sb-display">
              <span className="sb-gold-text block pb-2 pr-2 text-7xl sm:text-8xl lg:text-[8rem] font-bold leading-[0.95] tracking-tight">
                Sheeba's
              </span>

              <span className="block mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.15] text-[#fbf7ef]">
                Beauty Care
              </span>
            </h1>

            <p className="mt-8 text-stone-200 font-light text-lg leading-8 max-w-lg">
              Your beauty, our care. Discover beauty services
              designed to make you feel confident and beautiful
              in Virajpet.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/services"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#9c731c] to-[#d2a640] text-[#1c1712] font-medium shadow-[0_10px_30px_-10px_rgba(210,166,64,.7)] hover:brightness-110 transition"
              >
                Explore Services
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+917022356243"
                className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#d2a640]/60 text-[#f0d58a] hover:bg-[#d2a640] hover:text-[#1c1712] transition"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-[#d2a640]/50"
            />

            <div className="sb-arch relative rounded-t-full overflow-hidden aspect-[4/5] shadow-2xl shadow-black/50">
              <PhotoWithFallback
                src={HERO_IMAGE}
                alt="Sheeba's Beauty Care"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-3 sm:-left-8 bottom-12 bg-[#fbf7ef] text-[#1c1712] rounded-2xl px-5 py-4 shadow-xl">
              <p className="sb-display text-2xl font-semibold leading-tight">
                Sheeba's Beauty Care
              </p>

              <p className="text-xs text-stone-500 mt-1">
                Beauty & Make-up Services
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALITIES */}

      <section
        aria-label="Our services"
        className="sb-marquee bg-gradient-to-r from-[#9c731c] via-[#d2a640] to-[#9c731c] text-[#1c1712] overflow-hidden"
      >
        <div className="sb-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {specialities.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-6 pl-6 py-4 sb-display text-xl md:text-2xl font-semibold whitespace-nowrap"
                >
                  {item}

                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rotate-45 bg-[#1c1712]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          <div className="relative order-2 lg:order-1">
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 w-3/4 h-3/4 rounded-[2.5rem] bg-[#f1e4d3]"
            />

            <PhotoWithFallback
              src={ABOUT_IMAGE}
              alt="Beauty care"
              className="relative w-full h-[520px] object-cover rounded-[2.5rem] rounded-br-[8rem] shadow-xl"
            />
          </div>

          <div className="order-1 lg:order-2">
            <Ornament className="mb-6" />

            <h2 className="sb-display text-4xl md:text-5xl font-semibold leading-[1.1]">
              Beauty care that makes you feel special.
            </h2>

            <p className="mt-7 text-stone-600 font-light leading-8">
              Welcome to Sheeba's Beauty Care, your beauty care
              destination in Virajpet. We offer selected beauty
              services to help you look and feel your best.
            </p>

            <p className="mt-4 text-stone-600 font-light leading-8">
              From Skin Tag Removal and Microblading to Nail Art,
              Hydra Facial and Bridal Make-up, discover our
              beauty services in one place.
            </p>

            <Link
              to="/about"
              className="sb-focus group inline-flex items-center gap-2 mt-9 text-[#8d6516] font-medium border-b border-[#b8892b]/50 pb-1 hover:border-[#8d6516] transition"
            >
              Read More
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}

      <section className="py-24 lg:py-28 bg-[#f1e4d3]/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <Heading
            title="Our Beauty Services"
            description="Explore our beauty care and makeup services."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative bg-white rounded-[2rem] p-8 border border-[#e8d9b8] hover:border-[#b8892b]/60 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1c1712]/10 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-[#b8892b]/50 flex items-center justify-center text-[#9c731c] group-hover:bg-[#1c1712] group-hover:text-[#f0d58a] group-hover:border-[#1c1712] transition-colors duration-300">
                  {s.icon}
                </div>

                <h3 className="sb-display text-3xl font-semibold leading-tight mt-6">
                  {s.title}
                </h3>

                <p className="mt-3 text-stone-600 font-light leading-7">
                  {s.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              to="/services"
              className="sb-focus inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#1c1712] text-[#1c1712] hover:bg-[#1c1712] hover:text-[#fbf7ef] transition"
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

          <div className="grid md:grid-cols-3 md:divide-x divide-[#b8892b]/30">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="px-6 lg:px-12 py-8 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#f1e4d3] text-[#8d6516] flex items-center justify-center">
                  {r.icon}
                </div>

                <h3 className="sb-display text-3xl font-semibold leading-tight mt-6">
                  {r.title}
                </h3>

                <p className="text-stone-600 font-light mt-3 leading-7">
                  {r.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDRESS SECTION */}

      <section className="py-24 lg:py-28 bg-[#f1e4d3]/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">

          <Heading
            title="Visit Sheeba's Beauty Care"
            description="We welcome you to visit us at our location in Virajpet."
          />

          <div className="max-w-3xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 border border-[#e8d9b8] shadow-xl shadow-[#1c1712]/5">

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-16 h-16 shrink-0 rounded-full bg-[#f1e4d3] text-[#9c731c] flex items-center justify-center">
                <MapPin size={28} />
              </div>

              <div>
                <h3 className="sb-display text-3xl font-semibold">
                  Our Address
                </h3>

                <address className="not-italic text-stone-600 leading-8 mt-4 font-light">
                  Meera Manna Building
                  <br />
                  Opp. Ganapathy Temple
                  <br />
                  Near Clock Tower Bus Stop
                  <br />
                  Virajpet, South Coorg
                  <br />
                  Karnataka - 571218
                </address>
              </div>
            </div>

            <div className="border-t border-[#e8d9b8] mt-8 pt-8">
              <h3 className="sb-display text-2xl font-semibold">
                Contact Us
              </h3>

              <div className="flex flex-col sm:flex-row flex-wrap gap-5 mt-5">
                <a
                  href="tel:+917022356243"
                  className="sb-focus inline-flex items-center gap-3 text-[#8d6516] hover:text-[#1c1712] transition"
                >
                  <Phone size={19} />
                  7022356243
                </a>

                <a
                  href="tel:+919448648635"
                  className="sb-focus inline-flex items-center gap-3 text-[#8d6516] hover:text-[#1c1712] transition"
                >
                  <Phone size={19} />
                  9448648635
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}

      <section className="relative overflow-hidden bg-[#1c1712] text-[#fbf7ef] py-24 lg:py-32">

        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-[#b8892b]/20 blur-3xl"
        />

        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Ornament className="justify-center mb-8" />

          <h2 className="sb-display text-4xl md:text-6xl font-semibold leading-[1.08]">
            Let's Make You Feel Beautiful
          </h2>

          <p className="mt-6 text-stone-300 font-light leading-8 max-w-xl mx-auto">
            Contact Sheeba's Beauty Care to enquire about
            our services.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <a
              href="tel:+917022356243"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#9c731c] to-[#d2a640] text-[#1c1712] font-medium hover:brightness-110 transition"
            >
              <Phone size={18} />
              7022356243
            </a>

            <Link
              to="/contact"
              className="sb-focus inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#d2a640]/60 text-[#f0d58a] hover:bg-[#d2a640] hover:text-[#1c1712] transition"
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
