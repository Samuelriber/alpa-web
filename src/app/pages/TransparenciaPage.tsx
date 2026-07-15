import { useNavigate } from "react-router";
import { Shield, Lock, FileText, TrendingUp, CheckCircle, Download, Eye, PawPrint, Stethoscope, Scissors, HeartHandshake } from "lucide-react";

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

const ACOES_DO_MES = [
  { icon: <PawPrint className="w-6 h-6" />,      valor: "22",  label: "Resgates realizados" },
  { icon: <HeartHandshake className="w-6 h-6" />, valor: "17",  label: "Adoções concluídas" },
  { icon: <Scissors className="w-6 h-6" />,       valor: "34",  label: "Castrações realizadas" },
  { icon: <Stethoscope className="w-6 h-6" />,    valor: "58",  label: "Atendimentos veterinários" },
];

const RELATORIOS = [
  { mes:"Maio 2025",     arrecadado:"R$ 42.300", gasto:"R$ 39.400", animais:48, status:"Disponível" },
  { mes:"Abril 2025",    arrecadado:"R$ 38.900", gasto:"R$ 36.100", animais:41, status:"Disponível" },
  { mes:"Março 2025",    arrecadado:"R$ 45.200", gasto:"R$ 42.800", animais:56, status:"Disponível" },
  { mes:"Fevereiro 2025",arrecadado:"R$ 31.700", gasto:"R$ 29.500", animais:33, status:"Disponível" },
];

const DESTINOS = [
  { label:"Alimentação",          pct:32, cor: C.teal },
  { label:"Medicamentos e Vet.",  pct:28, cor: "#5B3A8C" },
  { label:"Castrações",           pct:18, cor: C.gold },
  { label:"Infraestrutura",       pct:12, cor: "#6B4A2C" },
  { label:"Comunicação",          pct: 5, cor: "#2E6472" },
  { label:"Admin. (máx. 7%)",     pct: 5, cor: C.navy },
];

const CERTIFICACOES = [
  "CNPJ ativo — 16.784.137/0001-14",
  "Organização sem fins lucrativos",
  "Afiliada à FEBRACA — Federação Brasileira da Causa Animal",
  "Coadjuvante do poder público municipal",
  "Atuação 100% voluntária, sem abrigo próprio",
];

