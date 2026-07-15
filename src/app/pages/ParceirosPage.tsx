import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Star, ArrowRight, CheckCircle, Building2, Heart, Award,
  Landmark, Percent, FileCheck, TrendingUp, Crown,
} from "lucide-react";

const C = {
  gold:      "#BD9458",
  goldLight: "#D7BF9B",
  navy:      "#114D5B",
  navyDark:  "#0C3640",
  teal:      "#735030",
  bg:        "#0A1518",
  surface:   "#0F2830",
  text:      "#F9F9DD",
  textMuted: "#A8BDB0",
  border:    "rgba(189,148,88,0.18)",
} as const;

const SERIF = "'Bestigia', Georgia, serif";

const PARCEIROS = [
  { name:"PetVida Lafaiete",  initials:"PV", tipo:"Clínica Veterinária",  desc:"Oferece consultas com desconto para animais resgatados pela ALPA.",         cor: C.teal,  tier:"ouro"   },
  { name:"Agro Ração MG",     initials:"AR", tipo:"Nutrição Animal",      desc:"Fornece 200kg de ração mensal para os animais sob cuidado da ALPA.",          cor: "#B8953E", tier:"ouro"  },
  { name:"Prefeitura C. Lafaiete", initials:"PL", tipo:"Poder Público",   desc:"Apoio institucional, cessão de espaço e campanhas de castração.",            cor: C.navy,  tier:"ouro"   },
  { name:"Vet Solidário",     initials:"VS", tipo:"Medicina Veterinária", desc:"Voluntariado veterinário — castração gratuita para casos sociais.",           cor: "#5B3A8C", tier:"prata" },
  { name:"AniMed",            initials:"AM", tipo:"Farmácia Veterinária", desc:"Desconto de 40% em medicamentos para animais em tratamento.",                 cor: C.teal,  tier:"prata"  },
  { name:"Canil São Bento",   initials:"CS", tipo:"Abrigo Parceiro",      desc:"Parceria para acolhimento temporário de cães de grande porte.",               cor: "#6B4A2C", tier:"prata" },
  { name:"Patas do Sul",      initials:"PS", tipo:"ONG Parceira",         desc:"Colaboração em feiras de adoção regionais e transporte de animais.",          cor: "#2E6472", tier:"bronze" },
  { name:"Rádio Lafaiete FM", initials:"RL", tipo:"Mídia Parceira",       desc:"Divulgação semanal de animais disponíveis para adoção.",                     cor: "#7C3A1E", tier:"bronze" },
];

const TIER_INFO = {
  ouro:   { label: "Parceiro Ouro",   color: C.gold,      icon: <Crown className="w-3.5 h-3.5" /> },
  prata:  { label: "Parceiro Prata",  color: "#C7CDD6",   icon: <Award className="w-3.5 h-3.5" /> },
  bronze: { label: "Parceiro Bronze", color: "#B08D57",   icon: <Award className="w-3.5 h-3.5" /> },
} as const;

const BENEFICIOS = [
  "Visibilidade da marca em eventos da ALPA",
  "Certificado de parceria institucional",
  "Divulgação nas redes sociais (8k+ seguidores)",
  "Menção no site e materiais impressos",
  "Relatório de impacto semestral",
  "Participação no conselho consultivo",
];

const CNPJ_PASSOS = [
  { n: "01", title: "Escolha o valor", desc: "Sua empresa define uma contribuição mensal ou anual fixa, de acordo com o orçamento disponível." },
  { n: "02", title: "Emissão de nota", desc: "A ALPA emite recibo de doação, válido para fins de responsabilidade social e marketing institucional." },
  { n: "03", title: "Selo de parceiro", desc: "Sua empresa recebe o selo 'CNPJ Solidário' para uso em materiais de comunicação e vitrine." },
  { n: "04", title: "Relatório de impacto", desc: "Você recebe relatórios periódicos mostrando exatamente o que sua contribuição viabilizou." },
];

const CNPJ_TIERS = [
  { nome: "Bronze", valor: "R$ 200/mês", beneficios: ["Selo digital de parceiro", "Menção na página de parceiros"] },
  { nome: "Prata",  valor: "R$ 500/mês", beneficios: ["Tudo do Bronze", "Logo em destaque no site", "Post mensal nas redes sociais"] },
  { nome: "Ouro",   valor: "R$ 1.000/mês", beneficios: ["Tudo do Prata", "Presença em eventos da ALPA", "Relatório de impacto personalizado"] },
];

