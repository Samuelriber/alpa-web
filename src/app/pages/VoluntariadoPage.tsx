import { useState } from "react";
import { HandHeart, Users, Utensils, Heart, Camera, Car, Stethoscope, CheckCircle, Home } from "lucide-react";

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

const AREAS = [
  { icon: <Users      className="w-6 h-6" />, title: "Cuidados diretos",    desc: "Banho, tosa, passeios, socialização e cuidados pós-cirúrgicos.", color: C.teal },
  { icon: <Car        className="w-6 h-6" />, title: "Transporte",          desc: "Levar animais a consultas, resgates e feiras de adoção.", color: "#5B3A8C" },
  { icon: <Utensils   className="w-6 h-6" />, title: "Alimentação",         desc: "Preparar e distribuir alimentos para os animais em lares temporários.", color: "#B8953E" },
  { icon: <Camera     className="w-6 h-6" />, title: "Comunicação",         desc: "Fotografia, redes sociais, design e captação de histórias.", color: "#2E6472" },
  { icon: <Stethoscope className="w-6 h-6" />, title: "Saúde Animal",       desc: "Auxiliar veterinários, aplicação de remédios e curativos.", color: "#6B4A2C" },
  { icon: <Home       className="w-6 h-6" />, title: "Lar Temporário",      desc: "Acolha um animal resgatado em sua casa até que ele seja adotado. Não temos abrigo próprio — essa é a nossa base.", color: C.navy },
];

const DEPOIMENTOS = [
  { nome: "Carla M.", tempo: "Voluntária há 3 anos", texto: "Ser voluntária da ALPA mudou minha vida. Ver um animal resgatado encontrar um lar é indescritível." },
  { nome: "João P.",  tempo: "Voluntário há 1 ano",  texto: "Comecei fazendo transporte nos fins de semana e hoje faço parte do time de eventos. Recomendo!" },
  { nome: "Ana R.",   tempo: "Voluntária há 5 anos", texto: "A ALPA é uma família. Cada animal tem uma história, e ajudamos a reescrever o final dela." },
];

export default function VoluntariadoPage() {
  const [form, setForm] = useState({ name:"", email:"", phone:"", area:"", msg:"" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4 text-center" style={{ background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
            <HandHeart className="w-3 h-3" /> Voluntariado
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
            Faça parte da nossa <em style={{ color: C.gold }}>missão</em>
          </h1>
          <p className="text-lg" style={{ color: C.textMuted }}>
            Com poucas horas por semana você pode transformar a vida de um animal — e a sua própria.
          </p>
          <div className="flex justify-center gap-10 mt-10">
            {[{ v:"180+", l:"Voluntários ativos" }, { v:"12h/mês", l:"Média de dedicação" }, { v:"820+", l:"Animais ajudados" }].map(s => (
              <div key={s.l}>
                <div className="text-2xl font-extrabold" style={{ color: C.gold }}>{s.v}</div>
                <div className="text-xs mt-0.5" style={{ color: C.textMuted }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Áreas de atuação */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: SERIF, color: C.text }}>Áreas de atuação</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {AREAS.map((a) => (
              <div key={a.title} className="p-6 rounded-2xl border transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
                style={{ background: C.navy, borderColor: C.border }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = C.border)}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: a.color, color: C.goldLight }}>{a.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: C.text }}>{a.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: SERIF, color: C.text }}>O que dizem nossos voluntários</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEPOIMENTOS.map((d) => (
              <div key={d.nome} className="p-6 rounded-2xl border" style={{ background: C.navy, borderColor: C.border }}>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: C.textMuted }}>"{d.texto}"</p>
                <div>
                  <div className="font-bold text-sm" style={{ color: C.text }}>{d.nome}</div>
                  <div className="text-xs" style={{ color: C.gold }}>{d.tempo}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3" style={{ fontFamily: SERIF, color: C.text }}>Cadastre-se como voluntário</h2>
          <p className="text-center mb-10" style={{ color: C.textMuted }}>Nossa equipe entrará em contato em até 48h.</p>

          {submitted ? (
            <div className="text-center py-16">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: C.gold }} />
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: SERIF, color: C.text }}>Cadastro recebido!</h3>
              <p style={{ color: C.textMuted }}>Bem-vindo(a) à família de voluntários da ALPA.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-8 rounded-3xl border"
              style={{ background: C.navy, borderColor: C.border }}>
              {[
                { label:"Nome completo", key:"name",  type:"text",  ph:"Seu nome" },
                { label:"E-mail",        key:"email", type:"email", ph:"seuemail@exemplo.com" },
                { label:"Telefone",      key:"phone", type:"tel",   ph:"(31) 99999-0000" },
              ].map(({ label, key, type, ph }) => (
                <div key={key}>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>{label}</label>
                  <input type={type} required={key !== "phone"} placeholder={ph}
                    className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                    style={{ background: C.surface, borderColor: C.border, color: C.text }}
                    value={form[key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    onFocus={e => ((e.target as HTMLInputElement).style.borderColor = C.gold)}
                    onBlur={e =>  ((e.target as HTMLInputElement).style.borderColor = C.border)} />
                </div>
              ))}
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>Área de interesse</label>
                <select className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                  style={{ background: C.surface, borderColor: C.border, color: C.text }}
                  value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}>
                  <option value="">Selecione uma área</option>
                  {AREAS.map(a => <option key={a.title}>{a.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>Mensagem (opcional)</label>
                <textarea rows={3} placeholder="Conte um pouco sobre você..."
                  className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm resize-none"
                  style={{ background: C.surface, borderColor: C.border, color: C.text }}
                  value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} />
              </div>
              <button type="submit" className="mt-2 w-full py-3.5 rounded-full font-bold transition-all hover:opacity-90 hover:scale-[1.02] active:scale-95"
                style={{ background: C.gold, color: C.navy }}>
                Enviar cadastro
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
