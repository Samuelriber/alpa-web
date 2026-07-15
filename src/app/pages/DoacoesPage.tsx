import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Heart, CheckCircle, Repeat, Zap, ShieldCheck, ArrowRight,
  CreditCard, QrCode, Sparkles,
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

const AMOUNTS = [30, 50, 100, 200];

const STORIES = [
  {
    nome: "Thor",
    resumo: "Atropelado e abandonado à própria sorte, foi resgatado pela nossa equipe em estado crítico.",
    impacto: "Hoje corre solto todos os dias no quintal da família que o adotou.",
    before: "https://images.unsplash.com/photo-1654053286388-f0aeca664cd2?w=400&h=400&fit=crop",
    after:  "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=400&fit=crop",
  },
  {
    nome: "Nina",
    resumo: "Encontrada desnutrida, com sarna e desidratada em um terreno baldio no centro de Lafaiete.",
    impacto: "Depois de 3 meses de tratamento, foi adotada e hoje é saudável e brincalhona.",
    before: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop",
    after:  "https://images.unsplash.com/photo-1558618047-f4b511aae74d?w=400&h=400&fit=crop",
  },
  {
    nome: "Zeca",
    resumo: "Filhote abandonado dentro de uma caixa de papelão, encontrado por uma voluntária da ALPA.",
    impacto: "Recuperado, castrado e hoje atua como cão de terapia em visitas a asilos da região.",
    before: "https://images.unsplash.com/photo-1653356162165-ed104b1f90cb?w=400&h=400&fit=crop",
    after:  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
  },
];

