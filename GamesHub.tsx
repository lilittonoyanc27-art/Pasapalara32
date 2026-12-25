import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  Calculator,
  Clock,
  Crown,
  Grid3X3,
  Hash,
  Headphones,
  Layers,
  Lightbulb,
  Link2,
  ListOrdered,
  Mic,
  Music,
  Puzzle,
  Scale,
  Search,
  Shuffle,
  Sparkles,
  Target,
  Type,
} from 'lucide-react';
import { GamesPlayA } from './GamesPlayA';
import { GamesPlayB } from './GamesPlayB';
import { ClickTranslate } from './ClickTranslate';
import type { GameRecord } from './types';

interface GameMeta {
  id: string;
  runner: 'A' | 'B';
  group: 'intelectual' | 'clasico';
  tag: 'palabras' | 'memoria' | 'numeros' | 'clasico';
  number?: number;
  title: string;
  hyTitle: string;
  desc: string;
  hyDesc: string;
  level: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ALL_GAMES: GameMeta[] = [
  { id: 'adivina-palabra', runner: 'A', group: 'intelectual', tag: 'palabras', number: 1, title: 'Adivina la palabra', hyTitle: 'Գուշակիր բառը', desc: 'Descubre la palabra exacta leyendo su definición de El Rosco.', hyDesc: 'Գտիր ճիշտ բառը՝ կարդալով սահմանումը։', level: 'A1–B2', icon: Target },
  { id: 'una-pista', runner: 'A', group: 'intelectual', tag: 'palabras', number: 2, title: 'Una pista, una palabra', hyTitle: 'Մեկ հուշում, մեկ բառ', desc: 'Tres pistas progresivas: acierta a la primera para máxima puntuación.', hyDesc: 'Երեք աստիճանական հուշում. գուշակիր առաջինից՝ առավելագույն միավորների համար։', level: 'A1–B2', icon: Lightbulb },
  { id: 'encadenadas', runner: 'A', group: 'intelectual', tag: 'palabras', number: 3, title: 'Palabras encadenadas', hyTitle: 'Շղթայված բառեր', desc: 'Enlaza cada nueva palabra con la última letra de la anterior contra el reloj o la CPU.', hyDesc: 'Կազմիր բառերի շղթա՝ վերջին տառից սկսելով նոր բառ։', level: 'A2–B2', icon: Link2 },
  { id: 'sopa-letras', runner: 'A', group: 'intelectual', tag: 'palabras', number: 4, title: 'Sopa de letras', hyTitle: 'Տառերի ապուր', desc: 'Encuentra palabras ocultas en 8 tableros temáticos y de los programas.', hyDesc: 'Գտիր թաքնված բառերը 8 թեմատիկ և հաղորդումների տախտակներում։', level: 'A1–B1', icon: Search },
  { id: 'palabras-cruzadas', runner: 'A', group: 'intelectual', tag: 'palabras', number: 5, title: 'Palabras cruzadas', hyTitle: 'Խաչբառեր', desc: '5 crucigramas completos interactivos con pistas horizontales y verticales.', hyDesc: '5 ամբողջական ինտերակտիվ խաչբառ՝ հորիզոնական և ուղղահայաց հուշումներով։', level: 'A1–B1', icon: Grid3X3 },
  { id: 'memoria-visual', runner: 'A', group: 'intelectual', tag: 'memoria', number: 6, title: 'Memoria visual', hyTitle: 'Տեսողական հիշողություն', desc: 'Voltea cartas y empareja imágenes con su vocabulario español.', hyDesc: 'Բացիր քարտերը և գտիր պատկերների ու բառերի զույգերը։', level: 'A1–B1', icon: Layers },
  { id: 'que-tienen-comun', runner: 'A', group: 'intelectual', tag: 'memoria', number: 7, title: '¿Qué tienen en común?', hyTitle: 'Ի՞նչ ընդհանուր բան ունեն', desc: 'Deduce la conexión lógica o cultural que une cuatro palabras.', hyDesc: 'Գտիր չորս բառերը միավորող տրամաբանական կապը։', level: 'A1–B2', icon: Brain },
  { id: 'el-intruso', runner: 'A', group: 'intelectual', tag: 'memoria', number: 8, title: 'El intruso', hyTitle: 'Ավելորդ բառը', desc: 'Detecta qué palabra rompe la lógica del grupo y lee la explicación.', hyDesc: 'Գտիր այն բառը, որը չի համապատասխանում խմբին։', level: 'A1–B2', icon: Sparkles },
  { id: 'ordena-letras', runner: 'A', group: 'intelectual', tag: 'palabras', number: 9, title: 'Ordena las letras', hyTitle: 'Դասավորիր տառերը', desc: 'Reconstruye palabras desordenadas con ayuda de su pista.', hyDesc: 'Վերականգնիր խառնված տառերից ճիշտ բառը։', level: 'A1–B2', icon: Shuffle },
  { id: 'completa-frase', runner: 'A', group: 'intelectual', tag: 'palabras', number: 10, title: 'Completa la frase', hyTitle: 'Լրացրու նախադասությունը', desc: 'Elige el término exacto que encaja en el contexto de la oración.', hyDesc: 'Ընտրիր համատեքստին համապատասխանող ճիշտ բառը։', level: 'A1–B2', icon: Type },
  { id: 'adivinanzas', runner: 'B', group: 'intelectual', tag: 'memoria', number: 11, title: 'Adivinanzas', hyTitle: 'Հանելուկներ', desc: 'Acertijos clásicos y lógicos en español con pista opcional.', hyDesc: 'Դասական և տրամաբանական իսպաներեն հանելուկներ։', level: 'A1–B2', icon: Puzzle },
  { id: 'verdadero-falso', runner: 'B', group: 'intelectual', tag: 'memoria', number: 12, title: 'Verdadero o falso', hyTitle: 'Ճիշտ թե սխալ', desc: 'Evalúa afirmaciones sobre cultura, idioma y vida cotidiana.', hyDesc: 'Գնահատիր մշակույթի և լեզվի մասին պնդումները։', level: 'A1–B2', icon: Scale },
  { id: 'gran-concurso', runner: 'B', group: 'intelectual', tag: 'memoria', number: 13, title: 'El gran concurso', hyTitle: 'Մեծ վիկտորինա', desc: 'Trivial intelectual de 4 opciones con comodín 50:50.', hyDesc: 'Չորս տարբերակով ինտելեկտուալ վիկտորինա՝ 50:50 հուշումով։', level: 'A1–B2', icon: Crown },
  { id: 'contrarreloj', runner: 'B', group: 'intelectual', tag: 'numeros', number: 14, title: 'Contrarreloj (2 min)', hyTitle: 'Ժամանակի դեմ (2 րոպե)', desc: 'Competición relámpago de 120 segundos con multiplicador de rachas.', hyDesc: 'Երկու րոպեանոց արագ մրցույթ՝ շարքերի բոնուսով։', level: 'Sprint', icon: Clock },
  { id: 'adivina-numero', runner: 'B', group: 'intelectual', tag: 'numeros', number: 15, title: 'Adivina el número', hyTitle: 'Գուշակիր թիվը', desc: 'Domina los números en español desde el 1 hasta 1.000.000 con audio.', hyDesc: 'Սովորիր իսպաներեն թվերը 1-ից մինչև մեկ միլիոն՝ ձայնով։', level: '1–1M', icon: Hash },
  { id: 'desafio-matematico', runner: 'B', group: 'intelectual', tag: 'numeros', number: 16, title: 'Desafío matemático', hyTitle: 'Մաթեմատիկական մարտահրավեր', desc: 'Problemas matemáticos y cálculo mental redactados en español.', hyDesc: 'Իսպաներեն մաթեմատիկական խնդիրներ և բանավոր հաշվարկ։', level: 'A1–B1', icon: Calculator },
  { id: 'encuentra-pareja', runner: 'B', group: 'intelectual', tag: 'memoria', number: 17, title: 'Encuentra la pareja', hyTitle: 'Գտիր զույգը', desc: 'Asocia situaciones, expresiones y objetos con su correspondencia exacta.', hyDesc: 'Միացրու արտահայտություններն ու իրավիճակները իրենց զույգերին։', level: 'A1–B2', icon: Link2 },
  { id: 'memoria-palabras', runner: 'B', group: 'intelectual', tag: 'memoria', number: 18, title: 'Memoria de palabras', hyTitle: 'Բառերի հիշողություն', desc: 'Memoriza una lista durante 10 segundos y demuestra cuántas recuerdas.', hyDesc: 'Հիշիր բառերի ցանկը 10 վայրկյանում և ստուգիր հիշողությունդ։', level: 'A1–B2', icon: Brain },
  { id: 'ordena-historia', runner: 'B', group: 'intelectual', tag: 'memoria', number: 19, title: 'Ordena la historia', hyTitle: 'Դասավորիր պատմությունը', desc: 'Reconstruye el orden cronológico correcto de relatos cotidianos.', hyDesc: 'Վերականգնիր պատմության իրադարձությունների ճիշտ հերթականությունը։', level: 'A1–B2', icon: ListOrdered },
  { id: 'trabalenguas', runner: 'B', group: 'intelectual', tag: 'palabras', number: 20, title: 'Trabalenguas', hyTitle: 'Շուտասելուկներ', desc: 'Entrena fluidez y pronunciación española con audio y cronómetro.', hyDesc: 'Մարզիր իսպաներեն արտասանությունը ձայնով և վայրկյանաչափով։', level: 'A1–B2', icon: Mic },
  // Preserved classics from original Pasapalabra app
  { id: 'silla-azul', runner: 'B', group: 'clasico', tag: 'clasico', title: 'La silla azul', hyTitle: 'Կապույտ աթոռը', desc: 'Prueba oficial de acceso: elige una letra y resiste sin cometer 2 fallos.', hyDesc: 'Պաշտոնական փորձություն. ընտրիր տառ և մի՛ արա 2 սխալ։', level: 'Programa', icon: Crown },
  { id: 'pista-musical', runner: 'B', group: 'clasico', tag: 'clasico', title: 'La pista musical', hyTitle: 'Երաժշտական հուշում', desc: 'Escucha fragmentos reales de los Programas 1, 2 y 3 y acierta la canción.', hyDesc: 'Լսիր 1-ին, 2-րդ և 3-րդ հաղորդումների երաժշտական հատվածները և գուշակիր երգը։', level: 'P1–P3', icon: Music },
  { id: 'millonario', runner: 'B', group: 'clasico', tag: 'clasico', title: '¿Quién quiere ser millonario?', hyTitle: 'Ո՞վ է ուզում դառնալ միլիոնատեր', desc: 'Preguntas culturales y léxicas de los episodios del programa.', hyDesc: 'Հաղորդումների մշակութային և բառապաշարային հարցեր։', level: 'Programa', icon: Sparkles },
  { id: 'sinonimos-antonimos', runner: 'B', group: 'clasico', tag: 'clasico', title: 'Sinónimos y antónimos', hyTitle: 'Հոմանիշներ և հականիշներ', desc: 'Amplía tu precisión léxica identificando significados iguales y opuestos.', hyDesc: 'Ընդլայնիր բառապաշարդ՝ գտնելով հոմանիշներն ու հականիշները։', level: 'B1–B2', icon: Scale },
  { id: 'escucha-responde', runner: 'B', group: 'clasico', tag: 'clasico', title: 'Escucha y responde', hyTitle: 'Լսիր և պատասխանիր', desc: 'Entrena el oído escuchando preguntas en español natural.', hyDesc: 'Մարզիր լսողությունդ՝ լսելով իսպաներեն հարցեր։', level: 'Programa', icon: Headphones },
  { id: 'comprension-auditiva', runner: 'B', group: 'clasico', tag: 'clasico', title: 'Comprensión auditiva', hyTitle: 'Լսողական ընկալում', desc: 'Responde sobre escenas reales en vídeo de los programas de Pasapalabra.', hyDesc: 'Պատասխանիր հարցերին հաղորդումների իրական տեսահատվածների հիման վրա։', level: 'Programa', icon: Headphones },
];

interface GamesHubProps {
  playerName: string;
  soundEnabled: boolean;
  onSaveRecord: (record: GameRecord) => void;
  onTranslationOpened: () => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'todos' | 'intelectual' | 'clasico' | 'palabras' | 'memoria' | 'numeros'>('todos');