export default function ParceirosPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ empresa:"", nome:"", email:"", telefone:"", tipo:"" });
  const [ok, setOk] = useState(false);

  const destaques = PARCEIROS.filter(p => p.tier === "ouro");
  const demais = PARCEIROS.filter(p => p.tier !== "ouro");

  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4 text-center" style={{ background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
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

      {/* Parceiros em destaque (Ouro) */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-10">
            <Crown className="w-5 h-5" style={{ color: C.gold }} />
            <h2 className="text-3xl font-bold text-center" style={{ fontFamily: SERIF, color: C.text }}>Parceiros em destaque</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {destaques.map((p) => (
              <div key={p.name} className="relative p-7 rounded-3xl border-2 transition-all duration-200 hover:scale-[1.02]"
                style={{ background: `linear-gradient(160deg, ${C.navy} 0%, ${C.navyDark} 100%)`, borderColor: C.gold }}>
                <span className="absolute -top-3 left-6 flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide"
                  style={{ background: C.gold, color: C.navy }}>
                  <Crown className="w-3 h-3" /> Ouro
                </span>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg mb-4 mt-2"
                  style={{ background: p.cor, color: "#fff" }}>{p.initials}</div>
                <div className="font-bold text-lg mb-1" style={{ color: C.text }}>{p.name}</div>
                <div className="text-xs font-semibold mb-3" style={{ color: C.gold }}>{p.tipo}</div>
                <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-center mb-8" style={{ fontFamily: SERIF, color: C.text }}>Todos os nossos parceiros</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {demais.map((p) => {
              const tier = TIER_INFO[p.tier as keyof typeof TIER_INFO];
              return (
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
                  <p className="text-xs leading-relaxed mb-3" style={{ color: C.textMuted }}>{p.desc}</p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: "rgba(255,255,255,0.06)", color: tier.color }}>
                    {tier.icon} {tier.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programa CNPJ Solidário */}
      <section className="py-16 px-4" style={{ background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 100%)` }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.15)", color: C.goldLight }}>
              <Landmark className="w-3 h-3" /> Para Empresas
            </div>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Programa <em style={{ color: C.gold }}>CNPJ Solidário</em>
            </h2>
            <p className="max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(249,249,221,0.75)" }}>
              Sua empresa direciona uma contribuição fixa mensal via CNPJ e vira parceira oficial da ALPA — com contrapartidas de
              visibilidade, responsabilidade social comprovada e relatórios de impacto.
            </p>
          </div>

          {/* Como funciona */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {CNPJ_PASSOS.map((p) => (
              <div key={p.n} className="p-5 rounded-2xl border" style={{ background: "rgba(255,255,255,0.05)", borderColor: "rgba(189,148,88,0.2)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm mb-3"
                  style={{ background: C.gold, color: C.navy }}>{p.n}</div>
                <h4 className="font-bold mb-1.5" style={{ color: C.text }}>{p.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(249,249,221,0.65)" }}>{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Tiers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CNPJ_TIERS.map((t) => (
              <div key={t.nome} className="p-7 rounded-3xl border flex flex-col"
                style={{ background: t.nome === "Ouro" ? "rgba(189,148,88,0.12)" : "rgba(255,255,255,0.04)", borderColor: t.nome === "Ouro" ? C.gold : "rgba(189,148,88,0.2)" }}>
                <div className="flex items-center gap-2 mb-1">
                  <Percent className="w-4 h-4" style={{ color: C.gold }} />
                  <span className="text-xs font-bold uppercase tracking-wide" style={{ color: C.gold }}>{t.nome}</span>
                </div>
                <div className="text-2xl font-black mb-4" style={{ color: C.text, fontFamily: SERIF }}>{t.valor}</div>
                <ul className="flex flex-col gap-2 mb-6 flex-1">
                  {t.beneficios.map(b => (
                    <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "rgba(249,249,221,0.8)" }}>
                      <FileCheck className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: C.gold }} /> {b}
                    </li>
                  ))}
                </ul>
                <button onClick={() => document.getElementById("form-parceiro")?.scrollIntoView({ behavior: "smooth" })}
                  className="w-full py-2.5 rounded-full font-bold text-sm transition-all hover:scale-105"
                  style={{ background: t.nome === "Ouro" ? C.gold : "transparent", color: t.nome === "Ouro" ? C.navy : C.gold, border: t.nome === "Ouro" ? "none" : `1px solid ${C.gold}` }}>
                  Quero esse plano
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que ser parceiro + formulário */}
      <section id="form-parceiro" className="py-16 px-4 scroll-mt-20" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
                style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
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
              <div className="flex items-center gap-2 mt-8 p-4 rounded-2xl" style={{ background: "rgba(189,148,88,0.08)", border: `1px solid ${C.border}` }}>
                <TrendingUp className="w-5 h-5 flex-shrink-0" style={{ color: C.gold }} />
                <p className="text-xs" style={{ color: C.textMuted }}>
                  Empresas parceiras têm em média <strong style={{ color: C.gold }}>+18% de menções espontâneas</strong> em pesquisas locais de reputação.
                </p>
              </div>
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
                      <option>CNPJ Solidário — Bronze</option>
                      <option>CNPJ Solidário — Prata</option>
                      <option>CNPJ Solidário — Ouro</option>
                      <option>Doação de produtos ou serviços</option>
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
          <button onClick={() => navigate("/doacoes")} className="px-7 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
            style={{ background: C.gold, color: C.navy }}>Fazer uma doação</button>
          <button onClick={() => navigate("/doacoes")} className="px-7 py-3 rounded-full font-bold text-sm border-2 transition-all hover:scale-105"
            style={{ borderColor: C.gold, color: C.gold }}>Apadrinhar um animal</button>
        </div>
      </section>
    </>
  );
}