export default function TransparenciaPage() {
  const navigate = useNavigate();
  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4" style={{ background: `linear-gradient(135deg, ${C.navyDark} 0%, ${C.navy} 55%, ${C.teal} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
              style={{ background: "rgba(189,148,88,0.12)", color: C.goldLight }}>
              <Shield className="w-3 h-3" /> Prestação de Contas
            </div>
            <h1 className="text-5xl md:text-6xl font-black mb-4 text-white" style={{ fontFamily: SERIF, lineHeight: 1.15 }}>
              Transparência <em style={{ color: C.gold }}>total</em>
            </h1>
            <p className="text-lg mb-8 max-w-lg" style={{ color: "rgba(249,249,221,0.75)" }}>
              Todo centavo doado é rastreável. Relatórios mensais publicados para nossos doadores cadastrados.
            </p>
            <div className="flex flex-wrap gap-10">
              {[
                { v:"R$ 480K", l:"Captado em 2024" },
                { v:"93%",     l:"Para os animais" },
                { v:"100%",    l:"Auditado" },
                { v:"1.400+",  l:"Animais atendidos" },
              ].map(s => (
                <div key={s.l}>
                  <div className="font-extrabold text-2xl" style={{ color: C.gold }}>{s.v}</div>
                  <div className="text-xs mt-0.5" style={{ color: "rgba(189,148,88,0.55)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Card de acesso */}
          <div className="rounded-3xl p-8 flex flex-col items-center gap-5 min-w-72 w-full max-w-sm"
            style={{ background: "rgba(255,255,255,0.06)", border: `1px solid rgba(189,148,88,0.22)`, backdropFilter: "blur(8px)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(189,148,88,0.15)" }}>
              <Lock className="w-8 h-8" style={{ color: C.gold }} />
            </div>
            <div className="text-center">
              <h4 className="font-bold text-lg mb-1" style={{ color: C.text }}>Área do Doador</h4>
              <p className="text-sm" style={{ color: "rgba(249,249,221,0.6)" }}>
                Relatórios completos, recibos de doação e acompanhamento do impacto.
              </p>
            </div>
            <button disabled title="Em breve"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-bold text-sm cursor-not-allowed opacity-60"
              style={{ background: C.gold, color: C.navy }}>
              <Lock className="w-4 h-4" /> Login — Em breve
            </button>
            <p className="text-xs text-center" style={{ color: "rgba(189,148,88,0.45)" }}>
              As ações do mês já estão públicas abaixo, sem necessidade de login.{" "}
              <span className="underline cursor-pointer" onClick={() => navigate("/doacoes")} style={{ color: C.gold }}>Faça sua primeira doação</span>
            </p>
          </div>
        </div>
      </section>

      {/* Ações do mês — público, sem necessidade de login */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
              <CheckCircle className="w-3 h-3" /> Acesso público — sem login
            </div>
            <h2 className="text-3xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Ações realizadas em Junho/2025</h2>
            <p className="mt-2 max-w-lg mx-auto" style={{ color: C.textMuted }}>
              Um resumo do que a ALPA fez neste mês, atualizado continuamente e visível para qualquer visitante.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {ACOES_DO_MES.map((a) => (
              <div key={a.label} className="p-6 rounded-2xl border text-center" style={{ background: C.navy, borderColor: C.border }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: C.gold, color: C.navy }}>
                  {a.icon}
                </div>
                <div className="text-3xl font-black mb-1" style={{ color: C.text, fontFamily: SERIF }}>{a.valor}</div>
                <div className="text-xs" style={{ color: C.textMuted }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destino dos recursos */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ fontFamily: SERIF, color: C.text }}>
            Para onde vai cada real doado
          </h2>
          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {DESTINOS.map((d) => (
              <div key={d.label} className="flex items-center gap-4">
                <div className="w-32 text-sm text-right flex-shrink-0" style={{ color: C.textMuted }}>{d.label}</div>
                <div className="flex-1 h-8 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div
                    className="h-full rounded-full flex items-center px-3 text-xs font-bold transition-all duration-700"
                    style={{ width: `${d.pct}%`, background: d.cor, color: C.goldLight, minWidth: 48 }}
                  >
                    {d.pct}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relatórios mensais */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="w-6 h-6" style={{ color: C.gold }} />
            <h2 className="text-3xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Relatórios mensais</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: C.border }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: C.navy }}>
                  {["Mês", "Arrecadado", "Investido", "Animais atendidos", ""].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider" style={{ color: C.gold }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RELATORIOS.map((r, i) => (
                  <tr key={r.mes} style={{ background: i % 2 === 0 ? C.bg : C.navy, borderTop: `1px solid ${C.border}` }}>
                    <td className="px-5 py-4 text-sm font-medium" style={{ color: C.text }}>{r.mes}</td>
                    <td className="px-5 py-4 text-sm font-bold" style={{ color: C.gold }}>{r.arrecadado}</td>
                    <td className="px-5 py-4 text-sm" style={{ color: C.text }}>{r.gasto}</td>
                    <td className="px-5 py-4 text-sm" style={{ color: C.text }}>{r.animais} animais</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button className="p-1.5 rounded-lg transition-all hover:scale-110" style={{ background: "rgba(189,148,88,0.1)", color: C.gold }} title="Visualizar">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg transition-all hover:scale-110" style={{ background: "rgba(189,148,88,0.1)", color: C.gold }} title="Baixar PDF">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: C.textMuted }}>
            * Relatórios completos (com notas fiscais e comprovantes) disponíveis para doadores cadastrados na Área do Doador.
          </p>
        </div>
      </section>

      {/* Certificações */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-6 h-6" style={{ color: C.gold }} />
            <h2 className="text-3xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Certificações e registros</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICACOES.map((cert) => (
              <div key={cert} className="flex items-center gap-3 p-4 rounded-2xl border" style={{ background: C.navy, borderColor: C.border }}>
                <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: C.gold }} />
                <span className="text-sm" style={{ color: C.text }}>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA doação */}
      <section className="py-16 px-4 text-center" style={{ background: C.navy }}>
        <TrendingUp className="w-10 h-10 mx-auto mb-4" style={{ color: C.gold }} />
        <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: SERIF, color: C.text }}>Sua doação tem impacto real</h2>
        <p className="max-w-md mx-auto mb-6" style={{ color: C.textMuted }}>
          Com R$ 50/mês você sustenta a alimentação de 3 animais. Com R$ 150, uma castração completa.
        </p>
        <button onClick={() => navigate("/doacoes")} className="px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105 hover:shadow-xl"
          style={{ background: C.gold, color: C.navy }}>
          Quero ser doador mensal
        </button>
      </section>
    </>
  );
}
