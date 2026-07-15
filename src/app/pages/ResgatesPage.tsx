import { useState } from "react";
import { AlertTriangle, Phone, MapPin, Clock, CheckCircle, Zap, Shield } from "lucide-react";

const C = {
  gold:      "#D5B670",
  goldLight: "#E8D4A0",
  navy:      "#14283A",
  navyDark:  "#0B1A26",
  teal:      "#244E57",
  bg:        "#0E0E10",
  surface:   "#131C28",
  text:      "#F0E6CC",
  textMuted: "#9BADB8",
  border:    "rgba(213,182,112,0.18)",
} as const;

const SERIF = "'Playfair Display', Georgia, serif";

const STEPS = [
  { n:"01", title:"Registre o ocorrido",    desc:"Descreva o animal, localização e situação. Fotos ajudam muito." },
  { n:"02", title:"Nossa equipe analisa",   desc:"Em até 30 minutos uma equipe avalia a urgência do caso." },
  { n:"03", title:"Resgate em ação",        desc:"Voluntários treinados partem para o local com equipamentos." },
  { n:"04", title:"Cuidados veterinários",  desc:"O animal é levado ao nosso parceiro veterinário para avaliação." },
  { n:"05", title:"Reabilitação e adoção",  desc:"Após recuperado, o animal entra no nosso programa de adoção." },
];

const RECENTES = [
  { data:"02/06/2025", local:"Rua das Flores, 120",  situacao:"Atropelamento — Recuperado ✓", status:"resolvido" },
  { data:"01/06/2025", local:"Av. Brasil, 500",       situacao:"Abandono em via pública",      status:"em_cuidado" },
  { data:"31/05/2025", local:"Bairro São Dimas",      situacao:"Maus-tratos denunciados",      status:"investigando" },
  { data:"30/05/2025", local:"Pça. Tiradentes",       situacao:"Filhotes abandonados — 4 un.", status:"resolvido" },
];

const statusStyle: Record<string, { bg: string; text: string; label: string }> = {
  resolvido:    { bg: "rgba(36,78,87,0.3)",     text: C.goldLight, label: "Resolvido" },
  em_cuidado:   { bg: "rgba(213,182,112,0.12)", text: C.gold,      label: "Em cuidado" },
  investigando: { bg: "rgba(224,82,82,0.15)",   text: "#F87171",   label: "Investigando" },
};

