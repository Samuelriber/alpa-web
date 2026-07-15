import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Heart, PawPrint, AlertTriangle, Phone,
  ChevronRight, HandHeart, Utensils, Users,
  Lock, Star, ArrowRight, Shield, Zap,
  BookOpen, Scissors, Megaphone, Home,
} from "lucide-react";

const C = {
  gold:      "#BD9458",
  goldLight: "#D7BF9B",
  goldDark:  "#96773F",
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

const HERO_IMG =
  "https://images.unsplash.com/photo-1602241628512-459cdd3234fe?w=1600&h=900&fit=crop&auto=format";

const ANIMALS = [
  { id:1, name:"Bolinha", age:"2 anos", breed:"Vira-lata",    tag:"Disponível", tagBg:C.teal,    tagText:"#fff", img:"https://images.unsplash.com/photo-1653356162165-ed104b1f90cb?w=400&h=400&fit=crop", desc:"Dócil, brincalhão e adora crianças. Vacinado e castrado." },
  { id:2, name:"Mel",     age:"4 anos", breed:"SRD Caramelo", tag:"Destaque",   tagBg:C.gold,    tagText:C.navy, img:"https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=400&fit=crop", desc:"Amorosa e calma. Ideal para apartamentos. Castrada." },
  { id:3, name:"Mimi",    age:"1 ano",  breed:"Gata SRD",     tag:"Nova",       tagBg:"#5B3A8C", tagText:"#fff", img:"https://images.unsplash.com/photo-1558618047-f4b511aae74d?w=400&h=400&fit=crop", desc:"Curiosa e independente. Ótima companhia para adultos." },
  { id:4, name:"Duque",   age:"3 anos", breed:"Labrador mix", tag:"Urgente",    tagBg:"#B91C1C", tagText:"#fff", img:"https://images.unsplash.com/photo-1654053286388-f0aeca664cd2?w=400&h=400&fit=crop", desc:"Grande e gentil. Precisa de espaço e muito amor." },
];

const PARTNERS = [
  { name:"PetVida Lafaiete", initials:"PV" },
  { name:"Vet Solidário",    initials:"VS" },
  { name:"Agro Ração MG",    initials:"AR" },
  { name:"AniMed",           initials:"AM" },
  { name:"Canil São Bento",  initials:"CS" },
  { name:"Patas do Sul",     initials:"PS" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [newsletter, setNewsletter] = useState("");
  const [newsletterOk, setNewsletterOk] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({ name:"", email:"", phone:"", area:"" });
  const [volunteerOk, setVolunteerOk] = useState(false);

  return (
    <>
      {/* ══ HERO ══ */}
      <section className="relative overflow-hidden" style={{ minHeight: "92vh" }}>
        <div className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${HERO_IMG})`, filter: "brightness(0.35)" }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(12,54,64,0.90) 0%, rgba(17,77,91,0.55) 50%, rgba(115,80,48,0.45) 100%)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full py-24 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 border"
              style={{ background: "rgba(189,148,88,0.12)", borderColor: "rgba(189,148,88,0.4)", color: C.goldLight }}>
              <Star className="w-3 h-3" /> Animais esperando por você
            </div>
            <h1 className="text-5xl md:text-7xl text-white mb-6" style={{ fontFamily: SERIF, fontWeight: 900, lineHeight: 1.12 }}>
              Sua atitude pode <em style={{ color: C.gold }}>transformar</em> uma vida inteira.
            </h1>
            <p className="text-lg md:text-xl mb-10 max-w-xl leading-relaxed" style={{ color: "rgba(249,249,221,0.75)" }}>
              A ALPA resgata, cuida e promove a adoção responsável de animais em Conselheiro Lafaiete e região desde 1999.
            </p>
            <div className="flex flex-wrap gap-8 mb-10">
              {[{ value:"1.400+", label:"Resgates" }, { value:"820+", label:"Adoções" }, { value:"180+", label:"Voluntários" }].map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold" style={{ color: C.gold }}>{s.value}</div>
                  <div className="text-xs font-medium mt-0.5" style={{ color: "rgba(249,249,221,0.5)" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate("/doacoes")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105 hover:shadow-xl active:scale-95"
                style={{ background: C.gold, color: C.navy }}>
                <Heart className="w-4 h-4" /> Fazer uma doação
              </button>
              <button onClick={() => navigate("/adocao")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 text-white"
                style={{ border: "2px solid rgba(189,148,88,0.5)", background: "rgba(189,148,88,0.08)" }}>
                <PawPrint className="w-4 h-4" /> Adotar
              </button>
              <button onClick={() => navigate("/voluntariado")}
                className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 text-white"
                style={{ border: "2px solid rgba(115,80,48,0.7)", background: "rgba(115,80,48,0.25)" }}>
                <HandHeart className="w-4 h-4" /> Apadrinhar
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-40">
          <div className="w-px h-10" style={{ background: C.gold }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: C.gold }}>Role</span>
        </div>
      </section>

      {/* ══ ADOÇÃO ══ */}
      <section id="adocao" className="py-20" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
              <PawPrint className="w-3 h-3" /> Portal de Adoção
            </div>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Conheça nossos animais
            </h2>
            <p style={{ color: C.textMuted }} className="max-w-lg mx-auto">
              Cada um tem uma história. Talvez a próxima parte dela seja com você.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ANIMALS.map((animal) => (
              <div key={animal.id} className="rounded-2xl overflow-hidden border hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                style={{ background: C.navy, borderColor: C.border }}>
                <div className="relative overflow-hidden" style={{ height: 220 }}>
                  <img src={animal.img} alt={animal.name} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ background: animal.tagBg, color: animal.tagText }}>{animal.tag}</span>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="text-lg font-bold" style={{ color: C.text }}>{animal.name}</h3>
                    <span className="text-xs" style={{ color: C.textMuted }}>{animal.age}</span>
                  </div>
                  <p className="text-xs font-semibold mb-2" style={{ color: C.gold }}>{animal.breed}</p>
                  <p className="text-sm mb-4 leading-relaxed flex-1" style={{ color: C.textMuted }}>{animal.desc}</p>
                  <div className="flex gap-2">
                    <button onClick={() => navigate("/adocao")} className="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90 active:scale-95"
                      style={{ background: C.gold, color: C.navy }}>Adotar</button>
                    <button onClick={() => navigate("/doacoes")} className="flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all active:scale-95"
                      style={{ borderColor: C.teal, color: C.goldLight, background: "rgba(115,80,48,0.18)" }}>Apadrinhar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => navigate("/adocao")}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold border-2 transition-all hover:scale-105 text-sm"
              style={{ borderColor: C.gold, color: C.gold, background: "rgba(189,148,88,0.06)" }}>
              Ver todos os animais <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ══ RESGATES ══ */}
      <section id="resgates" className="py-20" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(224,82,82,0.15)", color: "#F87171" }}>
              <Zap className="w-3 h-3" /> Ação Urgente
            </div>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Resgates &amp; Emergências
            </h2>
            <p style={{ color: C.textMuted }} className="max-w-lg mx-auto">Sua denúncia pode salvar uma vida. Aja agora.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl p-8 flex flex-col gap-5 cursor-pointer"
              onClick={() => navigate("/resgates")}
              style={{ background: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 100%)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/20">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: SERIF, fontWeight: 700 }}>Denunciar Maus-tratos</h3>
                <p className="text-red-200 text-sm leading-relaxed">Testemunhou crueldade? Registre agora. Nossa equipe age em até 2 horas.</p>
              </div>
              <button className="self-start flex items-center gap-2 bg-white font-bold text-sm px-6 py-3 rounded-full transition-all hover:scale-105"
                style={{ color: "#b91c1c" }}>
                <AlertTriangle className="w-4 h-4" /> Fazer Denúncia
              </button>
            </div>
            <div className="relative overflow-hidden rounded-3xl p-8 flex flex-col gap-5 cursor-pointer"
              onClick={() => navigate("/resgates")}
              style={{ background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.teal} 100%)` }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white/20">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: SERIF, fontWeight: 700 }}>Emergência: Atropelamentos</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(232,212,160,0.8)" }}>Animal ferido na via pública? Ligue para nosso resgate emergencial. Região de Lafaiete.</p>
              </div>
              <div className="text-white font-bold text-lg">(31) 99999-0000</div>
              <button className="self-start flex items-center gap-2 font-bold text-sm px-6 py-3 rounded-full transition-all hover:scale-105"
                style={{ background: C.gold, color: C.navy }}>
                <Phone className="w-4 h-4" /> Chamar Resgate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONSCIENTIZAÇÃO ══ */}
      <section id="conscientizacao" className="py-20" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
              <BookOpen className="w-3 h-3" /> Conscientização
            </div>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Informação também salva vidas
            </h2>
            <p style={{ color: C.textMuted }} className="max-w-lg mx-auto">
              Conteúdo educativo sobre proteção animal, adoção responsável e combate aos maus-tratos.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon:<Shield className="w-6 h-6"/>,    title:"Proteção Animal",      desc:"Entenda seus direitos e deveres na defesa dos animais." },
              { icon:<Home className="w-6 h-6"/>,       title:"Posse Responsável",    desc:"O que muda na vida de quem decide ter um animal de estimação." },
              { icon:<Scissors className="w-6 h-6"/>,   title:"Castração",            desc:"Por que castrar é o principal ato de amor e controle populacional." },
              { icon:<Megaphone className="w-6 h-6"/>,  title:"Combate a Maus-tratos",desc:"Como identificar, denunciar e agir contra a crueldade animal." },
            ].map((item) => (
              <div key={item.title}
                onClick={() => navigate("/conscientizacao")}
                className="p-6 rounded-2xl border transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
                style={{ background: C.navy, borderColor: C.border }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = C.border)}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: C.gold, color: C.navy }}>{item.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: C.text }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={() => navigate("/conscientizacao")}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold border-2 transition-all hover:scale-105 text-sm"
              style={{ borderColor: C.gold, color: C.gold, background: "rgba(189,148,88,0.06)" }}>
              Ver todo o conteúdo educativo <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ══ VOLUNTARIADO ══ */}
      <section id="voluntariado" className="py-20" style={{ background: C.navy }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
                style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
                <HandHeart className="w-3 h-3" /> Voluntariado
              </div>
              <h2 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>Como Ajudar</h2>
              <p className="mb-10 leading-relaxed max-w-md" style={{ color: C.textMuted }}>
                Existem muitas formas de fazer a diferença. Escolha a que faz mais sentido para você.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon:<Users className="w-5 h-5"/>, title:"Serviços Voluntários", desc:"Banho, passeio, transporte e cuidados pós-cirúrgicos.", color:C.teal, textColor:C.goldLight },
                  { icon:<Utensils className="w-5 h-5"/>, title:"Doação de Alimentos", desc:"Ração e petiscos. Toda contribuição alimenta uma vida.", color:C.gold, textColor:C.navy },
                  { icon:<HandHeart className="w-5 h-5"/>, title:"Outros Recursos", desc:"Remédios, casinhas, coleiras e doações financeiras.", color:"#5B3A8C", textColor:"#fff" },
                ].map(item => (
                  <div key={item.title}
                    className="flex items-start gap-4 p-5 rounded-2xl border transition-all cursor-pointer group"
                    style={{ background: "rgba(14,14,16,0.45)", borderColor: C.border }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = C.border)}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                      style={{ background: item.color, color: item.textColor }}>{item.icon}</div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: C.text }}>{item.title}</h4>
                      <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate("/voluntariado")}
                className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm border-2 transition-all hover:scale-105"
                style={{ borderColor: C.gold, color: C.gold }}>
                Ver todas as formas de ajudar <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Form resumido */}
            <div className="rounded-3xl p-8 border" style={{ background: C.surface, borderColor: C.border }}>
              <h3 className="text-2xl mb-2" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>Cadastrar como Voluntário</h3>
              <p className="text-sm mb-6" style={{ color: C.textMuted }}>Nossa equipe entrará em contato em até 48h.</p>
              {volunteerOk ? (
                <div className="flex flex-col items-center py-12 gap-3 text-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "rgba(189,148,88,0.15)" }}>
                    <Heart className="w-7 h-7" style={{ color: C.gold }} />
                  </div>
                  <h4 className="font-bold text-lg" style={{ color: C.text }}>Obrigado!</h4>
                  <p className="text-sm max-w-xs" style={{ color: C.textMuted }}>Bem-vindo à família de voluntários da ALPA!</p>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setVolunteerOk(true); }} className="flex flex-col gap-4">
                  {[
                    { label:"Nome completo", key:"name",  type:"text",  ph:"Seu nome" },
                    { label:"E-mail",         key:"email", type:"email", ph:"seuemail@exemplo.com" },
                    { label:"Telefone",       key:"phone", type:"tel",   ph:"(31) 99999-0000" },
                  ].map(({ label, key, type, ph }) => (
                    <div key={key}>
                      <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>{label}</label>
                      <input type={type} required={key !== "phone"} placeholder={ph}
                        className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                        style={{ background: C.navy, borderColor: C.border, color: C.text }}
                        value={volunteerForm[key as keyof typeof volunteerForm]}
                        onChange={e => setVolunteerForm({ ...volunteerForm, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>Área de interesse</label>
                    <select className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                      style={{ background: C.navy, borderColor: C.border, color: C.text }}
                      value={volunteerForm.area} onChange={e => setVolunteerForm({ ...volunteerForm, area: e.target.value })}>
                      <option value="">Selecione</option>
                      <option>Cuidados com os animais</option>
                      <option>Transporte e resgates</option>
                      <option>Comunicação e redes sociais</option>
                      <option>Captação de recursos</option>
                    </select>
                  </div>
                  <button type="submit" className="mt-2 w-full py-3.5 rounded-full font-bold transition-all hover:opacity-90 active:scale-95"
                    style={{ background: C.gold, color: C.navy }}>Cadastrar como Voluntário</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRANSPARÊNCIA ══ */}
      <section id="transparencia" className="py-20"
        style={{ background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 55%, ${C.teal} 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-5"
                style={{ background: "rgba(189,148,88,0.12)", color: C.goldLight }}>
                <Shield className="w-3 h-3" /> Prestação de Contas
              </div>
              <h2 className="text-4xl md:text-5xl text-white mb-5" style={{ fontFamily: SERIF, fontWeight: 700, lineHeight: 1.2 }}>
                Transparência total para nossos doadores
              </h2>
              <p className="leading-relaxed max-w-xl" style={{ color: "rgba(249,249,221,0.7)" }}>
                Todo recurso arrecadado é rastreável. Relatórios mensais disponibilizados para doadores. Auditoria externa certificada.
              </p>
              <div className="flex gap-10 mt-8">
                {[{ v:"R$ 480K", l:"Captado em 2024" }, { v:"93%", l:"Para os animais" }, { v:"100%", l:"Auditado" }].map(s => (
                  <div key={s.l}>
                    <div className="font-extrabold text-2xl" style={{ color: C.gold }}>{s.v}</div>
                    <div className="text-xs mt-0.5" style={{ color: "rgba(189,148,88,0.55)" }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate("/transparencia")}
                className="mt-8 inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm border-2 transition-all hover:scale-105"
                style={{ borderColor: C.gold, color: C.gold }}>
                Ver relatórios completos <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-3xl p-8 flex flex-col items-center gap-5 min-w-72 w-full max-w-sm"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(189,148,88,0.22)", backdropFilter: "blur(8px)" }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(189,148,88,0.15)" }}>
                <Lock className="w-8 h-8" style={{ color: C.gold }} />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-lg mb-1" style={{ color: C.text }}>Área do Doador</h4>
                <p className="text-sm" style={{ color: "rgba(249,249,221,0.6)" }}>
                  Acesse relatórios, veja o impacto da sua doação e acompanhe os projetos.
                </p>
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105"
                style={{ background: C.gold, color: C.navy }}>
                <Lock className="w-4 h-4" /> Login para Doadores
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PARCEIROS ══ */}
      <section id="parceiros" className="py-20" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.1)", color: C.gold }}>
              <Star className="w-3 h-3" /> Parceiros e Apoiadores
            </div>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Quem nos apoia
            </h2>
            <p className="max-w-md mx-auto" style={{ color: C.textMuted }}>
              Empresas e organizações de Lafaiete que acreditam que toda vida importa.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {PARTNERS.map((p) => (
              <div key={p.name}
                className="flex flex-col items-center justify-center gap-2.5 p-5 rounded-2xl border transition-all cursor-pointer group"
                style={{ background: C.navy, borderColor: C.border }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = C.gold)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = C.border)}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-110"
                  style={{ background: C.teal, color: C.goldLight }}>{p.initials}</div>
                <span className="text-xs text-center font-medium leading-tight" style={{ color: C.textMuted }}>{p.name}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm mb-4" style={{ color: C.textMuted }}>
              Sua empresa pode ser nossa parceira e ajudar a salvar mais vidas em Lafaiete
            </p>
            <button onClick={() => navigate("/parceiros")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm transition-all hover:scale-105 hover:shadow-lg active:scale-95"
              style={{ background: C.gold, color: C.navy }}>
              Quero ser parceiro <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ══ NEWSLETTER ══ */}
      <section className="py-16" style={{ background: C.navyDark }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-bold text-xl mb-1" style={{ fontFamily: SERIF, color: C.text }}>Fique por dentro</h3>
              <p className="text-sm" style={{ color: "rgba(168,189,176,0.7)" }}>Novidades, resgates e histórias de adoção da ALPA.</p>
            </div>
            {newsletterOk ? (
              <div className="flex items-center gap-2 font-semibold text-sm" style={{ color: C.gold }}>
                <Heart className="w-4 h-4" /> Obrigado por se inscrever!
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setNewsletterOk(true); }} className="flex gap-2 w-full md:w-auto">
                <input type="email" required placeholder="Seu e-mail"
                  className="px-4 py-2.5 rounded-xl text-sm focus:outline-none flex-1 md:w-64"
                  style={{ background: "rgba(255,255,255,0.06)", color: C.text, border: `1px solid ${C.border}` }}
                  value={newsletter} onChange={e => setNewsletter(e.target.value)} />
                <button type="submit" className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90"
                  style={{ background: C.gold, color: C.navy }}>Inscrever</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
