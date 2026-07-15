import { useNavigate } from "react-router";
import {
  BookOpen, Shield, Home, Scissors, Megaphone, ChevronRight,
  CheckCircle, AlertTriangle, HeartHandshake, PawPrint,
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

const TOPICS = [
  {
    id: "protecao",
    icon: <Shield className="w-7 h-7" />,
    title: "Proteção Animal",
    intro: "Animais são seres sencientes, protegidos por lei. Conhecer seus direitos é o primeiro passo para defendê-los.",
    points: [
      "A Lei Federal nº 9.605/98 tipifica maus-tratos a animais como crime ambiental.",
      "Desde 2024, maus-tratos a cães e gatos têm pena de reclusão de 2 a 5 anos (Lei Sansão).",
      "Qualquer cidadão pode e deve denunciar situações de crueldade ou abandono.",
      "Proteção animal também é proteção da saúde pública (zoonoses, controle populacional).",
    ],
  },
  {
    id: "posse-responsavel",
    icon: <Home className="w-7 h-7" />,
    title: "Posse Responsável",
    intro: "Ter um animal é um compromisso de anos, não um capricho de momento. Antes de adotar, é preciso estar preparado.",
    points: [
      "Vacinação, vermifugação e visitas veterinárias regulares são obrigação de quem tutela.",
      "Espaço, tempo disponível e orçamento mensal precisam ser avaliados com honestidade.",
      "Identificação (coleira, microchip) evita perdas e facilita reencontros.",
      "Animal não é presente surpresa: a decisão deve ser de toda a família.",
    ],
  },
  {
    id: "castracao",
    icon: <Scissors className="w-7 h-7" />,
    title: "Castração",
    intro: "A castração é o método mais eficaz — e mais humano — de controlar a superpopulação de animais em situação de rua.",
    points: [
      "Reduz drasticamente o número de abandonos e ninhadas indesejadas.",
      "Diminui o risco de tumores mamários, de próstata e outras doenças reprodutivas.",
      "Reduz comportamentos de fuga, marcação de território e agressividade territorial.",
      "A ALPA oferece castração gratuita ou com desconto para tutores de baixa renda — consulte nossos parceiros veterinários.",
    ],
  },
  {
    id: "maus-tratos",
    icon: <Megaphone className="w-7 h-7" />,
    title: "Combate aos Maus-tratos",
    intro: "Identificar os sinais e saber como agir transforma qualquer pessoa em parte da rede de proteção animal.",
    points: [
      "Sinais de alerta: magreza extrema, feridas visíveis, coleiras cravadas, isolamento prolongado.",
      "Denúncias podem ser feitas de forma anônima pela nossa linha 24h ou pelo Disque Denúncia.",
      "Registre fotos e localização sempre que possível — isso agiliza a ação da equipe.",
      "Maus-tratos incluem também negligência: falta de água, comida, abrigo ou cuidados veterinários.",
    ],
  },
  {
    id: "adocao-responsavel",
    icon: <HeartHandshake className="w-7 h-7" />,
    title: "Adoção Responsável",
    intro: "Adotar salva duas vidas: a do animal resgatado e a vaga que se abre para o próximo resgate.",
    points: [
      "Prefira adoção à compra — milhares de animais aguardam um lar responsável.",
      "Converse com toda a família antes de decidir; considere alergias e rotina.",
      "Respeite o período de adaptação do animal, que pode levar semanas.",
      "Mantenha contato com a ALPA após a adoção — acompanhamos o pós-adoção.",
    ],
  },
];

export default function ConscientizacaoPage() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero */}
      <section className="py-20 px-4" style={{ background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`, borderBottom: `1px solid ${C.border}` }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}>
            <BookOpen className="w-3 h-3" /> Conscientização
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
            Educar também é <em style={{ color: C.gold }}>proteger</em>
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: C.textMuted }}>
            Informação de qualidade é uma das ferramentas mais poderosas contra o abandono e os maus-tratos. Conheça os temas abaixo.
          </p>
        </div>
      </section>

      {/* Índice rápido */}
      <section className="py-10 px-4" style={{ background: C.bg }}>
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-3">
          {TOPICS.map((t) => (
            <a key={t.id} href={`#${t.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all hover:scale-105"
              style={{ borderColor: C.border, color: C.goldLight, background: C.surface }}>
              {t.title}
            </a>
          ))}
        </div>
      </section>

      {/* Tópicos */}
      <section className="py-8 px-4" style={{ background: C.bg }}>
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {TOPICS.map((topic, i) => (
            <div key={topic.id} id={topic.id} className="scroll-mt-24 rounded-3xl border p-8"
              style={{ background: i % 2 === 0 ? C.surface : C.navy, borderColor: C.border }}>
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: C.gold, color: C.navy }}>
                  {topic.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: SERIF, color: C.text }}>{topic.title}</h2>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: C.textMuted }}>{topic.intro}</p>
                  <ul className="flex flex-col gap-2.5">
                    {topic.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: C.gold }} />
                        <span className="text-sm leading-relaxed" style={{ color: C.text }}>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="py-16 px-4" style={{ background: C.surface }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="rounded-3xl p-8 flex flex-col items-start gap-4"
            style={{ background: "rgba(224,82,82,0.1)", border: "1px solid rgba(224,82,82,0.28)" }}>
            <AlertTriangle className="w-8 h-8" style={{ color: "#F87171" }} />
            <h3 className="text-xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Presenciou maus-tratos?</h3>
            <p className="text-sm" style={{ color: C.textMuted }}>Denuncie agora, pode ser anônimo. Cada minuto importa.</p>
            <button onClick={() => navigate("/resgates")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
              style={{ background: "#DC2626", color: "#fff" }}>
              Fazer denúncia <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="rounded-3xl p-8 flex flex-col items-start gap-4 border" style={{ background: C.navy, borderColor: C.border }}>
            <PawPrint className="w-8 h-8" style={{ color: C.gold }} />
            <h3 className="text-xl font-bold" style={{ fontFamily: SERIF, color: C.text }}>Pronto para adotar?</h3>
            <p className="text-sm" style={{ color: C.textMuted }}>Conheça os animais disponíveis para adoção responsável agora.</p>
            <button onClick={() => navigate("/adocao")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:scale-105"
              style={{ background: C.gold, color: C.navy }}>
              Ver animais <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
