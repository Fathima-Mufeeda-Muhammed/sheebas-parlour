import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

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

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Bridal", path: "/bridal" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`sb-body sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#2a1220]/90 backdrop-blur-md border-[#e7c777]/30 shadow-lg shadow-black/30"
          : "bg-[#2a1220] border-transparent"
      }`}
    >
      <style>{STYLES}</style>

      {/* gold hairline on top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#f5c6cf] via-[#e7c777] to-[#f5c6cf]"
      />

      <nav className="max-w-7xl mx-auto px-5 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-[72px]" : "h-[86px]"
          }`}
        >
          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="sb-focus flex items-center gap-3 min-w-0"
          >
            <img
              src={logo}
              alt="Sheeba's Beauty Care"
              className={`object-contain shrink-0 rounded-full bg-white p-1 border border-[#e7c777]/70 shadow-sm transition-all duration-300 ${
                scrolled ? "w-12 h-12 md:w-14 md:h-14" : "w-14 h-14 md:w-16 md:h-16"
              }`}
            />
            <div className="min-w-0">
              <span className="sb-display block text-2xl md:text-3xl font-semibold leading-none text-[#fffaf6]">
                Sheeba's
              </span>
              <span className="sb-gold-text sb-display italic block text-base md:text-lg font-semibold leading-tight mt-0.5">
                Beauty Care
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `sb-focus group relative px-4 py-2 rounded-full text-[15px] transition-all duration-300 ${
                    isActive
                      ? "bg-[#e7c777]/15 text-[#f6e3a8] font-medium"
                      : "text-[#ecd9d9] hover:bg-white/10 hover:text-[#f6e3a8]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1.5 h-1.5 rotate-45 bg-[#c9a050] transition-all duration-300 ${
                        isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <a
              href="tel:+917022356243"
              className="sb-focus ml-4 inline-flex items-center gap-2 bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] px-6 py-3 rounded-full text-sm font-medium shadow-[0_10px_28px_-10px_rgba(201,160,80,.9)] hover:-translate-y-0.5 hover:brightness-105 transition"
            >
              <Phone size={16} />
              <span>Book now</span>
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="sb-focus lg:hidden w-11 h-11 rounded-full bg-white/5 border border-[#e7c777]/60 text-[#f6e3a8] flex items-center justify-center hover:bg-[#e7c777] hover:text-[#2a1220] hover:border-[#e7c777] transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-[560px] opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-[#e7c777]/50 pt-4">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `sb-focus sb-display text-2xl font-semibold px-4 py-2.5 rounded-2xl transition ${
                      isActive
                        ? "bg-[#e7c777]/15 text-[#f6e3a8]"
                        : "text-[#fffaf6] hover:bg-white/10 hover:text-[#f6e3a8]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <a
                href="tel:+917022356243"
                onClick={() => setMenuOpen(false)}
                className="sb-focus mt-3 flex items-center justify-center gap-2 bg-gradient-to-r from-[#b98a2e] via-[#e7c777] to-[#c9a050] text-[#2a1220] font-medium py-3.5 rounded-full shadow-[0_10px_28px_-10px_rgba(201,160,80,.9)]"
              >
                <Phone size={17} />
                Book appointment
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