export default function ResgatesPage() {
  const [denunciaForm, setDenunciaForm] = useState({ local:"", descricao:"", contato:"" });
  const [denunciaOk, setDenunciaOk] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4" style={{ background: `linear-gradient(180deg, #3B0808 0%, ${C.navyDark} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
              style={{ background: "rgba(224,82,82,0.15)", color: "#F87171" }}>
              <Zap className="w-3 h-3" /> Ação Urgente
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
              Resgates &<br /><em style={{ color: "#F87171" }}>Emergências</em>
            </h1>
            <p className="text-lg mb-8 max-w-lg" style={{ color: C.textMuted }}>
              Nossa equipe atua 24h em Conselheiro Lafaiete e região. Cada minuto importa.
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="tel:3199999000"
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105 hover:shadow-xl"
                style={{ background: "#DC2626", color: "#ffffff" }}>
                <Phone className="w-4 h-4" /> (31) 99999-0000 — Emergência
              </a>
            </div>
          </div>

          {/* Card emergência */}
          <div className="rounded-3xl p-8 min-w-72 w-full max-w-sm"
            style={{ background: "rgba(220,38,38,0.1)", border: "1px solid rgba(220,38,38,0.3)" }}>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2 h-2 rounded-full animate-pulse bg-red-400" />
              <span className="text-xs font-bold text-red-300 uppercase tracking-wide">Linha 24 horas</span>
            </div>
            <div className="text-white font-extrabold text-3xl mb-1">(31) 99999-0000</div>
            <p className="text-sm mb-6" style={{ color: "rgba(252,165,165,0.65)" }}>
              Atropelamentos, maus-tratos e resgates urgentes
            </p>
            <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "rgba(213,182,112,0.08)", border: `1px solid ${C.border}` }}>
              <Shield className="w-4 h-4 flex-shrink-0" style={{ color: C.gold }} />
              <span className="text-xs" style={{ color: C.textMuted }}>Denúncia anônima: <strong style={{ color: C.gold }}>(31) 99998-0000</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: SERIF, color: C.text }}>Como funciona nosso resgate</h2>
          <div className="flex flex-col gap-4 max-w-3xl mx-auto">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex gap-5 items-start p-5 rounded-2xl border" style={{ background: C.navy, borderColor: C.border }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-sm"
                  style={{ background: i < 2 ? C.gold : C.teal, color: i < 2 ? C.navy : C.goldLight }}>
                  {s.n}
                </div>
                <div>
                  <h3 className="font-bold mb-1" style={{ color: C.text }}>{s.title}</h3>
                  <p className="text-sm" style={{ color: C.textMuted }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de denúncia */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
            style={{ background: "rgba(224,82,82,0.15)", color: "#F87171" }}>
            <AlertTriangle className="w-3 h-3" /> Denúncia Online
          </div>
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: SERIF, color: C.text }}>Fazer uma denúncia</h2>
          <p className="mb-8" style={{ color: C.textMuted }}>Pode ser anônima. Todas as denúncias são investigadas.</p>

          {denunciaOk ? (
            <div className="text-center py-16">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: C.gold }} />
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: SERIF, color: C.text }}>Denúncia registrada!</h3>
              <p style={{ color: C.textMuted }}>Nossa equipe analisará e entrará em ação. Obrigado por agir.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDenunciaOk(true); }}
              className="flex flex-col gap-4 p-8 rounded-3xl border"
              style={{ background: C.navy, borderColor: C.border }}>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>
                  <MapPin className="w-3.5 h-3.5 inline mr-1" />Localização do animal
                </label>
                <input required type="text" placeholder="Rua, número, bairro ou ponto de referência"
                  className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                  style={{ background: C.surface, borderColor: C.border, color: C.text }}
                  value={denunciaForm.local} onChange={e => setDenunciaForm({ ...denunciaForm, local: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>
                  <AlertTriangle className="w-3.5 h-3.5 inline mr-1" />Descrição da situação
                </label>
                <textarea required rows={4} placeholder="Descreva o que está acontecendo com o animal..."
                  className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm resize-none"
                  style={{ background: C.surface, borderColor: C.border, color: C.text }}
                  value={denunciaForm.descricao} onChange={e => setDenunciaForm({ ...denunciaForm, descricao: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>
                  <Phone className="w-3.5 h-3.5 inline mr-1" />Seu contato (opcional — denúncia pode ser anônima)
                </label>
                <input type="tel" placeholder="(31) 99999-0000"
                  className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                  style={{ background: C.surface, borderColor: C.border, color: C.text }}
                  value={denunciaForm.contato} onChange={e => setDenunciaForm({ ...denunciaForm, contato: e.target.value })} />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "rgba(213,182,112,0.06)", border: `1px solid ${C.border}` }}>
                <Clock className="w-4 h-4 flex-shrink-0" style={{ color: C.gold }} />
                <p className="text-xs" style={{ color: C.textMuted }}>Nossa equipe analisa todas as denúncias em até 2 horas.</p>
              </div>
              <button type="submit" className="w-full py-3.5 rounded-full font-bold transition-all hover:opacity-90 active:scale-95"
                style={{ background: "#DC2626", color: "#ffffff" }}>
                <span className="flex items-center justify-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> Enviar Denúncia
                </span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Histórico */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: SERIF, color: C.text }}>Resgates recentes</h2>
          <div className="flex flex-col gap-3">
            {RECENTES.map((r) => (
              <div key={r.data + r.local} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-2xl border"
                style={{ background: C.navy, borderColor: C.border }}>
                <div className="text-xs font-mono" style={{ color: C.textMuted, minWidth: 90 }}>{r.data}</div>
                <div className="flex items-center gap-1.5 text-sm flex-1" style={{ color: C.textMuted }}>
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: C.gold }} />
                  {r.local}
                </div>
                <div className="text-sm flex-1" style={{ color: C.text }}>{r.situacao}</div>
                <span className="px-3 py-1 rounded-full text-xs font-bold self-start sm:self-auto"
                  style={{ background: statusStyle[r.status].bg, color: statusStyle[r.status].text }}>
                  {statusStyle[r.status].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
