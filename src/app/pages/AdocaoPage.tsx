import { useState } from "react";
import { useNavigate } from "react-router";
import { PawPrint, ChevronRight, Search, SlidersHorizontal } from "lucide-react";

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

const ANIMALS = [
  { id:1,  name:"Bolinha",  age:"2 anos",  breed:"Vira-lata",     tag:"Disponível", tagBg:C.teal,     tagText:"#fff", img:"https://images.unsplash.com/photo-1653356162165-ed104b1f90cb?w=400&h=400&fit=crop", desc:"Dócil, brincalhão e adora crianças. Vacinado e castrado.", type:"Cão" },
  { id:2,  name:"Mel",      age:"4 anos",  breed:"SRD Caramelo",  tag:"Destaque",   tagBg:C.gold,     tagText:C.navy, img:"https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=400&fit=crop", desc:"Amorosa e calma. Ideal para apartamentos. Castrada.", type:"Cadela" },
  { id:3,  name:"Mimi",     age:"1 ano",   breed:"Gata SRD",      tag:"Nova",       tagBg:"#5B3A8C",  tagText:"#fff", img:"https://images.unsplash.com/photo-1558618047-f4b511aae74d?w=400&h=400&fit=crop", desc:"Curiosa e independente. Ótima companhia para adultos.", type:"Gata" },
  { id:4,  name:"Duque",    age:"3 anos",  breed:"Labrador mix",  tag:"Urgente",    tagBg:"#B91C1C",  tagText:"#fff", img:"https://images.unsplash.com/photo-1654053286388-f0aeca664cd2?w=400&h=400&fit=crop", desc:"Grande e gentil. Precisa de espaço e muito amor.", type:"Cão" },
  { id:5,  name:"Luna",     age:"6 meses", breed:"Gata persa mix",tag:"Nova",       tagBg:"#5B3A8C",  tagText:"#fff", img:"https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop", desc:"Filhote carinhosa, se dá bem com outras gatas.", type:"Gata" },
  { id:6,  name:"Rex",      age:"5 anos",  breed:"Pastor mix",    tag:"Disponível", tagBg:C.teal,     tagText:"#fff", img:"https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=400&fit=crop", desc:"Leal e protetor. Castrado e com todas as vacinas.", type:"Cão" },
  { id:7,  name:"Pérola",   age:"2 anos",  breed:"Shih-tzu mix",  tag:"Disponível", tagBg:C.teal,     tagText:"#fff", img:"https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop", desc:"Tranquila e muito cariñosa. Perfeita para apartamento.", type:"Cadela" },
  { id:8,  name:"Simba",    age:"1 ano",   breed:"Gato SRD",      tag:"Destaque",   tagBg:C.gold,     tagText:C.navy, img:"https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop", desc:"Brincalhão e muito afetivo. Ama colo e atenção.", type:"Gato" },
];

const FILTERS = ["Todos", "Cão", "Cadela", "Gato", "Gata"];

export default function AdocaoPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("Todos");
  const [search, setSearch] = useState("");

  const visible = ANIMALS.filter((a) => {
    const matchFilter = filter === "Todos" || a.type === filter;
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
                        a.breed.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <>
      {/* Hero da página */}
      <section
        className="py-20 px-4"
        style={{
          background: `linear-gradient(180deg, ${C.navyDark} 0%, ${C.surface} 100%)`,
          borderBottom: `1px solid ${C.border}`,
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6"
            style={{ background: "rgba(189,148,88,0.12)", color: C.gold }}
          >
            <PawPrint className="w-3 h-3" />
            Portal de Adoção
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ fontFamily: SERIF, color: C.text, lineHeight: 1.15 }}>
            Encontre seu<br />
            <em style={{ color: C.gold }}>companheiro</em>
          </h1>
          <p className="text-lg max-w-lg mx-auto" style={{ color: C.textMuted }}>
            Todos os nossos animais são vacinados, vermifugados e castrados antes da adoção.
          </p>

          {/* Busca */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto mt-10">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: C.textMuted }} />
              <input
                type="text"
                placeholder="Buscar por nome ou raça..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl text-sm focus:outline-none"
                style={{ background: C.navy, border: `1px solid ${C.border}`, color: C.text }}
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-4 py-2 rounded-full text-xs font-bold transition-all duration-200"
                  style={{
                    background: filter === f ? C.gold : "rgba(189,148,88,0.08)",
                    color:      filter === f ? C.navy : C.textMuted,
                    border:     `1px solid ${filter === f ? C.gold : C.border}`,
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid de animais */}
      <section className="py-16 px-4" style={{ background: C.bg }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-sm mb-8" style={{ color: C.textMuted }}>
            {visible.length} {visible.length === 1 ? "animal encontrado" : "animais encontrados"}
          </p>

          {visible.length === 0 ? (
            <div className="text-center py-24">
              <PawPrint className="w-16 h-16 mx-auto mb-4 opacity-20" style={{ color: C.gold }} />
              <p style={{ color: C.textMuted }}>Nenhum animal encontrado com esses filtros.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visible.map((animal) => (
                <div
                  key={animal.id}
                  className="rounded-2xl overflow-hidden border hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  style={{ background: C.navy, borderColor: C.border }}
                >
                  <div className="relative overflow-hidden" style={{ height: 220 }}>
                    <img src={animal.img} alt={animal.name} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{ background: animal.tagBg, color: animal.tagText }}>
                      {animal.tag}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="text-lg font-bold" style={{ color: C.text }}>{animal.name}</h3>
                      <span className="text-xs" style={{ color: C.textMuted }}>{animal.age}</span>
                    </div>
                    <p className="text-xs font-semibold mb-2" style={{ color: C.gold }}>{animal.breed}</p>
                    <p className="text-sm mb-4 leading-relaxed flex-1" style={{ color: C.textMuted }}>{animal.desc}</p>
                    <div className="flex gap-2">
                      <a href={`https://wa.me/5531999990000?text=${encodeURIComponent(`Olá! Tenho interesse em adotar o(a) ${animal.name}.`)}`}
                        target="_blank" rel="noreferrer"
                        className="flex-1 py-2 rounded-xl text-xs font-bold text-center transition-all hover:opacity-90 active:scale-95"
                        style={{ background: C.gold, color: C.navy }}>Adotar</a>
                      <button onClick={() => navigate("/doacoes")} className="flex-1 py-2 rounded-xl text-xs font-bold border-2 transition-all active:scale-95"
                        style={{ borderColor: C.teal, color: C.goldLight, background: "rgba(115,80,48,0.18)" }}>Apadrinhar</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA inferior */}
      <section className="py-16 text-center" style={{ background: C.surface }}>
        <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: SERIF, color: C.text }}>Quer adotar mas ainda tem dúvidas?</h2>
        <p className="mb-6 max-w-md mx-auto" style={{ color: C.textMuted }}>Nossa equipe está pronta para te orientar no processo de adoção responsável.</p>
        <a href="https://wa.me/5531999990000?text=Ol%C3%A1!%20Tenho%20d%C3%BAvidas%20sobre%20o%20processo%20de%20ado%C3%A7%C3%A3o."
          target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm transition-all hover:scale-105"
          style={{ background: C.gold, color: C.navy }}>
          Falar com a equipe <ChevronRight className="w-4 h-4" />
        </a>
      </section>
    </>
  );
}
