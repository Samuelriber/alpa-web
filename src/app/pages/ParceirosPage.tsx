import { useState } from "react";
import { Star, ArrowRight, CheckCircle, Building2, Heart } from "lucide-react";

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

const PARCEIROS = [
  { name:"PetVida Lafaiete",  initials:"PV", tipo:"Clínica Veterinária",  desc:"Oferece consultas com desconto para animais resgatados pela ALPA.",         cor: C.teal },
  { name:"Vet Solidário",     initials:"VS", tipo:"Medicina Veterinária", desc:"Voluntariado veterinário — castração gratuita para casos sociais.",           cor: "#5B3A8C" },
  { name:"Agro Ração MG",     initials:"AR", tipo:"Nutrição Animal",      desc:"Fornece 200kg de ração mensal para o abrigo da ALPA.",                        cor: "#B8953E" },
  { name:"AniMed",            initials:"AM", tipo:"Farmácia Veterinária", desc:"Desconto de 40% em medicamentos para animais em tratamento.",                 cor: C.teal },
  { name:"Canil São Bento",   initials:"CS", tipo:"Abrigo Parceiro",      desc:"Parceria para acolhimento temporário de cães de grande porte.",               cor: "#6B4A2C" },
  { name:"Patas do Sul",      initials:"PS", tipo:"ONG Parceira",         desc:"Colaboração em feiras de adoção regionais e transporte de animais.",          cor: "#2E6472" },
  { name:"Prefeitura C. Lafaiete", initials:"PL", tipo:"Poder Público",   desc:"Apoio institucional, cessão de espaço e campanhas de castração.",            cor: C.navy },
  { name:"Rádio Lafaiete FM", initials:"RL", tipo:"Mídia Parceira",       desc:"Divulgação semanal de animais disponíveis para adoção.",                     cor: "#7C3A1E" },
];

const BENEFICIOS = [
  "Visibilidade da marca em eventos da ALPA",
  "Certificado de parceria institucional",
  "Divulgação nas redes sociais (8k+ seguidores)",
  "Menção no site e materiais impressos",
  "Relatório de impacto semestral",
  "Participação no conselho consultivo",
];

export default function ParceirosPage() {
  const [form, setForm] = useState({ empresa:"", nome:"", email:"", telefone:"", tipo:"" });
  const [ok, setOk] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4 text-center" style={{ background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(213,182,112,0.12)", color: C.gold }}>
            <Star className="w-3 h-3" /> Parceiros e Apoiadores
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
            Juntos por uma causa <em style={{ color: C.gold }}>maior</em>
          </h1>
          <p className="text-lg" style={{ color: C.textMuted }}>
            Empresas e organizações que acreditam que toda vida importa. Faça parte dessa rede.
          </p>
        </div>
      </section>

      {/* Grid de parceiros */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: SERIF, color: C.text }}>Nossos parceiros ativos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARCEIROS.map((p) => (
              <div key={p.name} className="p-5 rounded-2xl border transition-all duration-200 group cursor-pointer"
                style={{ background: C.navy, borderColor: C.border }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = C.border)}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-110 flex-shrink-0"
                    style={{ background: p.cor, color: C.goldLight }}>{p.initials}</div>
                  <div>
                    <div className="font-bold text-sm" style={{ color: C.text }}>{p.name}</div>
                    <div className="text-xs" style={{ color: C.gold }}>{p.tipo}</div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: C.textMuted }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que ser parceiro */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
                style={{ background: "rgba(213,182,112,0.12)", color: C.gold }}>
                <Building2 className="w-3 h-3" /> Para Empresas
              </div>
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: SERIF, color: C.text }}>Por que ser parceiro da ALPA?</h2>
              <p className="mb-8 leading-relaxed" style={{ color: C.textMuted }}>
                Associar sua marca a uma causa de proteção animal fortalece a responsabilidade social da sua empresa e
                conecta você a uma comunidade engajada em Conselheiro Lafaiete.
              </p>
              <ul className="flex flex-col gap-3">
                {BENEFICIOS.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: C.gold }} />
                    <span className="text-sm" style={{ color: C.text }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Formulário */}
            <div className="p-8 rounded-3xl border" style={{ background: C.navy, borderColor: C.border }}>
              <h3 className="text-xl font-bold mb-6" style={{ fontFamily: SERIF, color: C.text }}>Quero ser parceiro</h3>
              {ok ? (
                <div className="text-center py-10">
                  <CheckCircle className="w-14 h-14 mx-auto mb-3" style={{ color: C.gold }} />
                  <p className="font-bold" style={{ color: C.text }}>Proposta recebida!</p>
                  <p className="text-sm mt-1" style={{ color: C.textMuted }}>Entraremos em contato em até 3 dias úteis.</p>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setOk(true); }} className="flex flex-col gap-4">
                  {[
                    { label:"Nome da empresa", key:"empresa",  type:"text",  ph:"Razão Social ou nome fantasia" },
                    { label:"Seu nome",         key:"nome",     type:"text",  ph:"Nome completo do responsável" },
                    { label:"E-mail",           key:"email",    type:"email", ph:"contato@suaempresa.com.br" },
                    { label:"Telefone",         key:"telefone", type:"tel",   ph:"(31) 99999-0000" },
                  ].map(({ label, key, type, ph }) => (
                    <div key={key}>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>{label}</label>
                      <input required={key !== "telefone"} type={type} placeholder={ph}
                        className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                        style={{ background: C.surface, borderColor: C.border, color: C.text }}
                        value={form[key as keyof typeof form]}
                        onChange={e => setForm({ ...form, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>Tipo de parceria desejada</label>
                    <select className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                      style={{ background: C.surface, borderColor: C.border, color: C.text }}
                      value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                      <option value="">Selecione</option>
                      <option>Doação de produtos ou serviços</option>
                      <option>Patrocínio financeiro</option>
                      <option>Parceria veterinária</option>
                      <option>Mídia e divulgação</option>
                      <option>Outro</option>
                    </select>
                  </div>
                  <button type="submit" className="mt-2 w-full py-3.5 rounded-full font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90"
                    style={{ background: C.gold, color: C.navy }}>
                    Enviar proposta <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center" style={{ background: C.bg }}>
        <Heart className="w-10 h-10 mx-auto mb-4" style={{ color: C.gold }} />
        <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: SERIF, color: C.text }}>Pessoa física também pode ajudar</h2>
        <p className="max-w-md mx-auto mb-6" style={{ color: C.textMuted }}>
          Você não precisa ser empresa para contribuir. Doe, apadrinhe ou seja voluntário.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="px-7 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
            style={{ background: C.gold, color: C.navy }}>Fazer uma doação</button>
          <button className="px-7 py-3 rounded-full font-bold text-sm border-2 transition-all hover:scale-105"
            style={{ borderColor: C.gold, color: C.gold }}>Apadrinhar um animal</button>
        </div>
      </section>
    </>
  );
}