  const filteredGames = useMemo(() => {
    if (filter === 'todos') return ALL_GAMES;
    if (filter === 'intelectual' || filter === 'clasico') {
      return ALL_GAMES.filter((g) => g.group === filter);
    }
    return ALL_GAMES.filter((g) => g.tag === filter);
  }, [filter]);

  const activeGame = useMemo(() => ALL_GAMES.find((g) => g.id === activeGameId) || null, [activeGameId]);

  if (activeGame) {
    return (
      <div className="space-y-5">
        <div className="studio-card flex flex-wrap items-center justify-between gap-3 p-5 rounded-2xl">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setActiveGameId(null)}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-base font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Juegos
            </button>
            <div>
              <ClickTranslate
                es={activeGame.number ? `${activeGame.number}. ${activeGame.title}` : activeGame.title}
                hy={activeGame.hyTitle}
                onOpen={onTranslationOpened}
                className="font-display font-bold text-white text-xl"
              />
              <ClickTranslate
                es={activeGame.desc}
                hy={activeGame.hyDesc}
                onOpen={onTranslationOpened}
                className="text-sm sm:text-base text-slate-300"
              />
            </div>
          </div>
          <span className="font-mono text-sm text-amber-300 font-bold">{activeGame.level}</span>
        </div>

        {activeGame.runner === 'A' ? (
          <GamesPlayA
            gameId={activeGame.id}
            playerName={playerName}
            soundEnabled={soundEnabled}
            onSaveRecord={onSaveRecord}
            onTranslationOpened={onTranslationOpened}
            onBack={() => setActiveGameId(null)}
          />
        ) : (
          <GamesPlayB
            gameId={activeGame.id}
            playerName={playerName}
            soundEnabled={soundEnabled}
            onSaveRecord={onSaveRecord}
            onTranslationOpened={onTranslationOpened}
            onBack={() => setActiveGameId(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="studio-hero-stage p-6 sm:p-7 rounded-3xl flex flex-wrap items-end justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-sm font-mono text-amber-300 uppercase tracking-wider font-semibold">
            20 juegos intelectuales + 6 clásicos oficiales
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Juegos intelectuales en español
          </h2>
          <ClickTranslate
            es="Elige cualquier desafío para entrenar vocabulario, lógica, memoria, números y rapidez mental."
            hy="Ընտրիր ցանկացած խաղ՝ բառապաշարը, տրամաբանությունը, հիշողությունը, թվերն ու արագությունը մարզելու համար։"
            onOpen={onTranslationOpened}
            className="text-base text-slate-200 leading-relaxed"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'todos', label: 'Todos (26)' },
              { id: 'intelectual', label: '20 Intelectuales' },
              { id: 'clasico', label: 'Clásicos TV' },
              { id: 'palabras', label: 'Palabras' },
              { id: 'memoria', label: 'Memoria y lógica' },
              { id: 'numeros', label: 'Números y rapidez' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                filter === tab.id ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGames.map((g) => {
          const Icon = g.icon;
          return (
            <div
              key={g.id}
              onClick={() => setActiveGameId(g.id)}
              className="group studio-card studio-card-hover p-6 rounded-2xl cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-600/35 border border-sky-300/30 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-mono text-sky-300">
                    {g.number ? `#${String(g.number).padStart(2, '0')} · ` : 'Clásico · '}
                    <strong className="text-amber-300">{g.level}</strong>
                  </span>
                </div>
                <ClickTranslate
                  es={g.title}
                  hy={g.hyTitle}
                  onOpen={onTranslationOpened}
                  className="font-display font-bold text-white text-xl leading-snug"
                />
                <ClickTranslate
                  es={g.desc}
                  hy={g.hyDesc}
                  onOpen={onTranslationOpened}
                  className="text-sm sm:text-base text-slate-300 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-sky-400/15 flex items-center justify-between text-sm font-semibold text-sky-300 group-hover:text-amber-300 transition-colors">
                <span>Abrir desafío</span>
                <span>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
