import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { Heart, PawPrint, Menu, X, Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";

const C = {
  gold:      "#D5B670",
  goldLight: "#E8D4A0",
  navy:      "#14283A",
  navyDark:  "#0B1A26",
  teal:      "#244E57",
  text:      "#F0E6CC",
  textMuted: "#9BADB8",
  border:    "rgba(213,182,112,0.18)",
} as const;

const BODY_FONT  = "'Inter', sans-serif";
const SERIF_FONT = "'Playfair Display', Georgia, serif";

const NAV_ITEMS = [
  { label: "Adoção",         to: "/adocao"       },
  { label: "Voluntariado",   to: "/voluntariado"  },
  { label: "Resgates",       to: "/resgates"      },
  { label: "Parceiros",      to: "/parceiros"     },
  { label: "Transparência",  to: "/transparencia" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: BODY_FONT }}>

      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{ background: "rgba(11,26,38,0.92)", borderColor: C.border }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: C.gold }}
              >
                <PawPrint className="w-5 h-5" style={{ color: C.navy }} />
              </div>
              <div className="leading-none">
                <div className="text-base font-extrabold tracking-tight" style={{ color: C.gold, fontFamily: SERIF_FONT }}>
                  ALPA
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: C.textMuted }}>
                  Proteção aos Animais
                </div>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {NAV_ITEMS.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="text-sm font-medium transition-colors"
                  style={({ isActive }) => ({
                    color: isActive ? C.gold : C.textMuted,
                    borderBottom: isActive ? `2px solid ${C.gold}` : "2px solid transparent",
                    paddingBottom: "2px",
                  })}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Donate CTA */}
            <div className="hidden md:block">
              <button
                className="px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95"
                style={{ background: C.gold, color: C.navy }}
              >
                <span className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4" />
                  Doe Agora
                </span>
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{ background: menuOpen ? "rgba(213,182,112,0.1)" : "transparent" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen
                ? <X    className="w-5 h-5" style={{ color: C.gold }} />
                : <Menu className="w-5 h-5" style={{ color: C.gold }} />
              }
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden border-t px-4 py-4 flex flex-col gap-1"
            style={{ background: C.navyDark, borderColor: C.border }}
          >
            {NAV_ITEMS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium py-3 px-2 rounded-lg transition-colors border-b"
                style={({ isActive }) => ({
                  color: isActive ? C.gold : C.text,
                  background: isActive ? "rgba(213,182,112,0.08)" : "transparent",
                  borderColor: C.border,
                })}
              >
                {label}
              </NavLink>
            ))}
            <button
              className="mt-3 px-5 py-2.5 rounded-full text-sm font-bold flex items-center justify-center gap-2"
              style={{ background: C.gold, color: C.navy }}
            >
              <Heart className="w-4 h-4" />
              Doe Agora
            </button>
          </div>
        )}
      </header>

      {/* ── PAGE CONTENT ── */}
      <main>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer style={{ background: C.navyDark }}>
        <div style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: C.gold }}>
                    <PawPrint className="w-5 h-5" style={{ color: C.navy }} />
                  </div>
                  <div>
                    <div className="font-extrabold leading-none" style={{ fontFamily: SERIF_FONT, color: C.text }}>ALPA</div>
                    <div className="text-[10px] uppercase tracking-widest" style={{ color: C.textMuted }}>Proteção aos Animais</div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(155,173,184,0.55)" }}>
                  Fundada em 2012, dedicada ao resgate, cuidado e adoção responsável em Conselheiro Lafaiete/MG.
                </p>
                <div className="flex gap-3">
                  {[<Instagram className="w-4 h-4"/>, <Facebook className="w-4 h-4"/>, <Youtube className="w-4 h-4"/>].map((icon, i) => (
                    <button key={i} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: "rgba(213,182,112,0.1)", color: C.gold }}>
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="font-bold mb-4 text-xs uppercase tracking-wider" style={{ color: C.gold }}>Páginas</h5>
                <ul className="flex flex-col gap-2.5">
                  {NAV_ITEMS.map(({ label, to }) => (
                    <li key={to}>
                      <NavLink to={to} className="text-sm transition-colors"
                        style={({ isActive }) => ({ color: isActive ? C.goldLight : "rgba(155,173,184,0.55)" })}>
                        {label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-bold mb-4 text-xs uppercase tracking-wider" style={{ color: C.gold }}>Contato</h5>
                <ul className="flex flex-col gap-3">
                  {[
                    { icon: <MapPin className="w-4 h-4"/>, text: "Rua da Igualdade, 320 — Conselheiro Lafaiete/MG" },
                    { icon: <Phone  className="w-4 h-4"/>, text: "(31) 3762-0001" },
                    { icon: <Mail   className="w-4 h-4"/>, text: "contato@alpalafaiete.org.br" },
                  ].map(({ icon, text }) => (
                    <li key={text} className="flex items-start gap-2.5">
                      <span style={{ color: C.gold }} className="flex-shrink-0 mt-0.5">{icon}</span>
                      <span className="text-sm" style={{ color: "rgba(155,173,184,0.55)" }}>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-bold mb-4 text-xs uppercase tracking-wider" style={{ color: C.gold }}>Emergência 24h</h5>
                <div className="rounded-2xl p-4 flex flex-col gap-2 mb-3"
                  style={{ background: "rgba(224,82,82,0.12)", border: "1px solid rgba(224,82,82,0.28)" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full animate-pulse bg-red-400" />
                    <span className="text-xs font-bold text-red-300 uppercase tracking-wide">Linha 24h</span>
                  </div>
                  <div className="text-white font-extrabold text-xl">(31) 99999-0000</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.border}` }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs" style={{ color: "rgba(155,173,184,0.35)" }}>
              © 2025 ALPA – Associação Lafaietense de Proteção aos Animais · CNPJ 12.345.678/0001-90
            </p>
            <div className="flex gap-5">
              {["Política de Privacidade", "Termos de Uso"].map((t) => (
                <a key={t} href="#" className="text-xs" style={{ color: "rgba(155,173,184,0.35)" }}>{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