export default function DoacoesPage() {
  const navigate = useNavigate();
  const [frequencia, setFrequencia] = useState<"unica" | "mensal">("mensal");
  const [valor, setValor] = useState<number | "outro">(50);
  const [valorCustom, setValorCustom] = useState("");
  const [metodo, setMetodo] = useState<"pix" | "cartao">("pix");
  const [form, setForm] = useState({ nome: "", email: "" });
  const [concluido, setConcluido] = useState(false);

  const valorFinal = valor === "outro" ? valorCustom : String(valor);

  return (
    <>
      {/* Hero */}
      <section className="py-16 px-4 text-center" style={{ background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
            <Heart className="w-3 h-3" /> Faça a diferença
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
            Sua atitude pode <em style={{ color: C.gold }}>transformar</em> uma vida inteira.
          </h1>
          <p className="text-lg" style={{ color: C.textMuted }}>
            Cada doação — única ou mensal — vira ração, remédio, castração e resgate. Veja abaixo o impacto real do que você pode fazer.
          </p>
        </div>
      </section>

      {/* Formulário de doação */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-2xl mx-auto rounded-3xl border p-8" style={{ background: C.surface, borderColor: C.border }}>
          {concluido ? (
            <div className="text-center py-10 flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(189,148,88,0.15)" }}>
                <Heart className="w-8 h-8" style={{ color: C.gold }} />
              </div>
              <h3 className="text-2xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Obrigado, {form.nome.split(" ")[0] || "amigo(a)"}!</h3>
              <p className="max-w-sm" style={{ color: C.textMuted }}>
                Sua doação {frequencia === "mensal" ? "mensal" : "única"} de <strong style={{ color: C.gold }}>R$ {valorFinal || "0"}</strong> foi
                registrada. Enviamos os detalhes para {form.email || "seu e-mail"}.
              </p>
              <button onClick={() => navigate("/transparencia")}
                className="mt-3 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
                style={{ background: C.gold, color: C.navy }}>
                Ver para onde vai sua doação <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setConcluido(true); }} className="flex flex-col gap-6">
              {/* Frequência */}
              <div>
                <label className="block text-sm font-semibold mb-2.5" style={{ color: C.text }}>Frequência da doação</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setFrequencia("mensal")}
                    className="flex flex-col items-start gap-1 p-4 rounded-2xl border-2 text-left transition-all"
                    style={{
                      borderColor: frequencia === "mensal" ? C.gold : C.border,
                      background: frequencia === "mensal" ? "rgba(189,148,88,0.1)" : "transparent",
                    }}>
                    <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: frequencia === "mensal" ? C.gold : C.text }}>
                      <Repeat className="w-4 h-4" /> Mensal
                    </span>
                    <span className="text-xs" style={{ color: C.textMuted }}>Recorrente, cancele quando quiser</span>
                    {frequencia === "mensal" && (
                      <span className="mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: C.gold, color: C.navy }}>
                        Maior impacto
                      </span>
                    )}
                  </button>
                  <button type="button" onClick={() => setFrequencia("unica")}
                    className="flex flex-col items-start gap-1 p-4 rounded-2xl border-2 text-left transition-all"
                    style={{
                      borderColor: frequencia === "unica" ? C.gold : C.border,
                      background: frequencia === "unica" ? "rgba(189,148,88,0.1)" : "transparent",
                    }}>
                    <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: frequencia === "unica" ? C.gold : C.text }}>
                      <Zap className="w-4 h-4" /> Única
                    </span>
                    <span className="text-xs" style={{ color: C.textMuted }}>Uma contribuição pontual</span>
                  </button>
                </div>
              </div>

              {/* Valor */}
              <div>
                <label className="block text-sm font-semibold mb-2.5" style={{ color: C.text }}>
                  Valor {frequencia === "mensal" ? "mensal" : ""}
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {AMOUNTS.map(v => (
                    <button key={v} type="button" onClick={() => setValor(v)}
                      className="py-3 rounded-xl text-sm font-bold border-2 transition-all"
                      style={{
                        borderColor: valor === v ? C.gold : C.border,
                        background: valor === v ? C.gold : "transparent",
                        color: valor === v ? C.navy : C.text,
                      }}>
                      R$ {v}
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setValor("outro")}
                  className="mt-2.5 w-full py-3 rounded-xl text-sm font-bold border-2 transition-all"
                  style={{
                    borderColor: valor === "outro" ? C.gold : C.border,
                    background: valor === "outro" ? "rgba(189,148,88,0.1)" : "transparent",
                    color: valor === "outro" ? C.gold : C.text,
                  }}>
                  Outro valor
                </button>
                {valor === "outro" && (
                  <input type="number" min={1} required placeholder="Digite o valor em R$" autoFocus
                    className="mt-2.5 w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                    style={{ background: C.navy, borderColor: C.border, color: C.text }}
                    value={valorCustom} onChange={e => setValorCustom(e.target.value)} />
                )}
              </div>

              {/* Dados */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>Nome completo</label>
                  <input type="text" required placeholder="Seu nome"
                    className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                    style={{ background: C.navy, borderColor: C.border, color: C.text }}
                    value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>E-mail</label>
                  <input type="email" required placeholder="seuemail@exemplo.com"
                    className="w-full px-4 py-2.5 rounded-xl border focus:outline-none text-sm"
                    style={{ background: C.navy, borderColor: C.border, color: C.text }}
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>

              {/* Método de pagamento */}
              <div>
                <label className="block text-sm font-semibold mb-2.5" style={{ color: C.text }}>Forma de pagamento</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setMetodo("pix")}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border-2 transition-all"
                    style={{
                      borderColor: metodo === "pix" ? C.gold : C.border,
                      background: metodo === "pix" ? "rgba(189,148,88,0.1)" : "transparent",
                      color: metodo === "pix" ? C.gold : C.text,
                    }}>
                    <QrCode className="w-4 h-4" /> Pix
                  </button>
                  <button type="button" onClick={() => setMetodo("cartao")}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border-2 transition-all"
                    style={{
                      borderColor: metodo === "cartao" ? C.gold : C.border,
                      background: metodo === "cartao" ? "rgba(189,148,88,0.1)" : "transparent",
                      color: metodo === "cartao" ? C.gold : C.text,
                    }}>
                    <CreditCard className="w-4 h-4" /> Cartão
                  </button>
                </div>
              </div>

              <button type="submit"
                className="w-full py-4 rounded-full font-bold text-base transition-all hover:opacity-90 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2"
                style={{ background: C.gold, color: C.navy }}>
                <Heart className="w-5 h-5" />
                {frequencia === "mensal" ? "Assinar doação mensal" : "Doar agora"}
                {valorFinal ? ` — R$ ${valorFinal}${frequencia === "mensal" ? "/mês" : ""}` : ""}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-center" style={{ color: C.textMuted }}>
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: C.gold }} />
                Pagamento simulado nesta demonstração — nenhum valor real é cobrado.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Impacto — antes e depois */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
              <Sparkles className="w-3 h-3" /> Impacto Real
            </div>
            <h2 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: SERIF, color: C.text, fontWeight: 700 }}>
              Histórias que sua doação escreve
            </h2>
            <p className="max-w-lg mx-auto" style={{ color: C.textMuted }}>
              Antes e depois de animais recuperados graças às contribuições da nossa rede de apoiadores.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STORIES.map((s) => (
              <div key={s.nome} className="rounded-2xl overflow-hidden border" style={{ background: C.navy, borderColor: C.border }}>
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={s.before} alt={`${s.nome} antes do resgate`} className="w-full h-40 object-cover" style={{ filter: "grayscale(0.3) brightness(0.8)" }} />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: "rgba(220,38,38,0.85)", color: "#fff" }}>Antes</span>
                  </div>
                  <div className="relative">
                    <img src={s.after} alt={`${s.nome} depois da recuperação`} className="w-full h-40 object-cover" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: C.gold, color: C.navy }}>Depois</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1.5" style={{ color: C.text }}>{s.nome}</h3>
                  <p className="text-sm leading-relaxed mb-2" style={{ color: C.textMuted }}>{s.resumo}</p>
                  <p className="text-sm leading-relaxed flex items-start gap-1.5" style={{ color: C.goldLight }}>
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> {s.impacto}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparência */}
      <section className="py-14 px-4 text-center" style={{ background: C.bg }}>
        <ShieldCheck className="w-9 h-9 mx-auto mb-4" style={{ color: C.gold }} />
        <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: SERIF, color: C.text }}>Cada real é rastreável</h2>
        <p className="max-w-md mx-auto mb-6" style={{ color: C.textMuted }}>
          Publicamos mensalmente para onde vão os recursos arrecadados, sem necessidade de login.
        </p>
        <button onClick={() => navigate("/transparencia")}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm border-2 transition-all hover:scale-105"
          style={{ borderColor: C.gold, color: C.gold }}>
          Ver portal de transparência <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </>
  );
}
