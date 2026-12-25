import type { PistaMusicalItem, SopaBoard } from './types';

export interface ClueWordItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  answer: string;
  hyAnswer: string;
  clues: { es: string; hy: string }[];
}

export interface CrosswordEntry {
  num: number;
  dir: 'H' | 'V';
  row: number;
  col: number;
  answer: string;
  hyAnswer: string;
  clue: string;
  hyClue: string;
}

export interface CrosswordPuzzle {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  rows: number;
  cols: number;
  entries: CrosswordEntry[];
}

export interface CommonLinkItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  words: { es: string; hy: string }[];
  options: { es: string; hy: string; correct: boolean }[];
  explanation: string;
  hyExplanation: string;
}

export interface RiddleItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  riddle: string;
  hyRiddle: string;
  hint: string;
  hyHint: string;
  answer: string;
  hyAnswer: string;
  options: { es: string; hy: string }[];
}

export interface StoryOrderPuzzle {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  steps: { id: string; es: string; hy: string }[]; // Correct chronological order
}

export interface TrabalenguasItem {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  focusSound: string;
  text: string;
  hyText: string;
  tip: string;
  hyTip: string;
  targetSec: number;
}

export interface PairDeck {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  pairs: { id: string; leftEs: string; leftHy: string; rightEs: string; rightHy: string }[];
}

export interface VisualMemoryDeck {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1';
  items: { id: string; symbol: string; es: string; hy: string }[];
}

export interface GranConcursoQuestion {
  id: string;
  category: string;
  hyCategory: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  prompt: string;
  hyPrompt: string;
  options: { es: string; hy: string; correct: boolean }[];
  explanation: string;
  hyExplanation: string;
}

export interface TrueFalseItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  statement: string;
  hyStatement: string;
  isTrue: boolean;
  explanation: string;
  hyExplanation: string;
}

export interface FillBlankItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  sentence: string;
  hySentence: string;
  answer: string;
  hyAnswer: string;
  options: { es: string; hy: string }[];
  explanation: string;
  hyExplanation: string;
}

export interface IntrusoItem {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  topic: string;
  hyTopic: string;
  items: { es: string; hy: string; isIntruder: boolean }[];
  explanation: string;
  hyExplanation: string;
}

// 1. Una pista, una palabra (24 palabras con 3 pistas progresivas)
export const CLUE_WORD_ITEMS: ClueWordItem[] = [
  {
    id: 'cw-1', level: 'A1', answer: 'Paraguas', hyAnswer: 'Հովանոց',
    clues: [
      { es: 'Suele quedarse olvidado en cafeterías y autobuses.', hy: 'Հաճախ մոռացվում է սրճարաններում և ավտոբուսներում։' },
      { es: 'Se abre en forma de cúpula cuando el cielo está gris.', hy: 'Բացվում է գմբեթի նման, երբ երկինքը մռայլ է։' },
      { es: 'Te protege directamente de la lluvia.', hy: 'Անմիջապես պաշտպանում է քեզ անձրևից։' },
    ],
  },
  {
    id: 'cw-2', level: 'A1', answer: 'Reloj', hyAnswer: 'Ժամացույց',
    clues: [
      { es: 'Puede llevarse en la muñeca o colgarse en la pared.', hy: 'Կարելի է կրել դաստակին կամ կախել պատից։' },
      { es: 'Tiene agujas o números digitales que nunca descansan.', hy: 'Ունի սլաքներ կամ թվային թվեր, որոնք երբեք չեն կանգնում։' },
      { es: 'Sirve para saber exactamente qué hora es.', hy: 'Ծառայում է ճշգրիտ ժամը իմանալու համար։' },
    ],
  },
  {
    id: 'cw-3', level: 'A1', answer: 'Pasaporte', hyAnswer: 'Անձնագիր',
    clues: [
      { es: 'Se guarda con mucho cuidado antes de ir al aeropuerto.', hy: 'Շատ ուշադիր է պահվում օդանավակայան գնալուց առաջ։' },
      { es: 'Tiene tu fotografía, tu nacionalidad y páginas para sellos.', hy: 'Ունի քո լուսանկարը, քաղաքացիությունը և կնիքների էջեր։' },
      { es: 'Es el documento oficial para cruzar fronteras internacionales.', hy: 'Պաշտոնական փաստաթուղթ է՝ միջազգային սահմաններ հատելու համար։' },
    ],
  },
  {
    id: 'cw-4', level: 'A1', answer: 'Guitarra', hyAnswer: 'Կիթառ',
    clues: [
      { es: 'Es protagonista en el flamenco y en muchas canciones españolas.', hy: 'Գլխավոր գործիքն է ֆլամենկոյում և շատ իսպանական երգերում։' },
      { es: 'Tiene una caja de madera y seis cuerdas.', hy: 'Ունի փայտե իրան և վեց լար։' },
      { es: 'Instrumento musical que se toca rasgueando o punteando con los dedos.', hy: 'Երաժշտական գործիք, որը նվագում են մատներով լարերին դիպչելով։' },
    ],
  },
  {
    id: 'cw-5', level: 'A2', answer: 'Semáforo', hyAnswer: 'Լուսացույց',
    clues: [
      { es: 'Está en casi todos los cruces importantes de la ciudad.', hy: 'Գտնվում է քաղաքի գրեթե բոլոր կարևոր խաչմերուկներում։' },
      { es: 'Habla sin palabras mediante tres colores muy claros.', hy: 'Խոսում է առանց բառերի՝ երեք հստակ գույներով։' },
      { es: 'Rojo para parar, ámbar precaución y verde para pasar.', hy: 'Կարմիր՝ կանգնել, դեղին՝ զգուշանալ, կանաչ՝ անցնել։' },
    ],
  },
  {
    id: 'cw-6', level: 'A2', answer: 'Tortilla', hyAnswer: 'Տորտիլյա (իսպանական ձվածեղ)',
    clues: [
      { es: 'Divide a toda España en un debate eterno: con o sin cebolla.', hy: 'Ամբողջ Իսպանիային բաժանում է հավերժական վեճի՝ սոխո՞վ, թե՞ առանց սոխի։' },
      { es: 'Se prepara en la sartén y hay que darle la vuelta con un plato.', hy: 'Պատրաստվում է թավայում և ափսեով պետք է շրջել։' },
      { es: 'Plato español famoso hecho con patatas, huevo y aceite de oliva.', hy: 'Հայտնի իսպանական ուտեստ՝ կարտոֆիլով, ձվով և ձիթայուղով։' },
    ],
  },
  {
    id: 'cw-7', level: 'A2', answer: 'Biblioteca', hyAnswer: 'Գրադարան',
    clues: [
      { es: 'En este lugar el silencio es una regla de oro.', hy: 'Այս վայրում լռությունը ոսկե կանոն է։' },
      { es: 'Tiene largas estanterías ordenadas por temas y autores.', hy: 'Ունի երկար դարակաշարեր՝ դասավորված ըստ թեմաների և հեղինակների։' },
      { es: 'Edificio donde puedes estudiar y tomar libros prestados.', hy: 'Շենք, որտեղ կարող ես սովորել և գրքեր վերցնել կարդալու համար։' },
    ],
  },
  {
    id: 'cw-8', level: 'A2', answer: 'Brújula', hyAnswer: 'Կողմնացույց',
    clues: [
      { es: 'Fue indispensable para navegantes y exploradores antiguos.', hy: 'Անփոխարինելի էր հին ծովագնացների և հետազոտողների համար։' },
      { es: 'Funciona gracias al magnetismo de la Tierra.', hy: 'Աշխատում է Երկրի մագնիսականության շնորհիվ։' },
      { es: 'Su aguja señala siempre hacia el norte.', hy: 'Նրա սլաքը միշտ ցույց է տալիս դեպի հյուսիս։' },
    ],
  },
  {
    id: 'cw-9', level: 'B1', answer: 'Sobremesa', hyAnswer: 'Ճաշից հետո սեղանի շուրջ զրույց',
    clues: [
      { es: 'Es una tradición muy querida en España y Latinoamérica.', hy: 'Շատ սիրված ավանդույթ է Իսպանիայում և Լատինական Ամերիկայում։' },
      { es: 'Suele acompañarse de café, risas y largas charlas.', hy: 'Սովորաբար ուղեկցվում է սուրճով, ծիծաղով և երկար զրույցներով։' },
      { es: 'Tiempo que se pasa conversando en la mesa después de terminar de comer.', hy: 'Ուտելն ավարտելուց հետո սեղանի շուրջ զրուցելու ժամանակը։' },
    ],
  },
  {
    id: 'cw-10', level: 'B1', answer: 'Volcán', hyAnswer: 'Հրաբուխ',
    clues: [
      { es: 'Puede permanecer dormido durante siglos enteros.', hy: 'Կարող է քնած մնալ ամբողջ դարեր։' },
      { es: 'El Teide, en Tenerife, es el más alto de España.', hy: 'Տեներֆեի Տեյդեն Իսպանիայի ամենաբարձրն է։' },
      { es: 'Montaña con cráter capaz de expulsar lava y cenizas.', hy: 'Խառնարանով լեռ, որը կարող է լավա և մոխիր ժայթքել։' },
    ],
  },
  {
    id: 'cw-11', level: 'B1', answer: 'Camaleón', hyAnswer: 'Քամելեոն',
    clues: [
      { es: 'Mueve sus dos ojos de manera independiente.', hy: 'Իր երկու աչքերը շարժում է միմյանցից անկախ։' },
      { es: 'Captura insectos con una lengua sorprendentemente larga.', hy: 'Միջատներին որսում է զարմանալիորեն երկար լեզվով։' },
      { es: 'Reptil célebre por cambiar el color de su piel para camuflarse.', hy: 'Սողուն, որը հայտնի է քողարկվելու համար մաշկի գույնը փոխելով։' },
    ],
  },
  {
    id: 'cw-12', level: 'B1', answer: 'Aduana', hyAnswer: 'Մաքսատուն',
    clues: [
      { es: 'Se encuentra en aeropuertos internacionales, puertos y fronteras.', hy: 'Գտնվում է միջազգային օդանավակայաններում, նավահանգիստներում և սահմաններին։' },
      { es: 'Allí se declaran objetos de valor o mercancías importadas.', hy: 'Այնտեղ հայտարարագրվում են արժեքավոր իրեր կամ ներմուծվող ապրանքներ։' },
      { es: 'Oficina pública encargada de controlar lo que entra y sale de un país.', hy: 'Պետական ծառայություն, որը վերահսկում է երկիր մտնող և դուրս եկող ապրանքները։' },
    ],
  },
  {
    id: 'cw-13', level: 'B2', answer: 'Etimología', hyAnswer: 'Ստուգաբանություն',
    clues: [
      { es: 'En Pasapalabra el presentador suele contar curiosidades de esta disciplina.', hy: '«Պասապալաբրայում» հաղորդավարը հաճախ հետաքրքիր փաստեր է պատմում այս գիտությունից։' },
      { es: 'Nos explica, por ejemplo, que «mapa» viene de la palabra latina para pañuelo.', hy: 'Օրինակ՝ բացատրում է, որ «mapa»-ն ծագել է լատիներեն «թաշկինակ» բառից։' },
      { es: 'Estudio del origen histórico y evolución de las palabras.', hy: 'Բառերի պատմական ծագման և զարգացման ուսումնասիրություն։' },
    ],
  },
  {
    id: 'cw-14', level: 'B2', answer: 'Maridaje', hyAnswer: 'Գինու և ուտեստի համադրություն',
    clues: [
      { es: 'Es la especialidad principal de un buen sumiller.', hy: 'Լավ սոմելյեի գլխավոր մասնագիտացումն է։' },
      { es: 'Busca potenciar los sabores sin que la bebida opaque el plato.', hy: 'Նպատակ ունի ընդգծել համերը՝ առանց խմիչքով ուտեստը ճնշելու։' },
      { es: 'Combinación armoniosa entre un vino y una comida determinada.', hy: 'Գինու և որոշակի ուտեստի ներդաշնակ համադրություն։' },
    ],
  },
  {
    id: 'cw-15', level: 'B2', answer: 'Paradoja', hyAnswer: 'Պարադոքս',
    clues: [
      { es: 'Hace pensar dos veces porque desafía la lógica aparente.', hy: 'Ստիպում է երկու անգամ մտածել, քանի որ մարտահրավեր է նետում թվացյալ տրամաբանությանը։' },
      { es: 'Ejemplo célebre: «Solo sé que no sé nada».', hy: 'Հայտնի օրինակ՝ «Ես գիտեմ միայն այն, որ ոչինչ չգիտեմ»։' },
      { es: 'Expresión aparentemente contradictoria que encierra una verdad profunda.', hy: 'Թվացյալ հակասական արտահայտություն, որը խորը ճշմարտություն է պարունակում։' },
    ],
  },
  {
    id: 'cw-16', level: 'B2', answer: 'Sostenible', hyAnswer: 'Կայուն / էկոլոգիապես անվտանգ',
    clues: [
      { es: 'Palabra clave en arquitectura, turismo y ecología moderna.', hy: 'Կարևոր բառ ժամանակակից ճարտարապետության, տուրիզմի և էկոլոգիայի մեջ։' },
      { es: 'Busca satisfacer necesidades presentes sin dañar a las futuras generaciones.', hy: 'Ձգտում է բավարարել ներկա կարիքները՝ չվնասելով ապագա սերունդներին։' },
      { es: 'Que puede mantenerse a largo plazo respetando los recursos naturales.', hy: 'Որը կարող է պահպանվել երկարաժամկետ՝ պահպանելով բնական ռեսուրսները։' },
    ],
  },
];

// 2. Palabras encadenadas — banco amplio de palabras válidas con traducción al armenio
export const CHAIN_DICTIONARY: { word: string; hy: string; topic: string }[] = [
  { word: 'casa', hy: 'տուն', topic: 'Hogar' }, { word: 'sapo', hy: 'դոդոշ', topic: 'Animales' },
  { word: 'pomo', hy: 'դռան բռնակ', topic: 'Hogar' }, { word: 'moto', hy: 'մոտոցիկլետ', topic: 'Transporte' },
  { word: 'tomate', hy: 'լոլիկ', topic: 'Cocina' }, { word: 'tenedor', hy: 'պատառաքաղ', topic: 'Restaurante' },
  { word: 'dormir', hy: 'քնել', topic: 'Cotidiano' }, { word: 'mirador', hy: 'դիտակետ', topic: 'Viajes' },
  { word: 'dorado', hy: 'ոսկեգույն', topic: 'Colores' }, { word: 'domingo', hy: 'կիրակի', topic: 'Tiempo' },
  { word: 'goloso', hy: 'քաղցրասեր', topic: 'Cocina' }, { word: 'sopa', hy: 'ապուր', topic: 'Restaurante' },
  { word: 'pato', hy: 'բադ', topic: 'Animales' }, { word: 'torre', hy: 'աշտարակ', topic: 'Ciudad' },
  { word: 'reloj', hy: 'ժամացույց', topic: 'Cotidiano' }, { word: 'ojera', hy: 'աչքի տակի շրջանակ', topic: 'Salud' },
  { word: 'rama', hy: 'ճյուղ', topic: 'Naturaleza' }, { word: 'maleta', hy: 'ճամպրուկ', topic: 'Viajes' },
  { word: 'taza', hy: 'գավաթ', topic: 'Cafetería' }, { word: 'zapato', hy: 'կոշիկ', topic: 'Compras' },
  { word: 'toro', hy: 'ցուլ', topic: 'Animales' }, { word: 'roca', hy: 'ժայռ', topic: 'Naturaleza' },
  { word: 'café', hy: 'սուրճ', topic: 'Cafetería' }, { word: 'feliz', hy: 'երջանիկ', topic: 'Emociones' },
  { word: 'izquierda', hy: 'ձախ', topic: 'Ciudad' }, { word: 'dama', hy: 'տիկին', topic: 'Cultura' },
  { word: 'mapa', hy: 'քարտեզ', topic: 'Viajes' }, { word: 'panadero', hy: 'հացթուխ', topic: 'Profesiones' },
  { word: 'rosa', hy: 'վարդ', topic: 'Naturaleza' }, { word: 'salmón', hy: 'սաղմոն', topic: 'Cocina' },
  { word: 'moneda', hy: 'մետաղադրամ', topic: 'Compras' }, { word: 'danza', hy: 'պար', topic: 'Cultura' },
  { word: 'zanahoria', hy: 'գազար', topic: 'Cocina' }, { word: 'amigo', hy: 'ընկեր', topic: 'Cotidiano' },
  { word: 'goma', hy: 'ռետին', topic: 'Escuela' }, { word: 'manzana', hy: 'խնձոր', topic: 'Frutas' },
  { word: 'naranja', hy: 'նարինջ', topic: 'Frutas' }, { word: 'jamón', hy: 'խոզապուխտ', topic: 'Cocina' },
  { word: 'montaña', hy: 'լեռ', topic: 'Naturaleza' }, { word: 'ñandú', hy: 'նանդու (թռչուն)', topic: 'Animales' },
  { word: 'ducha', hy: 'ցնցուղ', topic: 'Hotel' }, { word: 'chaleco', hy: 'ժիլետ', topic: 'Compras' },
  { word: 'cocina', hy: 'խոհանոց', topic: 'Cocina' }, { word: 'naturaleza', hy: 'բնություն', topic: 'Naturaleza' },
  { word: 'zafiro', hy: 'շափյուղա', topic: 'Cultura' }, { word: 'roble', hy: 'կաղնի', topic: 'Naturaleza' },
  { word: 'león', hy: 'առյուծ', topic: 'Animales' }, { word: 'nube', hy: 'ամպ', topic: 'Naturaleza' },
  { word: 'beso', hy: 'համբույր', topic: 'Emociones' }, { word: 'sol', hy: 'արև', topic: 'Naturaleza' },
  { word: 'luna', hy: 'լուսին', topic: 'Naturaleza' }, { word: 'barco', hy: 'նավ', topic: 'Viajes' },
  { word: 'copa', hy: 'գավաթ / բաժակ', topic: 'Restaurante' }, { word: 'paloma', hy: 'աղավնի', topic: 'Animales' },
  { word: 'madera', hy: 'փայտ', topic: 'Materiales' }, { word: 'ratón', hy: 'մուկ', topic: 'Animales' },
  { word: 'noche', hy: 'գիշեր', topic: 'Tiempo' }, { word: 'helado', hy: 'պաղպաղակ', topic: 'Cafetería' },
  { word: 'doce', hy: 'տասներկու', topic: 'Números' }, { word: 'cebolla', hy: 'սոխ', topic: 'Cocina' },
  { word: 'llave', hy: 'բանալի', topic: 'Hotel' }, { word: 'verano', hy: 'ամառ', topic: 'Tiempo' },
  { word: 'novela', hy: 'վեպ', topic: 'Cultura' }, { word: 'lago', hy: 'լիճ', topic: 'Naturaleza' },
  { word: 'gorra', hy: 'կեպի', topic: 'Compras' }, { word: 'radio', hy: 'ռադիո', topic: 'Cultura' },
  { word: 'oliva', hy: 'ձիթապտուղ', topic: 'Cocina' }, { word: 'vaso', hy: 'բաժակ', topic: 'Restaurante' },
  { word: 'sombrero', hy: 'գլխարկ', topic: 'Compras' }, { word: 'río', hy: 'գետ', topic: 'Naturaleza' },
  { word: 'oro', hy: 'ոսկի', topic: 'Cultura' }, { word: 'oso', hy: 'արջ', topic: 'Animales' },
  { word: 'silla', hy: 'աթոռ', topic: 'Hogar' }, { word: 'agua', hy: 'ջուր', topic: 'Bebidas' },
  { word: 'avión', hy: 'ինքնաթիռ', topic: 'Aeropuerto' }, { word: 'nieve', hy: 'ձյուն', topic: 'Naturaleza' },
  { word: 'velero', hy: 'առագաստանավ', topic: 'Viajes' }, { word: 'ropa', hy: 'հագուստ', topic: 'Compras' },
  { word: 'parque', hy: 'այգի', topic: 'Ciudad' }, { word: 'queso', hy: 'պանիր', topic: 'Cocina' },
  { word: 'sobre', hy: 'ծրար', topic: 'Oficina' }, { word: 'regalo', hy: 'նվեր', topic: 'Cotidiano' },
  { word: 'lobo', hy: 'գայլ', topic: 'Animales' }, { word: 'bosque', hy: 'անտառ', topic: 'Naturaleza' },
  { word: 'espejo', hy: 'հայելի', topic: 'Hogar' }, { word: 'jardín', hy: 'պարտեզ', topic: 'Hogar' },
  { word: 'dinero', hy: 'գումար', topic: 'Compras' }, { word: 'rueda', hy: 'անիվ', topic: 'Transporte' },
  { word: 'arena', hy: 'ավազ', topic: 'Playa' }, { word: 'nariz', hy: 'քիթ', topic: 'Cuerpo' },
  { word: 'zumo', hy: 'հյութ', topic: 'Cafetería' }, { word: 'mesa', hy: 'սեղան', topic: 'Hogar' },
  { word: 'salsa', hy: 'սոուս', topic: 'Cocina' }, { word: 'sandía', hy: 'ձմերուկ', topic: 'Frutas' },
  { word: 'árbol', hy: 'ծառ', topic: 'Naturaleza' }, { word: 'libro', hy: 'գիրք', topic: 'Cultura' },
  { word: 'broma', hy: 'կատակ', topic: 'Cotidiano' }, { word: 'mariposa', hy: 'թիթեռ', topic: 'Animales' },
  { word: 'sabio', hy: 'իմաստուն', topic: 'Cultura' }, { word: 'otoño', hy: 'աշուն', topic: 'Tiempo' },
  { word: 'hotel', hy: 'հյուրանոց', topic: 'Hotel' }, { word: 'teléfono', hy: 'հեռախոս', topic: 'Tecnología' },
  { word: 'nota', hy: 'նոտա / գնահատական', topic: 'Escuela' }, { word: 'taxi', hy: 'տաքսի', topic: 'Transporte' },
  { word: 'isla', hy: 'կղզի', topic: 'Viajes' }, { word: 'lápiz', hy: 'մատիտ', topic: 'Escuela' },
  { word: 'estrella', hy: 'աստղ', topic: 'Naturaleza' }, { word: 'almuerzo', hy: 'ճաշ', topic: 'Restaurante' },
  { word: 'zorro', hy: 'աղվես', topic: 'Animales' }, { word: 'camisa', hy: 'վերնաշապիկ', topic: 'Compras' },
  { word: 'sal', hy: 'աղ', topic: 'Cocina' }, { word: 'alegre', hy: 'ուրախ', topic: 'Emociones' },
  { word: 'fresa', hy: 'ելակ', topic: 'Frutas' }, { word: 'sábana', hy: 'սավան', topic: 'Hotel' },
  { word: 'nave', hy: 'նավ / տիեզերանավ', topic: 'Viajes' }, { word: 'viento', hy: 'քամի', topic: 'Naturaleza' },
  { word: 'puerta', hy: 'դուռ', topic: 'Hogar' }, { word: 'tarde', hy: 'կեսօրից հետո', topic: 'Tiempo' },
  { word: 'desayuno', hy: 'նախաճաշ', topic: 'Cocina' }, { word: 'norte', hy: 'հյուսիս', topic: 'Viajes' },
  { word: 'teatro', hy: 'թատրոն', topic: 'Ciudad' }, { word: 'tren', hy: 'գնացք', topic: 'Transporte' },
  { word: 'escuela', hy: 'դպրոց', topic: 'Escuela' }, { word: 'plaza', hy: 'հրապարակ', topic: 'Ciudad' },
  { word: 'azúcar', hy: 'շաքար', topic: 'Cafetería' }, { word: 'carta', hy: 'ճաշացանկ / նամակ', topic: 'Restaurante' },
  { word: 'playa', hy: 'լողափ', topic: 'Viajes' }, { word: 'amigo', hy: 'ընկեր', topic: 'Cotidiano' },
  { word: 'fútbol', hy: 'ֆուտբոլ', topic: 'Deporte' }, { word: 'balón', hy: 'գնդակ', topic: 'Deporte' },
  { word: 'estadio', hy: 'մարզադաշտ', topic: 'Deporte' }, { word: 'camino', hy: 'ճանապարհ', topic: 'Viajes' },
];

// 3. Palabras cruzadas (6 crucigramas reales jugables con coordenadas verificadas)
export const CROSSWORD_PUZZLES: CrosswordPuzzle[] = [
  {
    id: 'cw-grid-1',
    title: 'En el restaurante y la cafetería',
    hyTitle: 'Ռեստորանում և սրճարանում',
    level: 'A1',
    rows: 9,
    cols: 8,
    entries: [
      { num: 1, dir: 'H', row: 0, col: 0, answer: 'CAFE', hyAnswer: 'Սուրճ', clue: 'Bebida caliente muy típica en el desayuno.', hyClue: 'Նախաճաշի շատ տարածված տաք ըմպելիք։' },
      { num: 2, dir: 'V', row: 0, col: 0, answer: 'CARTA', hyAnswer: 'Ճաշացանկ', clue: 'Lista de platos y precios en el restaurante.', hyClue: 'Ուտեստների և գների ցանկ ռեստորանում։' },
      { num: 3, dir: 'V', row: 0, col: 3, answer: 'ENSALADA', hyAnswer: 'Աղցան', clue: 'Plato frío de lechuga, tomate y aceite de oliva.', hyClue: 'Սառը ուտեստ՝ հազարով, լոլիկով և ձիթայուղով։' },
      { num: 4, dir: 'H', row: 3, col: 0, answer: 'TAPA', hyAnswer: 'Տապա / փոքր նախուտեստ', clue: 'Pequeña porción de comida que acompaña a una bebida en España.', hyClue: 'Իսպանիայում ըմպելիքի հետ մատուցվող փոքր նախուտեստ։' },
      { num: 5, dir: 'H', row: 5, col: 3, answer: 'ARROZ', hyAnswer: 'Բրինձ', clue: 'Cereal blanco fundamental para preparar una paella.', hyClue: 'Սպիտակ հացահատիկ՝ պաելյա պատրաստելու հիմնական բաղադրիչը։' },
      { num: 6, dir: 'V', row: 5, col: 7, answer: 'ZUMO', hyAnswer: 'Հյութ', clue: 'Bebida natural exprimida de frutas como la naranja.', hyClue: 'Մրգերից քամված բնական հյութ, օրինակ՝ նարնջի։' },
    ],
  },
  {
    id: 'cw-grid-2',
    title: 'Viajes y aeropuerto',
    hyTitle: 'Ճամփորդություններ և օդանավակայան',
    level: 'A2',
    rows: 8,
    cols: 8,
    entries: [
      { num: 1, dir: 'H', row: 0, col: 1, answer: 'AVION', hyAnswer: 'Ինքնաթիռ', clue: 'Vehículo con alas que cruza continentes.', hyClue: 'Թևերով փոխադրամիջոց, որը հատում է մայրցամաքները։' },
      { num: 2, dir: 'V', row: 0, col: 2, answer: 'VUELO', hyAnswer: 'Թռիչք', clue: 'Trayecto aéreo entre dos aeropuertos.', hyClue: 'Օդային ուղևորություն երկու օդանավակայանների միջև։' },
      { num: 3, dir: 'H', row: 2, col: 2, answer: 'EURO', hyAnswer: 'Եվրո', clue: 'Moneda oficial que se utiliza en España.', hyClue: 'Իսպանիայում օգտագործվող պաշտոնական արժույթը։' },
      { num: 4, dir: 'H', row: 4, col: 1, answer: 'HOTEL', hyAnswer: 'Հյուրանոց', clue: 'Edificio donde se alojan los viajeros y turistas.', hyClue: 'Շենք, որտեղ գիշերում են ճանապարհորդներն ու զբոսաշրջիկները։' },
      { num: 5, dir: 'V', row: 4, col: 5, answer: 'LAGO', hyAnswer: 'Լիճ', clue: 'Gran masa natural de agua dulce rodeada de tierra.', hyClue: 'Ցամաքով շրջապատված քաղցրահամ ջրի մեծ ավազան։' },
      { num: 6, dir: 'H', row: 7, col: 2, answer: 'FARO', hyAnswer: 'Փարոս', clue: 'Torre luminosa en la costa que guía a los barcos.', hyClue: 'Ափին կանգնած լուսավոր աշտարակ, որը ուղղորդում է նավերին։' },
    ],
  },
  {
    id: 'cw-grid-3',
    title: 'La ciudad y el transporte',
    hyTitle: 'Քաղաքը և տրանսպորտը',
    level: 'A2',
    rows: 8,
    cols: 8,
    entries: [
      { num: 1, dir: 'H', row: 0, col: 1, answer: 'METRO', hyAnswer: 'Մետրո', clue: 'Tren subterráneo rápido de la ciudad.', hyClue: 'Քաղաքի արագ ստորգետնյա գնացքը։' },
      { num: 2, dir: 'V', row: 0, col: 1, answer: 'MAPA', hyAnswer: 'Քարտեզ', clue: 'Plano para orientarse y no perderse.', hyClue: 'Քարտեզ՝ կողմնորոշվելու և չմոլորվելու համար։' },
      { num: 3, dir: 'V', row: 0, col: 3, answer: 'TAXI', hyAnswer: 'Տաքսի', clue: 'Coche con conductor y taxímetro.', hyClue: 'Վարորդով և սակաչափով ավտոմեքենա։' },
      { num: 4, dir: 'H', row: 3, col: 1, answer: 'AVION', hyAnswer: 'Ինքնաթիռ', clue: 'Transporte aéreo más veloz para largas distancias.', hyClue: 'Ամենաարագ օդային տրանսպորտը երկար տարածությունների համար։' },
      { num: 5, dir: 'V', row: 3, col: 5, answer: 'NORTE', hyAnswer: 'Հյուսիս', clue: 'Punto cardinal opuesto al sur en la brújula.', hyClue: 'Հորիզոնի կողմ՝ հարավի հակառակ ուղղությամբ։' },
      { num: 6, dir: 'H', row: 7, col: 1, answer: 'CALLE', hyAnswer: 'Փողոց', clue: 'Vía pública entre edificios en una ciudad o pueblo.', hyClue: 'Քաղաքի կամ գյուղի շենքերի միջև անցնող հանրային ճանապարհ։' },
    ],
  },
  {
    id: 'cw-grid-4',
    title: 'La cocina española',
    hyTitle: 'Իսպանական խոհանոցը',
    level: 'B1',
    rows: 8,
    cols: 8,
    entries: [
      { num: 1, dir: 'H', row: 0, col: 1, answer: 'SARTEN', hyAnswer: 'Թավա', clue: 'Utensilio plano donde se fríen patatas y tortilla.', hyClue: 'Հարթ թավա՝ կարտոֆիլ և տորտիլյա տապակելու համար։' },
      { num: 2, dir: 'V', row: 0, col: 1, answer: 'SALSA', hyAnswer: 'Սոուս', clue: 'Mezcla líquida sabrosa que acompaña a la pasta.', hyClue: 'Համեղ հեղուկ՝ մակարոնի կամ մսի հետ։' },
      { num: 3, dir: 'V', row: 0, col: 3, answer: 'RECETA', hyAnswer: 'Բաղադրատոմս', clue: 'Instrucciones paso a paso para cocinar un plato.', hyClue: 'Քայլ առ քայլ հրահանգներ՝ ուտեստ պատրաստելու համար։' },
      { num: 4, dir: 'H', row: 2, col: 1, answer: 'LECHE', hyAnswer: 'Կաթ', clue: 'Bebida blanca nutritiva esencial para flanes y café.', hyClue: 'Սպիտակ սննդարար ըմպելիք՝ ֆլանի և սուրճի համար։' },
      { num: 5, dir: 'H', row: 5, col: 2, answer: 'HARINA', hyAnswer: 'Ալյուր', clue: 'Polvo de trigo esencial para masa de pizza.', hyClue: 'Ցորենի ալյուր՝ պիցցայի խմորի համար։' },
      { num: 6, dir: 'V', row: 5, col: 7, answer: 'AJO', hyAnswer: 'Սխտոր', clue: 'Bulbo aromático en dientes muy usado en sofritos.', hyClue: 'Անուշաբույր պճեղավոր բույս՝ իսպանական խոհանոցում շատ տարածված։' },
    ],
  },
  {
    id: 'cw-grid-5',
    title: 'Naturaleza y animales',
    hyTitle: 'Բնություն և կենդանիներ',
    level: 'B1',
    rows: 8,
    cols: 8,
    entries: [
      { num: 1, dir: 'H', row: 0, col: 1, answer: 'BOSQUE', hyAnswer: 'Անտառ', clue: 'Lugar natural lleno de árboles y fauna.', hyClue: 'Ծառերով և կենդանիներով հարուստ բնական տարածք։' },
      { num: 2, dir: 'V', row: 0, col: 1, answer: 'BUHO', hyAnswer: 'Բու', clue: 'Ave nocturna de grandes ojos.', hyClue: 'Մեծ աչքերով գիշերային թռչուն։' },
      { num: 3, dir: 'V', row: 0, col: 3, answer: 'SOL', hyAnswer: 'Արև', clue: 'Estrella que ilumina nuestro planeta.', hyClue: 'Մեր մոլորակը լուսավորող աստղը։' },
      { num: 4, dir: 'H', row: 2, col: 1, answer: 'HILO', hyAnswer: 'Թել', clue: 'Hebra fina como la de una telaraña.', hyClue: 'Բարակ թել, ինչպես սարդոստայնինը։' },
      { num: 5, dir: 'V', row: 2, col: 4, answer: 'OSO', hyAnswer: 'Արջ', clue: 'Gran mamífero peludo que hiberna en invierno.', hyClue: 'Մեծ մորթե կաթնասուն, որը ձմռանը քնում է։' },
      { num: 6, dir: 'H', row: 4, col: 3, answer: 'LOBO', hyAnswer: 'Գայլ', clue: 'Mamífero salvaje pariente del perro que aúlla en manada.', hyClue: 'Շան վայրի ազգական, որը ոհմակով ոռնում է։' },
      { num: 7, dir: 'V', row: 4, col: 6, answer: 'ORCA', hyAnswer: 'Խոյադելֆին (Օրկա)', clue: 'Gran cetáceo marino blanco y negro.', hyClue: 'Սև ու սպիտակ խոշոր ծովային կաթնասուն։' },
      { num: 8, dir: 'H', row: 7, col: 1, answer: 'AGUILA', hyAnswer: 'Արծիվ', clue: 'Gran ave rapaz de vista extraordinaria.', hyClue: 'Սուր տեսողությամբ մեծ գիշատիչ թռչուն։' },
    ],
  },
];

// 4. Memoria visual (4 tableros temáticos con símbolos, palabra española y traducción armenia)
export const VISUAL_MEMORY_DECKS: VisualMemoryDeck[] = [
  {
    id: 'vm-cocina', title: 'Cocina y sabores', hyTitle: 'Խոհանոց և համեր', level: 'A1',
    items: [
      { id: 'v1', symbol: '🍕', es: 'Pizza', hy: 'Պիցցա' },
      { id: 'v2', symbol: '🍳', es: 'Tortilla', hy: 'Ձվածեղ / տորտիլյա' },
      { id: 'v3', symbol: '🥗', es: 'Ensalada', hy: 'Աղցան' },
      { id: 'v4', symbol: '🍝', es: 'Pasta', hy: 'Մակարոնեղեն' },
      { id: 'v5', symbol: '☕', es: 'Café', hy: 'Սուրճ' },
      { id: 'v6', symbol: '🧀', es: 'Queso', hy: 'Պանիր' },
      { id: 'v7', symbol: '🍅', es: 'Tomate', hy: 'Լոլիկ' },
      { id: 'v8', symbol: '🍋', es: 'Limón', hy: 'Կիտրոն' },
    ],
  },
  {
    id: 'vm-viajes', title: 'Viajes y ciudad', hyTitle: 'Ճամփորդություն և քաղաք', level: 'A2',
    items: [
      { id: 't1', symbol: '✈️', es: 'Avión', hy: 'Ինքնաթիռ' },
      { id: 't2', symbol: '🧳', es: 'Maleta', hy: 'Ճամպրուկ' },
      { id: 't3', symbol: '🏨', es: 'Hotel', hy: 'Հյուրանոց' },
      { id: 't4', symbol: '🚕', es: 'Taxi', hy: 'Տաքսի' },
      { id: 't5', symbol: '🚆', es: 'Tren', hy: 'Գնացք' },
      { id: 't6', symbol: '🗺️', es: 'Mapa', hy: 'Քարտեզ' },
      { id: 't7', symbol: '🏖️', es: 'Playa', hy: 'Լողափ' },
      { id: 't8', symbol: '🧭', es: 'Brújula', hy: 'Կողմնացույց' },
    ],
  },
  {
    id: 'vm-animales', title: 'Fauna y naturaleza', hyTitle: 'Կենդանիներ և բնություն', level: 'A1',
    items: [
      { id: 'a1', symbol: '🦁', es: 'León', hy: 'Առյուծ' },
      { id: 'a2', symbol: '🐬', es: 'Delfín', hy: 'Դելֆին' },
      { id: 'a3', symbol: '🦉', es: 'Búho', hy: 'Բու' },
      { id: 'a4', symbol: '🐢', es: 'Tortuga', hy: 'Կրիա' },
      { id: 'a5', symbol: '🦊', es: 'Zorro', hy: 'Աղվես' },
      { id: 'a6', symbol: '🐝', es: 'Abeja', hy: 'Մեղու' },
      { id: 'a7', symbol: '🌋', es: 'Volcán', hy: 'Հրաբուխ' },
      { id: 'a8', symbol: '🌈', es: 'Arcoíris', hy: 'Ծիածան' },
    ],
  },
  {
    id: 'vm-futbol', title: 'Deporte y cultura', hyTitle: 'Սպորտ և մշակույթ', level: 'B1',
    items: [
      { id: 'f1', symbol: '⚽', es: 'Balón', hy: 'Գնդակ' },
      { id: 'f2', symbol: '🏟️', es: 'Estadio', hy: 'Մարզադաշտ' },
      { id: 'f3', symbol: '🏆', es: 'Trofeo', hy: 'Գավաթ' },
      { id: 'f4', symbol: '🎸', es: 'Guitarra', hy: 'Կիթառ' },
      { id: 'f5', symbol: '🎭', es: 'Teatro', hy: 'Թատրոն' },
      { id: 'f6', symbol: '📚', es: 'Biblioteca', hy: 'Գրադարան' },
      { id: 'f7', symbol: '🎨', es: 'Pintura', hy: 'Նկարչություն' },
      { id: 'f8', symbol: '🎬', es: 'Cine', hy: 'Կինո' },
    ],
  },
];

// 5. ¿Qué tienen en común? (16 retos de lógica léxica)
export const COMMON_LINK_ITEMS: CommonLinkItem[] = [
  {
    id: 'cl-1', level: 'A1',
    words: [
      { es: 'Cuchillo', hy: 'Դանակ' }, { es: 'Tenedor', hy: 'Պատառաքաղ' },
      { es: 'Cuchara', hy: 'Գդալ' }, { es: 'Cucharilla', hy: 'Թեյի գդալ' },
    ],
    options: [
      { es: 'Son cubiertos de mesa', hy: 'Սեղանի սպասքի պարագաներ են', correct: true },
      { es: 'Son frutas de verano', hy: 'Ամառային մրգեր են', correct: false },
      { es: 'Son partes del aeropuerto', hy: 'Օդանավակայանի մասեր են', correct: false },
      { es: 'Son medios de transporte', hy: 'Տրանսպորտի միջոցներ են', correct: false },
    ],
    explanation: 'Todos estos objetos forman parte de la cubertería usada para comer.',
    hyExplanation: 'Այս բոլոր առարկաները սեղանի սպասքի պարագաներ են։',
  },
  {
    id: 'cl-2', level: 'A1',
    words: [
      { es: 'Metro', hy: 'Մետրո' }, { es: 'Tranvía', hy: 'Տրամվայ' },
      { es: 'Autobús', hy: 'Ավտոբուս' }, { es: 'Cercanías', hy: 'Մերձքաղաքային գնացք' },
    ],
    options: [
      { es: 'Son medios de transporte público', hy: 'Հասարակական տրանսպորտի միջոցներ են', correct: true },
      { es: 'Son tipos de habitaciones de hotel', hy: 'Հյուրանոցային սենյակների տեսակներ են', correct: false },
      { es: 'Son utensilios para cocinar', hy: 'Խոհանոցային պարագաներ են', correct: false },
      { es: 'Son instrumentos musicales', hy: 'Երաժշտական գործիքներ են', correct: false },
    ],
    explanation: 'Los cuatro permiten desplazarse colectivamente por la ciudad y sus alrededores.',
    hyExplanation: 'Չորսն էլ քաղաքում և արվարձաններում հասարակական տրանսպորտի միջոցներ են։',
  },
  {
    id: 'cl-3', level: 'A2',
    words: [
      { es: 'Móvil', hy: 'Բջջային' }, { es: 'Tablet', hy: 'Պլանշետ' },
      { es: 'Portátil', hy: 'Լափթոփ' }, { es: 'Televisor', hy: 'Հեռուստացույց' },
    ],
    options: [
      { es: 'Objetos con pantalla (del Programa 3)', hy: 'Էկրան ունեցող սարքեր են (3-րդ հաղորդումից)', correct: true },
      { es: 'Cosas que se compran en una frutería', hy: 'Մրգի խանութի ապրանքներ են', correct: false },
      { es: 'Animales nocturnos', hy: 'Գիշերային կենդանիներ են', correct: false },
      { es: 'Tipos de café en España', hy: 'Իսպանիայի սուրճի տեսակներ են', correct: false },
    ],
    explanation: 'En el Programa 3 el equipo azul resolvió exactamente el panel «Con pantalla».',
    hyExplanation: '3-րդ հաղորդման մեջ կապույտ թիմը հենց «Էկրանով» վահանակն էր խաղում։',
  },
  {
    id: 'cl-4', level: 'A2',
    words: [
      { es: 'Periódico', hy: 'Թերթ' }, { es: 'Revista', hy: 'Ամսագիր' },
      { es: 'Cromos', hy: 'Կպչուն պատկերներ' }, { es: 'Golosina', hy: 'Քաղցրավենիք' },
    ],
    options: [
      { es: 'Cosas que se venden en un kiosco', hy: 'Կրպակում վաճառվող իրեր են', correct: true },
      { es: 'Ingredientes de la tortilla española', hy: 'Իսպանական տորտիլյայի բաղադրիչներ են', correct: false },
      { es: 'Posiciones de un equipo de fútbol', hy: 'Ֆուտբոլի դիրքեր են', correct: false },
      { es: 'Prendas de ropa de invierno', hy: 'Ձմեռային հագուստներ են', correct: false },
    ],
    explanation: 'Este fue el panel de 30 segundos del equipo naranja en el Programa 3.',
    hyExplanation: 'Սա 3-րդ հաղորդման նարնջագույն թիմի 30 վայրկյանանոց վահանակն էր։',
  },
  {
    id: 'cl-5', level: 'A2',
    words: [
      { es: 'Cortado', hy: 'Կորտադո' }, { es: 'Solo', hy: 'Սև էսպրեսո' },
      { es: 'Con leche', hy: 'Կաթով սուրճ' }, { es: 'Descafeinado', hy: 'Առանց կոֆեինի' },
    ],
    options: [
      { es: 'Formas habituales de pedir café en España', hy: 'Իսպանիայում սուրճ պատվիրելու տարածված ձևեր են', correct: true },
      { es: 'Tipos de billetes de tren', hy: 'Գնացքի տոմսերի տեսակներ են', correct: false },
      { es: 'Estaciones del año', hy: 'Տարվա եղանակներ են', correct: false },
      { es: 'Tiempos verbales del pasado', hy: 'Անցյալ ժամանակաձևեր են', correct: false },
    ],
    explanation: 'En cualquier cafetería española oirás estas cuatro opciones cada mañana.',
    hyExplanation: 'Իսպանական ցանկացած սրճարանում ամեն առավոտ կլսես այս չորս տեսակները։',
  },
  {
    id: 'cl-6', level: 'B1',
    words: [
      { es: 'Portero', hy: 'Դարպասապահ' }, { es: 'Defensa', hy: 'Պաշտպան' },
      { es: 'Centrocampista', hy: 'Կիսապաշտպան' }, { es: 'Delantero', hy: 'Հարձակվող' },
    ],
    options: [
      { es: 'Demarcaciones de los jugadores de fútbol', hy: 'Ֆուտբոլիստների խաղային դիրքերն են', correct: true },
      { es: 'Puestos de trabajo en un hotel', hy: 'Հյուրանոցի աշխատատեղեր են', correct: false },
      { es: 'Instrumentos de cocina', hy: 'Խոհանոցային գործիքներ են', correct: false },
      { es: 'Partes de un avión', hy: 'Ինքնաթիռի մասեր են', correct: false },
    ],
    explanation: 'Cada línea del campo de fútbol cumple una misión táctica distinta.',
    hyExplanation: 'Ֆուտբոլի դաշտի յուրաքանչյուր գիծ իր մարտավարական դերն ունի։',
  },
  {
    id: 'cl-7', level: 'B1',
    words: [
      { es: 'Pluma', hy: 'Փետուր' }, { es: 'Globo', hy: 'Փուչիկ' },
      { es: 'Espuma', hy: 'Փրփուր' }, { es: 'Algodón', hy: 'Բամբակ' },
    ],
    options: [
      { es: 'Cosas muy ligeras (panel del Programa 3)', hy: 'Շատ թեթև իրեր են (3-րդ հաղորդման վահանակ)', correct: true },
      { es: 'Objetos muy pesados', hy: 'Շատ ծանր առարկաներ են', correct: false },
      { es: 'Documentos de viaje', hy: 'Ճամփորդական փաստաթղթեր են', correct: false },
      { es: 'Verbos irregulares', hy: 'Անկանոն բայեր են', correct: false },
    ],
    explanation: 'Antonio y su equipo completaron el panel «Cosas ligeras» en el último segundo del Programa 3.',
    hyExplanation: 'Անտոնիոն և իր թիմը 3-րդ հաղորդման վերջին վայրկյանին փակեցին «Թեթև բաներ» վահանակը։',
  },
  {
    id: 'cl-8', level: 'B1',
    words: [
      { es: 'Pochar', hy: 'Մարմանդ շոգեխաշել' }, { es: 'Saltear', hy: 'Արագ տապակել' },
      { es: 'Hornear', hy: 'Ջեռոցում թխել' }, { es: 'Gratinar', hy: 'Վերևից կարմրացնել' },
    ],
    options: [
      { es: 'Técnicas culinarias para preparar alimentos', hy: 'Սնունդ պատրաստելու խոհարարական տեխնիկաներ են', correct: true },
      { es: 'Pasos para facturar una maleta', hy: 'Ճամպրուկ գրանցելու քայլեր են', correct: false },
      { es: 'Reglas del fútbol moderno', hy: 'Ժամանակակից ֆուտբոլի կանոններ են', correct: false },
      { es: 'Tipos de nubes meteorológicas', hy: 'Ամպերի տեսակներ են', correct: false },
    ],
    explanation: 'Son verbos muy útiles para leer recetas y narrar cómo cocinamos en español.',
    hyExplanation: 'Շատ օգտակար բայեր են բաղադրատոմսեր կարդալու և պատրաստելը մեկնաբանելու համար։',
  },
  {
    id: 'cl-9', level: 'B2',
    words: [
      { es: 'Ereván', hy: 'Երևան' }, { es: 'Madrid', hy: 'Մադրիդ' },
      { es: 'Dublín', hy: 'Դուբլին' }, { es: 'Buenos Aires', hy: 'Բուենոս Այրես' },
    ],
    options: [
      { es: 'Son capitales de países', hy: 'Պետությունների մայրաքաղաքներ են', correct: true },
      { es: 'Son islas del Mediterráneo', hy: 'Միջերկրական ծովի կղզիներ են', correct: false },
      { es: 'Son ríos de Europa', hy: 'Եվրոպայի գետեր են', correct: false },
      { es: 'Son cordilleras montañosas', hy: 'Լեռնաշղթաներ են', correct: false },
    ],
    explanation: 'Capitales de Armenia, España, Irlanda y Argentina respectivamente.',
    hyExplanation: 'Հայաստանի, Իսպանիայի, Իռլանդիայի և Արգենտինայի մայրաքաղաքներն են։',
  },
  {
    id: 'cl-10', level: 'B2',
    words: [
      { es: 'Por', hy: 'Պատճառով / միջով' }, { es: 'Para', hy: 'Համար / դեպի' },
      { es: 'Desde', hy: 'Սկսած' }, { es: 'Hacia', hy: 'Դեպի' },
    ],
    options: [
      { es: 'Son preposiciones del español', hy: 'Իսպաներենի նախդիրներ են', correct: true },
      { es: 'Son pronombres posesivos', hy: 'Ստացական դերանուններ են', correct: false },
      { es: 'Son adverbios de frecuencia', hy: 'Հաճախականության մակբայեր են', correct: false },
      { es: 'Son tiempos del subjuntivo', hy: 'Ստորադասական եղանակի ժամանակներ են', correct: false },
    ],
    explanation: 'Las preposiciones enlazan palabras e indican destino, causa, tiempo o dirección.',
    hyExplanation: 'Նախդիրները կապում են բառերը՝ ցույց տալով նպատակ, պատճառ, ժամանակ կամ ուղղություն։',
  },
];

// 6. El intruso (14 nuevos retos multinivel que se suman a los 8 originales)
export const INTRUSO_NEW: IntrusoItem[] = [
  {
    id: 'in-1', level: 'A1', topic: 'Restaurante', hyTopic: 'Ռեստորան',
    items: [
      { es: 'Camarero', hy: 'Մատուցող', isIntruder: false },
      { es: 'Carta', hy: 'Ճաշացանկ', isIntruder: false },
      { es: 'Postre', hy: 'Աղանդեր', isIntruder: false },
      { es: 'Pasaporte', hy: 'Անձնագիր', isIntruder: true },
    ],
    explanation: '«Pasaporte» pertenece al aeropuerto y los viajes, no a un restaurante.',
    hyExplanation: '«Pasaporte» բառը վերաբերում է օդանավակայանին ու ճամփորդություններին, ոչ թե ռեստորանին։',
  },
  {
    id: 'in-2', level: 'A1', topic: 'Frutas', hyTopic: 'Մրգեր',
    items: [
      { es: 'Manzana', hy: 'Խնձոր', isIntruder: false },
      { es: 'Naranja', hy: 'Նարինջ', isIntruder: false },
      { es: 'Sartén', hy: 'Թավա', isIntruder: true },
      { es: 'Uva', hy: 'Խաղող', isIntruder: false },
    ],
    explanation: '«Sartén» es un utensilio de cocina, mientras que las otras tres son frutas.',
    hyExplanation: '«Sartén»-ը խոհանոցային պարագա է, իսկ մյուս երեքը մրգեր են։',
  },
  {
    id: 'in-3', level: 'A2', topic: 'Aeropuerto', hyTopic: 'Օդանավակայան',
    items: [
      { es: 'Embarque', hy: 'Նստեցում', isIntruder: false },
      { es: 'Equipaje', hy: 'Ուղեբեռ', isIntruder: false },
      { es: 'Almohada', hy: 'Բարձ', isIntruder: true },
      { es: 'Aduana', hy: 'Մաքսատուն', isIntruder: false },
    ],
    explanation: '«Almohada» corresponde a la habitación de un hotel.',
    hyExplanation: '«Almohada»-ն վերաբերում է հյուրանոցի սենյակին։',
  },
  {
    id: 'in-4', level: 'A2', topic: 'Transporte', hyTopic: 'Տրանսպորտ',
    items: [
      { es: 'Metro', hy: 'Մետրո', isIntruder: false },
      { es: 'Autobús', hy: 'Ավտոբուս', isIntruder: false },
      { es: 'Tranvía', hy: 'Տրամվայ', isIntruder: false },
      { es: 'Farmacia', hy: 'Դեղատուն', isIntruder: true },
    ],
    explanation: '«Farmacia» es un establecimiento urbano, no un medio de transporte.',
    hyExplanation: '«Farmacia»-ն հաստատություն է, ոչ թե տրանսպորտի միջոց։',
  },
  {
    id: 'in-5', level: 'B1', topic: 'Verbos de cocina', hyTopic: 'Խոհարարական բայեր',
    items: [
      { es: 'Freír', hy: 'Տապակել', isIntruder: false },
      { es: 'Batir', hy: 'Հարել', isIntruder: false },
      { es: 'Amasar', hy: 'Հունցել', isIntruder: false },
      { es: 'Facturar', hy: 'Գրանցել ուղեբեռ', isIntruder: true },
    ],
    explanation: '«Facturar» se utiliza en el aeropuerto para entregar la maleta o emitir una factura.',
    hyExplanation: '«Facturar» բայը կիրառվում է օդանավակայանում՝ ուղեբեռը գրանցելիս։',
  },
  {
    id: 'in-6', level: 'B1', topic: 'Animales mamíferos', hyTopic: 'Կաթնասուններ',
    items: [
      { es: 'Delfín', hy: 'Դելֆին', isIntruder: false },
      { es: 'Ballena', hy: 'Կետ', isIntruder: false },
      { es: 'Tortuga', hy: 'Կրիա', isIntruder: true },
      { es: 'León', hy: 'Առյուծ', isIntruder: false },
    ],
    explanation: 'La tortuga es un reptil; el delfín, la ballena y el león son mamíferos.',
    hyExplanation: 'Կրիան սողուն է, իսկ դելֆինը, կետն ու առյուծը կաթնասուններ են։',
  },
  {
    id: 'in-7', level: 'B2', topic: 'Tiempos del pasado', hyTopic: 'Անցյալ ժամանակներ',
    items: [
      { es: 'Pretérito indefinido', hy: 'Անցյալ կատարյալ (Indefinido)', isIntruder: false },
      { es: 'Pretérito imperfecto', hy: 'Անցյալ անկատար', isIntruder: false },
      { es: 'Futuro simple', hy: 'Պարզ ապառնի', isIntruder: true },
      { es: 'Pluscuamperfecto', hy: 'Անցյալ վաղակատար', isIntruder: false },
    ],
    explanation: 'El futuro simple expresa acciones venideras o probabilidad, no hechos pasados.',
    hyExplanation: 'Պարզ ապառնին վերաբերում է ապագային, ոչ թե անցյալին։',
  },
  {
    id: 'in-8', level: 'B2', topic: 'Cosas pesadas (Programa 3)', hyTopic: 'Ծանր բաներ (3-րդ հաղորդում)',
    items: [
      { es: 'Yunque', hy: 'Սալ', isIntruder: false },
      { es: 'Ancla', hy: 'Խարիսխ', isIntruder: false },
      { es: 'Plomo', hy: 'Կապար', isIntruder: false },
      { es: 'Corcho', hy: 'Խցան', isIntruder: true },
    ],
    explanation: '«Corcho» salió en el panel de «Cosas ligeras» del equipo naranja en el Programa 3.',
    hyExplanation: '«Corcho» (խցան) բառը 3-րդ հաղորդման «Թեթև բաներ» վահանակից է։',
  },
];

// 7. Ordena las letras (32 palabras graduadas)
export const ANAGRAM_ITEMS: { id: string; level: 'A1' | 'A2' | 'B1' | 'B2'; word: string; hy: string; clue: string; hyClue: string }[] = [
  { id: 'an-1', level: 'A1', word: 'MESA', hy: 'Սեղան', clue: 'Mueble donde comemos.', hyClue: 'Կահույք, որի վրա ուտում ենք։' },
  { id: 'an-2', level: 'A1', word: 'CAFE', hy: 'Սուրճ', clue: 'Bebida caliente de la mañana.', hyClue: 'Առավոտյան տաք ըմպելիք։' },
  { id: 'an-3', level: 'A1', word: 'TAXI', hy: 'Տաքսի', clue: 'Coche de alquiler con conductor.', hyClue: 'Վարորդով վարձույթի մեքենա։' },
  { id: 'an-4', level: 'A1', word: 'PLAYA', hy: 'Լողափ', clue: 'Arena junto al mar.', hyClue: 'Ավազոտ ափ ծովի մոտ։' },
  { id: 'an-5', level: 'A1', word: 'HOTEL', hy: 'Հյուրանոց', clue: 'Lugar para alojarse en un viaje.', hyClue: 'Վայր՝ ճամփորդելիս գիշերելու համար։' },
  { id: 'an-6', level: 'A1', word: 'QUESO', hy: 'Պանիր', clue: 'Alimento hecho con leche.', hyClue: 'Կաթից պատրաստված սնունդ։' },
  { id: 'an-7', level: 'A1', word: 'AVION', hy: 'Ինքնաթիռ', clue: 'Vuela entre aeropuertos.', hyClue: 'Թռչում է օդանավակայանների միջև։' },
  { id: 'an-8', level: 'A1', word: 'LIBRO', hy: 'Գիրք', clue: 'Tiene páginas para leer.', hyClue: 'Ունի էջեր կարդալու համար։' },
  { id: 'an-9', level: 'A2', word: 'MALETA', hy: 'Ճամպրուկ', clue: 'Equipaje principal del viajero.', hyClue: 'Ճամփորդի գլխավոր ուղեբեռը։' },
  { id: 'an-10', level: 'A2', word: 'POSTRE', hy: 'Աղանդեր', clue: 'Dulce al final de la comida.', hyClue: 'Քաղցր ուտեստ ճաշի վերջում։' },
  { id: 'an-11', level: 'A2', word: 'SARTEN', hy: 'Թավա', clue: 'Se usa para hacer la tortilla.', hyClue: 'Օգտագործվում է տորտիլյա պատրաստելիս։' },
  { id: 'an-12', level: 'A2', word: 'SALMON', hy: 'Սաղմոն', clue: 'Pez de carne rojiza (Programa 3).', hyClue: 'Կարմրավուն մսով ձուկ (3-րդ հաղորդում)։' },
  { id: 'an-13', level: 'A2', word: 'TIENDA', hy: 'Խանութ', clue: 'Comercio donde compramos ropa.', hyClue: 'Վայր, որտեղ գնում ենք հագուստ։' },
  { id: 'an-14', level: 'A2', word: 'PUENTE', hy: 'Կամուրջ', clue: 'Cruza sobre un río.', hyClue: 'Անցնում է գետի վրայով։' },
  { id: 'an-15', level: 'B1', word: 'LAUREL', hy: 'Դափնի', clue: 'Árbol símbolo de gloria y fama.', hyClue: 'Փառքի խորհրդանիշ մշտադալար ծառ։' },
  { id: 'an-16', level: 'B1', word: 'ADUANA', hy: 'Մաքսատուն', clue: 'Control de mercancías en la frontera.', hyClue: 'Ապրանքների վերահսկում սահմանին։' },
  { id: 'an-17', level: 'B1', word: 'BRUJULA', hy: 'Կողմնացույց', clue: 'Siempre señala hacia el norte.', hyClue: 'Միշտ ցույց է տալիս հյուսիսը։' },
  { id: 'an-18', level: 'B1', word: 'RECETA', hy: 'Բաղադրատոմս', clue: 'Guía paso a paso para cocinar.', hyClue: 'Քայլ առ քայլ ուղեցույց՝ եփելու համար։' },
  { id: 'an-19', level: 'B1', word: 'HOGUERA', hy: 'Խարույկ', clue: 'Fuego al aire libre (Programa 3).', hyClue: 'Բաց երկնքի տակ վառվող կրակ։' },
  { id: 'an-20', level: 'B1', word: 'TORTILLA', hy: 'Տորտիլյա', clue: 'Plato español de patata y huevo.', hyClue: 'Կարտոֆիլով և ձվով իսպանական ուտեստ։' },
  { id: 'an-21', level: 'B2', word: 'PANTUFLA', hy: 'Հողաթափ', clue: 'Zapatilla sin talón (Programa 3).', hyClue: 'Առանց կրունկի տնային հողաթափ։' },
  { id: 'an-22', level: 'B2', word: 'FRONTERA', hy: 'Սահման', clue: 'Línea que separa dos Estados.', hyClue: 'Երկու պետություն բաժանող գիծ։' },
  { id: 'an-23', level: 'B2', word: 'ALPINISMO', hy: 'Ալպինիզմ', clue: 'Ascensión a altas montañas.', hyClue: 'Բարձր լեռներ մագլցելու մարզաձև։' },
  { id: 'an-24', level: 'B2', word: 'SOBREMESA', hy: 'Ճաշից հետո զրույց', clue: 'Charla relajada tras la comida.', hyClue: 'Ճաշից հետո հանգիստ զրույց սեղանի շուրջ։' },
];

// 8. Completa la frase (18 nuevas frases contextuales)
export const FILL_BLANK_NEW: FillBlankItem[] = [
  {
    id: 'fb-1', level: 'A1',
    sentence: 'Camarero, ¿nos puede traer la ______, por favor? Queremos pagar.',
    hySentence: 'Մատուցող, կարո՞ղ եք բերել ______, խնդրում եմ։ Ուզում ենք վճարել։',
    answer: 'cuenta', hyAnswer: 'հաշիվը',
    options: [
      { es: 'cuenta', hy: 'հաշիվը' }, { es: 'maleta', hy: 'ճամպրուկը' },
      { es: 'parada', hy: 'կանգառը' }, { es: 'ducha', hy: 'ցնցուղը' },
    ],
    explanation: 'En España se dice «la cuenta, por favor» para pedir el importe al terminar de comer.',
    hyExplanation: 'Իսպանիայում ճաշի վերջում վճարելու համար ասում են «la cuenta, por favor»։',
  },
  {
    id: 'fb-2', level: 'A1',
    sentence: 'Necesito facturar mi ______ grande antes de pasar el control de seguridad.',
    hySentence: 'Պետք է գրանցեմ իմ մեծ ______ անվտանգության ստուգումից առաջ։',
    answer: 'maleta', hyAnswer: 'ճամպրուկը',
    options: [
      { es: 'maleta', hy: 'ճամպրուկը' }, { es: 'sartén', hy: 'թավան' },
      { es: 'ensalada', hy: 'աղցանը' }, { es: 'bufanda', hy: 'շարֆը' },
    ],
    explanation: 'En el aeropuerto facturamos la maleta en el mostrador de la aerolínea.',
    hyExplanation: 'Օդանավակայանում ճամպրուկը հանձնում ենք ավիաընկերության գրանցման կետում։',
  },
  {
    id: 'fb-3', level: 'A2',
    sentence: 'Perdone, ¿cómo llego al museo? —Siga todo ______ y gire a la derecha.',
    hySentence: 'Ներեցեք, ինչպե՞ս հասնեմ թանգարան։ —Գնացեք ուղիղ ______ և թեքվեք աջ։',
    answer: 'recto', hyAnswer: 'ուղիղ',
    options: [
      { es: 'recto', hy: 'ուղիղ' }, { es: 'dulce', hy: 'քաղցր' },
      { es: 'salado', hy: 'աղի' }, { es: 'lento', hy: 'դանդաղ' },
    ],
    explanation: '«Seguir todo recto» es la expresión clave para indicar que no hay que girar.',
    hyExplanation: '«Seguir todo recto» նշանակում է գնալ անընդհատ ուղիղ։',
  },
  {
    id: 'fb-4', level: 'A2',
    sentence: 'Me encanta esta camisa, pero la talla M es pequeña; ¿tiene una ______ más grande?',
    hySentence: 'Շատ եմ հավանում այս վերնաշապիկը, բայց M չափը փոքր է. ավելի մեծ ______ ունե՞ք։',
    answer: 'talla', hyAnswer: 'չափս',
    options: [
      { es: 'talla', hy: 'չափս' }, { es: 'sopa', hy: 'ապուր' },
      { es: 'puerta', hy: 'դուռ' }, { es: 'cama', hy: 'մահճակալ' },
    ],
    explanation: 'Para la ropa usamos «talla»; para los zapatos en España se suele usar «número».',
    hyExplanation: 'Հագուստի համար օգտագործվում է «talla», իսկ կոշիկի համար՝ «número»։',
  },
  {
    id: 'fb-5', level: 'B1',
    sentence: 'El vuelo se ha retrasado dos horas por la tormenta, así que debemos esperar en la puerta de ______.',
    hySentence: 'Թռիչքը փոթորկի պատճառով երկու ժամով ուշացել է, ուստի պետք է սպասենք ______ դարպասի մոտ։',
    answer: 'embarque', hyAnswer: 'նստեցման',
    options: [
      { es: 'embarque', hy: 'նստեցման' }, { es: 'receta', hy: 'բաղադրատոմսի' },
      { es: 'sobremesa', hy: 'սեղանի զրույցի' }, { es: 'propina', hy: 'թեյավճարի' },
    ],
    explanation: 'La «puerta de embarque» (boarding gate) es el acceso donde subimos al avión.',
    hyExplanation: '«Puerta de embarque»-ը ինքնաթիռ նստելու դարպասն է։',
  },
  {
    id: 'fb-6', level: 'B1',
    sentence: 'Para que la tortilla salga jugosa, primero hay que ______ las patatas y la cebolla a fuego medio.',
    hySentence: 'Որպեսզի տորտիլյան հյութեղ ստացվի, նախ պետք է միջին կրակով ______ կարտոֆիլն ու սոխը։',
    answer: 'pochar', hyAnswer: 'մարմանդ տապակել',
    options: [
      { es: 'pochar', hy: 'մարմանդ տապակել' }, { es: 'aterrizar', hy: 'վայրէջք կատարել' },
      { es: 'reservar', hy: 'ամրագրել' }, { es: 'validar', hy: 'վավերացնել' },
    ],
    explanation: '«Pochar» consiste en cocinar despacio en aceite sin dorar demasiado.',
    hyExplanation: '«Pochar» նշանակում է դանդաղ եփել ձեթի մեջ՝ առանց շատ կարմրացնելու։',
  },
  {
    id: 'fb-7', level: 'B2',
    sentence: 'En el Programa 3, Antonio Ruiz demostró una gran perseverancia y ______ el bote tras 126 programas.',
    hySentence: '3-րդ հաղորդման մեջ Անտոնիո Ռուիսը մեծ համառություն ցուցաբերեց և 126 հաղորդումից հետո ______ գլխավոր մրցանակը։',
    answer: 'conquistó', hyAnswer: 'նվաճեց / շահեց',
    options: [
      { es: 'conquistó', hy: 'նվաճեց / շահեց' }, { es: 'olvidó', hy: 'մոռացավ' },
      { es: 'horneó', hy: 'թխեց' }, { es: 'retrasó', hy: 'ուշացրեց' },
    ],
    explanation: '«Conquistar el bote» se usa como sinónimo expresivo de ganar el gran premio.',
    hyExplanation: '«Conquistar el bote» նշանակում է շահել գլխավոր մրցանակը։',
  },
  {
    id: 'fb-8', level: 'B2',
    sentence: 'Si el producto está defectuoso, tienes derecho a solicitar el ______ íntegro en un plazo de treinta días.',
    hySentence: 'Եթե ապրանքը թերի է, իրավունք ունես երեսուն օրվա ընթացքում պահանջել ամբողջական ______։',
    answer: 'reembolso', hyAnswer: 'գումարի վերադարձ',
    options: [
      { es: 'reembolso', hy: 'գումարի վերադարձ' }, { es: 'transbordo', hy: 'տեղափոխում' },
      { es: 'maridaje', hy: 'համադրություն' }, { es: 'larguero', hy: 'դարպասաձող' },
    ],
    explanation: '«Reembolso» es la devolución del dinero pagado previamente.',
    hyExplanation: '«Reembolso»-ը նախկինում վճարված գումարի վերադարձն է։',
  },
];

// 9. Adivinanzas (16 adivinanzas lógicas en español con pista y traducción al armenio)
export const RIDDLE_ITEMS: RiddleItem[] = [
  {
    id: 'rid-1', level: 'A1',
    riddle: 'Tengo agujas pero no sé coser, tengo números pero no sé leer. ¿Qué soy?',
    hyRiddle: 'Ասեղներ (սլաքներ) ունեմ, բայց կարել չգիտեմ, թվեր ունեմ, բայց կարդալ չգիտեմ։ Ի՞նչ եմ։',
    hint: 'Lo miras muchas veces al día para no llegar tarde.', hyHint: 'Օրվա ընթացքում շատ անգամ ես նայում դրան՝ չուշանալու համար։',
    answer: 'El reloj', hyAnswer: 'Ժամացույցը',
    options: [
      { es: 'El reloj', hy: 'Ժամացույցը' }, { es: 'El libro', hy: 'Գիրքը' },
      { es: 'La silla', hy: 'Աթոռը' }, { es: 'El tren', hy: 'Գնացքը' },
    ],
  },
  {
    id: 'rid-2', level: 'A1',
    riddle: 'Blanca por dentro, verde por fuera; si quieres que te lo diga, espera.',
    hyRiddle: 'Ներսից սպիտակ, դրսից կանաչ. եթե ուզում ես ասեմ՝ «սպասիր» (es-pera)։',
    hint: 'Es una fruta deliciosa y su nombre está escondido en la última palabra.', hyHint: 'Համեղ միրգ է, և անունը թաքնված է վերջին բառի մեջ։',
    answer: 'La pera', hyAnswer: 'Տանձը',
    options: [
      { es: 'La pera', hy: 'Տանձը' }, { es: 'La manzana', hy: 'Խնձորը' },
      { es: 'El limón', hy: 'Կիտրոնը' }, { es: 'La uva', hy: 'Խաղողը' },
    ],
  },
  {
    id: 'rid-3', level: 'A1',
    riddle: 'Oro parece, plata no es; quien no lo adivine, bien tonto es.',
    hyRiddle: 'Ոսկի է թվում, արծաթ չէ (plata-no). ով չգուշակի՝ չի հասկանա։',
    hint: 'Fruta amarilla alargada que adoran los monos.', hyHint: 'Դեղին երկարավուն միրգ, որը սիրում են կապիկները։',
    answer: 'El plátano', hyAnswer: 'Բանանը',
    options: [
      { es: 'El plátano', hy: 'Բանանը' }, { es: 'La naranja', hy: 'Նարինջը' },
      { es: 'El queso', hy: 'Պանիրը' }, { es: 'La miel', hy: 'Մեղրը' },
    ],
  },
  {
    id: 'rid-4', level: 'A1',
    riddle: 'Vuelo sin alas, silbo sin boca, golpeo sin manos y no me ves ni me tocas.',
    hyRiddle: 'Թռչում եմ առանց թևերի, սուլում առանց բերանի, շարժում առանց ձեռքերի և անտեսանելի եմ։',
    hint: 'Mueve las hojas de los árboles y las velas de los barcos.', hyHint: 'Շարժում է ծառերի տերևները և նավերի առագաստները։',
    answer: 'El viento', hyAnswer: 'Քամին',
    options: [
      { es: 'El viento', hy: 'Քամին' }, { es: 'El río', hy: 'Գետը' },
      { es: 'El sol', hy: 'Արևը' }, { es: 'El avión', hy: 'Ինքնաթիռը' },
    ],
  },
  {
    id: 'rid-5', level: 'A2',
    riddle: 'Cuanto más me quitas, más grande me hago. ¿Qué soy?',
    hyRiddle: 'Որքան շատ ես ինձանից վերցնում, այնքան ավելի մեծ եմ դառնում։ Ի՞նչ եմ։',
    hint: 'Lo haces en la arena de la playa con una pala.', hyHint: 'Այն փորում ես լողափի ավազի մեջ։',
    answer: 'Un agujero', hyAnswer: 'Փոսը / անցքը',
    options: [
      { es: 'Un agujero', hy: 'Փոսը / անցքը' }, { es: 'Una montaña', hy: 'Լեռը' },
      { es: 'Una maleta', hy: 'Ճամպրուկը' }, { es: 'Una nube', hy: 'Ամպը' },
    ],
  },
  {
    id: 'rid-6', level: 'A2',
    riddle: 'Tengo ciudades sin casas, montañas sin árboles y agua sin peces. ¿Qué soy?',
    hyRiddle: 'Ունեմ քաղաքներ՝ առանց տների, լեռներ՝ առանց ծառերի, և ջուր՝ առանց ձկների։ Ի՞նչ եմ։',
    hint: 'Los viajeros lo consultan para orientarse.', hyHint: 'Ճամփորդները նայում են դրան՝ կողմնորոշվելու համար։',
    answer: 'El mapa', hyAnswer: 'Քարտեզը',
    options: [
      { es: 'El mapa', hy: 'Քարտեզը' }, { es: 'El museo', hy: 'Թանգարանը' },
      { es: 'El hotel', hy: 'Հյուրանոցը' }, { es: 'El estadio', hy: 'Մարզադաշտը' },
    ],
  },
  {
    id: 'rid-7', level: 'A2',
    riddle: 'Llevo mi casa encima y camino muy despacio sin prisa ninguna.',
    hyRiddle: 'Տունս մեջքիս եմ տանում և շատ դանդաղ քայլում՝ առանց շտապելու։',
    hint: 'Animal famoso por su caparazón duro.', hyHint: 'Կարծր պատյանով հայտնի կենդանի։',
    answer: 'La tortuga', hyAnswer: 'Կրիան',
    options: [
      { es: 'La tortuga', hy: 'Կրիան' }, { es: 'El águila', hy: 'Արծիվը' },
      { es: 'El lobo', hy: 'Գայլը' }, { es: 'El delfín', hy: 'Դելֆինը' },
    ],
  },
  {
    id: 'rid-8', level: 'A2',
    riddle: 'Me quitas la ropa y lloras, aunque nunca te hice ningún daño en la cocina.',
    hyRiddle: 'Հանում ես շորերս և լացում ես, թեև խոհանոցում քեզ երբեք վատություն չեմ արել։',
    hint: 'Hortaliza en capas que se usa para la tortilla española.', hyHint: 'Շերտավոր բանջարեղեն՝ տորտիլյայի համար։',
    answer: 'La cebolla', hyAnswer: 'Սոխը',
    options: [
      { es: 'La cebolla', hy: 'Սոխը' }, { es: 'La patata', hy: 'Կարտոֆիլը' },
      { es: 'El tomate', hy: 'Լոլիկը' }, { es: 'La lechuga', hy: 'Հազարը' },
    ],
  },
  {
    id: 'rid-9', level: 'B1',
    riddle: 'Si me nombras, desaparezco al instante. ¿Qué soy?',
    hyRiddle: 'Եթե անունս տաս, նույն պահին կանհետանամ։ Ի՞նչ եմ։',
    hint: 'Reina dentro de una biblioteca o antes de una palabra decisiva en El Rosco.', hyHint: 'Տիրում է գրադարանում կամ Ռոսկոյի վճռորոշ պահից առաջ։',
    answer: 'El silencio', hyAnswer: 'Լռությունը',
    options: [
      { es: 'El silencio', hy: 'Լռությունը' }, { es: 'La sombra', hy: 'Ստվերը' },
      { es: 'La música', hy: 'Երաժշտությունը' }, { es: 'La lluvia', hy: 'Անձրևը' },
    ],
  },
  {
    id: 'rid-10', level: 'B1',
    riddle: 'Te pertenece solo a ti, pero los demás lo usan mucho más que tú.',
    hyRiddle: 'Պատկանում է միայն քեզ, բայց ուրիշները քեզնից շատ ավելի հաճախ են այն օգտագործում։',
    hint: 'Lo dices cuando te presentas a alguien nuevo.', hyHint: 'Ասում ես, երբ ծանոթանում ես նոր մարդու հետ։',
    answer: 'Tu nombre', hyAnswer: 'Քո անունը',
    options: [
      { es: 'Tu nombre', hy: 'Քո անունը' }, { es: 'Tu pasaporte', hy: 'Քո անձնագիրը' },
      { es: 'Tu teléfono', hy: 'Քո հեռախոսը' }, { es: 'Tu abrigo', hy: 'Քո վերարկուն' },
    ],
  },
  {
    id: 'rid-11', level: 'B2',
    riddle: 'Siempre va delante de ti, pero jamás podrás alcanzarlo ni verlo.',
    hyRiddle: 'Միշտ քո առջևում է, բայց երբեք չես կարող հասնել նրան կամ տեսնել։',
    hint: 'Es también el nombre de un tiempo verbal en español.', hyHint: 'Նաև իսպաներենի բայական ժամանակի անուն է։',
    answer: 'El futuro', hyAnswer: 'Ապագան',
    options: [
      { es: 'El futuro', hy: 'Ապագան' }, { es: 'El espejo', hy: 'Հայելին' },
      { es: 'El horizonte', hy: 'Հորիզոնը' }, { es: 'El pasado', hy: 'Անցյալը' },
    ],
  },
  {
    id: 'rid-12', level: 'B2',
    riddle: 'Cuanto más seco se vuelve un objeto gracias a mí, más mojado quedo yo.',
    hyRiddle: 'Որքան շատ է իմ շնորհիվ ինչ-որ բան չորանում, այնքան ավելի եմ ես թրջվում։',
    hint: 'La encuentras limpia en el baño del hotel.', hyHint: 'Մաքուր դրված է հյուրանոցի լոգարանում։',
    answer: 'La toalla', hyAnswer: 'Սրբիչը',
    options: [
      { es: 'La toalla', hy: 'Սրբիչը' }, { es: 'La lluvia', hy: 'Անձրևը' },
      { es: 'La ducha', hy: 'Ցնցուղը' }, { es: 'La esponja', hy: 'Սպունգը' },
    ],
  },
];

// 10. Verdadero o falso (16 afirmaciones nuevas que se suman a las 12 originales)
export const TRUE_FALSE_NEW: TrueFalseItem[] = [
  {
    id: 'tf-1', level: 'A1',
    statement: 'El alfabeto español oficial tiene 27 letras, incluida la letra Ñ.',
    hyStatement: 'Իսպաներենի պաշտոնական այբուբենն ունի 27 տառ՝ ներառյալ Ñ տառը։',
    isTrue: true,
    explanation: 'Correcto: desde la reforma de la RAE, el abecedario español cuenta con exactamente 27 letras.',
    hyExplanation: 'Ճիշտ է՝ Իսպաներենի արքայական ակադեմիայի կանոնով այբուբենն ունի ճիշտ 27 տառ։',
  },
  {
    id: 'tf-2', level: 'A1',
    statement: 'En español, «ser» se usa para indicar la ubicación física de un hotel o un museo.',
    hyStatement: 'Իսպաներենում «ser» բայը օգտագործվում է հյուրանոցի կամ թանգարանի գտնվելու վայրը նշելու համար։',
    isTrue: false,
    explanation: 'Falso: para la ubicación de lugares usamos «estar» (El museo está en el centro).',
    hyExplanation: 'Սխալ է՝ վայրերի գտնվելու տեղը նշելու համար օգտագործվում է «estar» բայը։',
  },
  {
    id: 'tf-3', level: 'A2',
    statement: 'En el Programa 3 de Pasapalabra, Antonio Ruiz ganó el bote de 1.164.000 euros con la letra J.',
    hyStatement: '«Պասապալաբրայի» 3-րդ հաղորդման մեջ Անտոնիո Ռուիսը շահեց 1.164.000 եվրո բոտը J տառով։',
    isTrue: true,
    explanation: '¡Verdadero! Acertó «Jaruzelski» en su programa número 126.',
    hyExplanation: 'Ճիշտ է։ Նա գուշակեց «Jaruzelski» բառը իր 126-րդ հաղորդման մեջ։',
  },
  {
    id: 'tf-4', level: 'A2',
    statement: 'La palabra «sobremesa» significa literalmente un mantel colocado encima de la mesa.',
    hyStatement: '«Sobremesa» բառը բառացի նշանակում է սեղանի վրա դրված սփռոց։',
    isTrue: false,
    explanation: 'Falso: significa el agradable rato de charla en la mesa después de comer.',
    hyExplanation: 'Սխալ է՝ այն նշանակում է ճաշից հետո սեղանի շուրջ հաճելի զրույցի ժամանակը։',
  },
  {
    id: 'tf-5', level: 'B1',
    statement: 'La palabra «mapamundi» proviene del latín «mappa», que significaba pañuelo o servilleta.',
    hyStatement: '«Mapamundi» բառը ծագել է լատիներեն «mappa» բառից, որը նշանակել է թաշկինակ կամ անձեռոցիկ։',
    isTrue: true,
    explanation: 'Verdadero: Christian Gálvez explicó esta etimología durante El Rosco del Programa 3.',
    hyExplanation: 'Ճիշտ է՝ Քրիստիան Գալվեսը հենց այս ստուգաբանությունը բացատրեց 3-րդ հաղորդման մեջ։',
  },
  {
    id: 'tf-6', level: 'B1',
    statement: 'En español, el verbo «gustar» se conjuga siempre en primera persona (yo gusto) cuando te encanta el café.',
    hyStatement: 'Իսպաներենում, երբ սիրում ես սուրճ, «gustar» բայը միշտ խոնարհվում է առաջին դեմքով (yo gusto)։',
    isTrue: false,
    explanation: 'Falso: se dice «Me gusta el café» porque «el café» es el sujeto gramatical.',
    hyExplanation: 'Սխալ է՝ ասվում է «Me gusta el café», քանի որ ենթական «el café»-ն է։',
  },
  {
    id: 'tf-7', level: 'B1',
    statement: 'La palabra «mofeta» procede del italiano «mofetta» y hace referencia a su olor pestilente.',
    hyStatement: '«Mofeta» բառը ծագում է իտալերեն «mofetta» բառից և վերաբերում է նրա գարշահոտին։',
    isTrue: true,
    explanation: 'Verdadero: es la curiosidad lingüística del Rosco de Carlos en el Programa 3.',
    hyExplanation: 'Ճիշտ է՝ դա 3-րդ հաղորդման Կառլոսի Ռոսկոյի հետաքրքիր փաստն է։',
  },
  {
    id: 'tf-8', level: 'B2',
    statement: 'El Pretérito Pluscuamperfecto expresa una acción pasada ocurrida antes de otra acción también pasada.',
    hyStatement: 'Pretérito Pluscuamperfecto-ն արտահայտում է անցյալ գործողություն, որը տեղի է ունեցել մեկ այլ անցյալ գործողությունից առաջ։',
    isTrue: true,
    explanation: 'Correcto: por ejemplo, «Cuando llegué al aeropuerto, el avión ya había despegado».',
    hyExplanation: 'Ճիշտ է՝ օրինակ «Երբ հասա օդանավակայան, ինքնաթիռն արդեն թռել էր»։',
  },
  {
    id: 'tf-9', level: 'B2',
    statement: 'En España, la «bajada de bandera» es el descuento que hacen en las rebajas de invierno.',
    hyStatement: 'Իսպանիայում «bajada de bandera»-ն ձմեռային զեղչերի ժամանակ տրվող զեղչն է։',
    isTrue: false,
    explanation: 'Falso: es el importe inicial que marca el taxímetro cuando subes a un taxi.',
    hyExplanation: 'Սխալ է՝ դա տաքսի նստելիս տաքսոմետրի մեկնարկային գինն է։',
  },
  {
    id: 'tf-10', level: 'A2',
    statement: 'En La silla azul de Pasapalabra, un concursante queda eliminado tras cometer dos fallos.',
    hyStatement: '«Պասապալաբրայի» Կապույտ աթոռում մասնակիցը դուրս է մնում երկու սխալ անելուց հետո։',
    isTrue: true,
    explanation: 'Verdadero: el primer error es un aviso y el segundo fallo elimina al jugador.',
    hyExplanation: 'Ճիշտ է՝ առաջին սխալը նախազգուշացում է, իսկ երկրորդով մասնակիցը դուրս է մնում։',
  },
];

// 11. El gran concurso (16 preguntas intelectuales con 4 opciones y niveles)
export const GRAN_CONCURSO_ITEMS: GranConcursoQuestion[] = [
  {
    id: 'gc-1', category: 'Geografía', hyCategory: 'Աշխարհագրություն', level: 'A1',
    prompt: '¿Cuál es la ciudad más poblada de Castilla y León (preguntada en el Programa 3)?',
    hyPrompt: 'Ո՞րն է Կաստիլիա և Լեոնի ամենաբնակեցված քաղաքը (հարցված 3-րդ հաղորդման մեջ)։',
    options: [
      { es: 'Valladolid', hy: 'Վալյադոլիդ', correct: true },
      { es: 'Sevilla', hy: 'Սևիլյա', correct: false },
      { es: 'Valencia', hy: 'Վալենսիա', correct: false },
      { es: 'Bilbao', hy: 'Բիլբաո', correct: false },
    ],
    explanation: 'Valladolid es la ciudad más poblada de Castilla y León y fue la letra V de Antonio.',
    hyExplanation: 'Վալյադոլիդը Կաստիլիա և Լեոնի ամենաբնակեցված քաղաքն է և Անտոնիոյի V տառի պատասխանն էր։',
  },
  {
    id: 'gc-2', category: 'Gastronomía', hyCategory: 'Խոհանոց', level: 'A1',
    prompt: '¿Cuáles son los dos ingredientes imprescindibles de una tortilla española clásica?',
    hyPrompt: 'Որո՞նք են դասական իսպանական տորտիլյայի երկու անփոխարինելի բաղադրիչները։',
    options: [
      { es: 'Patatas y huevos', hy: 'Կարտոֆիլ և ձու', correct: true },
      { es: 'Arroz y tomates', hy: 'Բրինձ և լոլիկ', correct: false },
      { es: 'Harina y azúcar', hy: 'Ալյուր և շաքար', correct: false },
      { es: 'Queso y mantequilla', hy: 'Պանիր և կարագ', correct: false },
    ],
    explanation: 'La base universal de la tortilla española son las patatas fritas/pochadas en aceite de oliva y huevos batidos.',
    hyExplanation: 'Իսպանական տորտիլյայի հիմքը ձիթայուղով տապակած կարտոֆիլն ու հարած ձուն են։',
  },
  {
    id: 'gc-3', category: 'Cultura', hyCategory: 'Մշակույթ', level: 'A2',
    prompt: '¿Quién escribió «Don Quijote de la Mancha»?',
    hyPrompt: 'Ո՞վ է գրել «Դոն Կիխոտ» վեպը։',
    options: [
      { es: 'Miguel de Cervantes', hy: 'Միգել դե Սերվանտես', correct: true },
      { es: 'Pablo Picasso', hy: 'Պաբլո Պիկասո', correct: false },
      { es: 'Federico García Lorca', hy: 'Ֆեդերիկո Գարսիա Լորկա', correct: false },
      { es: 'Antonio Gaudí', hy: 'Անտոնիո Գաուդի', correct: false },
    ],
    explanation: 'Miguel de Cervantes publicó la primera parte de El Quijote en 1605.',
    hyExplanation: 'Միգել դե Սերվանտեսը «Դոն Կիխոտի» առաջին մասը հրատարակել է 1605 թվականին։',
  },
  {
    id: 'gc-4', category: 'Lengua española', hyCategory: 'Իսպաներեն', level: 'A2',
    prompt: '¿Qué significa en España la palabra coloquial «tomate» cuando hablas de un calcetín?',
    hyPrompt: 'Ի՞նչ է նշանակում Իսպանիայում «tomate» բառը գուլպայի մասին խոսելիս։',
    options: [
      { es: 'Un agujero o roto en el calcetín', hy: 'Գուլպայի վրայի ծակ կամ պատռվածք', correct: true },
      { es: 'Un calcetín de color rojo', hy: 'Կարմիր գույնի գուլպա', correct: false },
      { es: 'Un par de calcetines nuevos', hy: 'Մի զույգ նոր գուլպա', correct: false },
      { es: 'Un calcetín muy grueso de lana', hy: 'Շատ հաստ բրդյա գուլպա', correct: false },
    ],
    explanation: 'Apareció en la letra T del Rosco de Antonio en el Programa 3.',
    hyExplanation: 'Այս բառը հնչեց 3-րդ հաղորդման Անտոնիոյի Ռոսկոյի T տառի տակ։',
  },
  {
    id: 'gc-5', category: 'Ciencia', hyCategory: 'Գիտություն', level: 'B1',
    prompt: '¿Qué azúcar natural está presente en los zumos de frutas junto con la glucosa?',
    hyPrompt: 'Ո՞ր բնական շաքարն է առկա մրգերի հյութերում՝ գլյուկոզայի հետ։',
    options: [
      { es: 'Fructosa', hy: 'Ֆրուկտոզա', correct: true },
      { es: 'Lactosa', hy: 'Լակտոզա', correct: false },
      { es: 'Celulosa', hy: 'Ցելյուլոզա', correct: false },
      { es: 'Proteína', hy: 'Սպիտակուց', correct: false },
    ],
    explanation: 'La fructosa da el dulzor natural a las frutas (acierto de Carlos en la F del Programa 3).',
    hyExplanation: 'Ֆրուկտոզան մրգերին տալիս է բնական քաղցրություն (Կառլոսի պատասխանը 3-րդ հաղորդումից)։',
  },
  {
    id: 'gc-6', category: 'Historia', hyCategory: 'Պատմություն', level: 'B1',
    prompt: '¿En qué año se constituyó la NASA como sucesora de la NACA?',
    hyPrompt: 'Ո՞ր թվականին է հիմնադրվել ՆԱՍԱ-ն՝ որպես NACA-ի իրավահաջորդ։',
    options: [
      { es: '1958', hy: '1958 թ.', correct: true },
      { es: '1969', hy: '1969 թ.', correct: false },
      { es: '1945', hy: '1945 թ.', correct: false },
      { es: '1981', hy: '1981 թ.', correct: false },
    ],
    explanation: 'La NASA fue creada en 1958 en Estados Unidos.',
    hyExplanation: 'ՆԱՍԱ-ն ստեղծվել է 1958 թվականին ԱՄՆ-ում։',
  },
  {
    id: 'gc-7', category: 'Mitología', hyCategory: 'Դիցաբանություն', level: 'B1',
    prompt: '¿Qué joven de la mitología griega se enamoró de su propio reflejo en una fuente?',
    hyPrompt: 'Հունական դիցաբանության ո՞ր պատանին սիրահարվեց աղբյուրում իր արտացոլանքին։',
    options: [
      { es: 'Narciso', hy: 'Նարցիս', correct: true },
      { es: 'Ícaro', hy: 'Իկարոս', correct: false },
      { es: 'Ulises', hy: 'Ուլիսես (Ոդիսևս)', correct: false },
      { es: 'Prometeo', hy: 'Պրոմեթևս', correct: false },
    ],
    explanation: 'De su nombre procede la palabra «narcisista».',
    hyExplanation: 'Նրա անունից է ծագել «նարցիսիստ» բառը։',
  },
  {
    id: 'gc-8', category: 'Lengua culta', hyCategory: 'Գրական լեզու', level: 'B2',
    prompt: '¿Qué diferencia existe entre «osamenta» y «osario» (explicado en La silla azul del Programa 3)?',
    hyPrompt: 'Ի՞նչ տարբերություն կա «osamenta» և «osario» բառերի միջև (3-րդ հաղորդման Կապույտ աթոռից)։',
    options: [
      { es: '«Osamenta» es el esqueleto y «osario» es el lugar donde se guardan huesos', hy: '«Osamenta»-ն կմախքն է, իսկ «osario»-ն՝ ոսկորներ պահելու տեղը', correct: true },
      { es: 'Ambos son sinónimos exactos de hospital', hy: 'Երկուսն էլ հիվանդանոցի հոմանիշներ են', correct: false },
      { es: '«Osario» es un animal y «osamenta» una planta', hy: '«Osario»-ն կենդանի է, «osamenta»-ն՝ բույս', correct: false },
      { es: 'No existe ninguna diferencia entre ambas palabras', hy: 'Երկու բառերի միջև տարբերություն չկա', correct: false },
    ],
    explanation: 'Precisamente esa distinción decidió el duelo de La silla azul entre Carlos y Paloma.',
    hyExplanation: 'Հենց այս տարբերությունը վճռեց Կառլոսի և Պալոմայի մենամարտը Կապույտ աթոռում։',
  },
  {
    id: 'gc-9', category: 'Deporte', hyCategory: 'Սպորտ', level: 'A2',
    prompt: '¿Cómo se llama el palo superior horizontal de una portería de fútbol?',
    hyPrompt: 'Ինչպե՞ս է կոչվում ֆուտբոլի դարպասի վերին հորիզոնական ձողը։',
    options: [
      { es: 'Larguero', hy: 'Դարպասաձող (larguero)', correct: true },
      { es: 'Banderín', hy: 'Դրոշակ', correct: false },
      { es: 'Córner', hy: 'Անկյունային', correct: false },
      { es: 'Silbato', hy: 'Սուլիչ', correct: false },
    ],
    explanation: 'El larguero (o travesaño) une los dos postes verticales de la portería.',
    hyExplanation: '«Larguero»-ն միացնում է դարպասի երկու ուղղահայաց սյուները։',
  },
  {
    id: 'gc-10', category: 'Historia antigua', hyCategory: 'Հին պատմություն', level: 'B2',
    prompt: '¿Cómo se llamaba el gladiador romano armado con lazo y puñal?',
    hyPrompt: 'Ինչպե՞ս էր կոչվում օղակով և դաշույնով զինված հռոմեական գլադիատորը։',
    options: [
      { es: 'Laqueario', hy: 'Լակեարիոս', correct: true },
      { es: 'Centurión', hy: 'Հարյուրապետ', correct: false },
      { es: 'Senador', hy: 'Սենատոր', correct: false },
      { es: 'Tribuno', hy: 'Տրիբուն', correct: false },
    ],
    explanation: 'Fue uno de los aciertos más brillantes de Antonio en la segunda vuelta del Programa 3 (contiene la Q).',
    hyExplanation: 'Դա Անտոնիոյի ամենափայլուն պատասխաններից էր 3-րդ հաղորդման երկրորդ շրջանում (պարունակում է Q)։',
  },
];

// 12. Encuentra la pareja (4 barajas temáticas)
export const PAIR_MATCH_DECKS: PairDeck[] = [
  {
    id: 'pm-restaurante', title: 'Restaurante y expresiones', hyTitle: 'Ռեստորան և արտահայտություններ', level: 'A1',
    pairs: [
      { id: 'p1', leftEs: 'La cuenta, por favor', leftHy: 'Հաշիվը, խնդրում եմ', rightEs: 'Pedir para pagar', rightHy: 'Վճարելու համար խնդրել' },
      { id: 'p2', leftEs: 'El menú del día', leftHy: 'Օրվա մենյուն', rightEs: 'Primero, segundo y postre', rightHy: 'Առաջին, երկրորդ և աղանդեր' },
      { id: 'p3', leftEs: 'Café cortado', leftHy: 'Կորտադո սուրճ', rightEs: 'Expreso con poca leche', rightHy: 'Էսպրեսո՝ քիչ կաթով' },
      { id: 'p4', leftEs: 'Hacer una reserva', leftHy: 'Ամրագրում անել', rightEs: 'Guardar una mesa antes', rightHy: 'Նախապես սեղան պահել' },
      { id: 'p5', leftEs: 'Propina', leftHy: 'Թեյավճար', rightEs: 'Dinero extra por buen trato', rightHy: 'Հավելյալ գումար լավ սպասարկման համար' },
      { id: 'p6', leftEs: 'Sobremesa', leftHy: 'Ճաշից հետո զրույց', rightEs: 'Charla tranquila tras comer', rightHy: 'Հանգիստ զրույց ուտելուց հետո' },
    ],
  },
  {
    id: 'pm-viajes', title: 'Aeropuerto y hotel', hyTitle: 'Օդանավակայան և հյուրանոց', level: 'A2',
    pairs: [
      { id: 'v1', leftEs: 'Facturar equipaje', leftHy: 'Գրանցել ուղեբեռը', rightEs: 'Entregar la maleta grande', rightHy: 'Հանձնել մեծ ճամպրուկը' },
      { id: 'v2', leftEs: 'Puerta de embarque', leftHy: 'Նստեցման դարպաս', rightEs: 'Acceso para subir al avión', rightHy: 'Մուտք դեպի ինքնաթիռ' },
      { id: 'v3', leftEs: 'Escala', leftHy: 'Տրանզիտային կանգառ', rightEs: 'Parada intermedia del vuelo', rightHy: 'Թռիչքի միջանկյալ կանգառ' },
      { id: 'v4', leftEs: 'Recepción', leftHy: 'Ընդունարան', rightEs: 'Registro de llegada al hotel', rightHy: 'Հյուրանոցում գրանցման կետ' },
      { id: 'v5', leftEs: 'Media pensión', leftHy: 'Կիսապանսիոն', rightEs: 'Desayuno y cena incluidos', rightHy: 'Ներառյալ նախաճաշ և ընթրիք' },
      { id: 'v6', leftEs: 'Cinta de equipajes', leftHy: 'Ուղեբեռի ժապավեն', rightEs: 'Recoger maletas al llegar', rightHy: 'Վերցնել ճամպրուկները ժամանելիս' },
    ],
  },
  {
    id: 'pm-expresiones', title: 'Expresiones de Pasapalabra', hyTitle: '«Պասապալաբրայի» արտահայտություններ', level: 'B1',
    pairs: [
      { id: 'e1', leftEs: 'Vamos a por ello', leftHy: 'Առա՛ջ, անենք դա', rightEs: 'Empezar un reto con energía', rightHy: 'Եռանդով սկսել փորձությունը' },
      { id: 'e2', leftEs: 'Estar en blanco', leftHy: 'Ոչինչ չհիշել', rightEs: 'No recordar nada en ese instante', rightHy: 'Այդ պահին ոչինչ չհիշել' },
      { id: 'e3', leftEs: 'Lo prometido es deuda', leftHy: 'Խոստումը պարտք է', rightEs: 'Cumplir la palabra dada', rightHy: 'Կատարել տված խոստումը' },
      { id: 'e4', leftEs: 'Tirarse a la piscina', leftHy: 'Ռիսկի դիմել', rightEs: 'Arriesgarse con decisión', rightHy: 'Վճռականորեն ռիսկի գնալ' },
      { id: 'e5', leftEs: 'Meter el dedo en la llaga', leftHy: 'Վերքի վրա աղ լցնել', rightEs: 'Recordar un punto sensible', rightHy: 'Հիշեցնել զգայուն թեմայի մասին' },
      { id: 'e6', leftEs: 'Con pico y pala', leftHy: 'Քրտնաջան աշխատանքով', rightEs: 'Avanzar con gran esfuerzo diario', rightHy: 'Ամենօրյա համառ աշխատանքով առաջ գնալ' },
    ],
  },
  {
    id: 'pm-sinonimos', title: 'Sinónimos cultos', hyTitle: 'Գրական հոմանիշներ', level: 'B2',
    pairs: [
      { id: 's1', leftEs: 'Ocaso', leftHy: 'Մայրամուտ', rightEs: 'Puesta de sol', rightHy: 'Արևի մայր մտնելը' },
      { id: 's2', leftEs: 'Osamenta', leftHy: 'Կմախք', rightEs: 'Esqueleto completo', rightHy: 'Ամբողջական կմախք' },
      { id: 's3', leftEs: 'Obstaculizar', leftHy: 'Խոչընդոտել', rightEs: 'Estorbar el paso', rightHy: 'Փակել կամ դժվարացնել անցումը' },
      { id: 's4', leftEs: 'Resarcir', leftHy: 'Փոխհատուցել', rightEs: 'Compensar un daño o esfuerzo', rightHy: 'Հատուցել վնասի կամ ջանքի դիմաց' },
      { id: 's5', leftEs: 'Amonestación', leftHy: 'Նկատողություն', rightEs: 'Sermón o reprensión', rightHy: 'Հանդիմանություն' },
      { id: 's6', leftEs: 'Pantufla', leftHy: 'Հողաթափ', rightEs: 'Zapatilla sin talón', rightHy: 'Առանց կրունկի տնային կոշիկ' },
    ],
  },
];

// 13. Ordena la historia (6 historias paso a paso)
export const STORY_ORDER_PUZZLES: StoryOrderPuzzle[] = [
  {
    id: 'st-1', title: 'Un viaje en avión desde casa hasta el hotel', hyTitle: 'Օդային ճամփորդություն տնից մինչև հյուրանոց', level: 'A1',
    steps: [
      { id: 's1', es: 'Preparo la maleta y compruebo que llevo el pasaporte.', hy: 'Պատրաստում եմ ճամպրուկը և ստուգում, որ անձնագիրս հետս է։' },
      { id: 's2', es: 'Llego al aeropuerto y facturo mi equipaje en el mostrador.', hy: 'Հասնում եմ օդանավակայան և գրանցում ուղեբեռս կետում։' },
      { id: 's3', es: 'Paso el control de seguridad y busco mi puerta de embarque.', hy: 'Անցնում եմ անվտանգության ստուգումը և գտնում նստեցման դարպասը։' },
      { id: 's4', es: 'Subo al avión, me abrocho el cinturón y despegamos.', hy: 'Բարձրանում եմ ինքնաթիռ, կապում գոտին և թռչում ենք։' },
      { id: 's5', es: 'Aterrizamos, recojo la maleta en la cinta y tomo un taxi al hotel.', hy: 'Վայրէջք ենք կատարում, վերցնում եմ ճամպրուկը և տաքսիով գնում հյուրանոց։' },
    ],
  },
  {
    id: 'st-2', title: 'Una cena perfecta en Madrid', hyTitle: 'Կատարյալ ընթրիք Մադրիդում', level: 'A2',
    steps: [
      { id: 'c1', es: 'Llamo por la mañana para reservar una mesa para dos personas.', hy: 'Առավոտյան զանգում եմ՝ երկու հոգու համար սեղան ամրագրելու։' },
      { id: 'c2', es: 'Al llegar, el camarero nos saluda y nos entrega la carta.', hy: 'Հասնելիս մատուցողը մեզ ողջունում է և տալիս ճաշացանկը։' },
      { id: 'c3', es: 'Pedimos unas tapas para compartir, plato principal y agua fresca.', hy: 'Պատվիրում ենք նախուտեստներ կիսելու համար, հիմնական ուտեստ և սառը ջուր։' },
      { id: 'c4', es: 'Disfrutamos de un flan casero de postre y charlamos en la sobremesa.', hy: 'Աղանդերին վայելում ենք տնական ֆլան և զրուցում սեղանի շուրջ։' },
      { id: 'c5', es: 'Pedimos la cuenta, pagamos con tarjeta y damos las gracias.', hy: 'Խնդրում ենք հաշիվը, վճարում քարտով և շնորհակալություն հայտնում։' },
    ],
  },
  {
    id: 'st-3', title: 'El gran día de Antonio en el Programa 3', hyTitle: 'Անտոնիոյի պատմական օրը 3-րդ հաղորդման մեջ', level: 'B1',
    steps: [
      { id: 'p1', es: 'Carlos supera a Paloma en La silla azul y se convierte en el rival de Antonio.', hy: 'Կառլոսը հաղթում է Պալոմային Կապույտ աթոռում և դառնում Անտոնիոյի մրցակիցը։' },
      { id: 'p2', es: 'El equipo naranja acumula 74 segundos tras completar el panel de cosas ligeras.', hy: 'Նարնջագույն թիմը կուտակում է 74 վայրկյան՝ փակելով «Թեթև բաներ» վահանակը։' },
      { id: 'p3', es: 'En El Rosco, Antonio alcanza 24 aciertos y solo le queda la letra J.', hy: 'Ռոսկոյում Անտոնիոն հասնում է 24 ճիշտ պատասխանի, և մնում է միայն J տառը։' },
      { id: 'p4', es: 'Respira hondo, responde «Jaruzelski» y gana el bote de 1.164.000 euros.', hy: 'Խորը շունչ է քաշում, պատասխանում «Յարուզելսկի» և շահում 1.164.000 եվրո բոտը։' },
      { id: 'p5', es: 'Cumple su promesa en directo y se corta el pelo entre aplausos y abrazos.', hy: 'Ուղիղ եթերում կատարում է իր խոստումը և ծափահարությունների ներքո կտրում մազերը։' },
    ],
  },
  {
    id: 'st-4', title: 'Cómo preparar una auténtica tortilla española', hyTitle: 'Ինչպես պատրաստել իսկական իսպանական տորտիլյա', level: 'A2',
    steps: [
      { id: 't1', es: 'Pelamos, lavamos y cortamos las patatas en láminas finas.', hy: 'Կլպում, լվանում և բարակ շերտերով կտրատում ենք կարտոֆիլը։' },
      { id: 't2', es: 'Pochamos las patatas despacio en abundante aceite de oliva con sal.', hy: 'Կարտոֆիլը դանդաղ տապակում ենք առատ ձիթայուղի մեջ՝ աղով։' },
      { id: 't3', es: 'Escurrimos bien el aceite y mezclamos las patatas con huevos batidos.', hy: 'Լավ քամում ենք ձեթը և կարտոֆիլը խառնում հարած ձվի հետ։' },
      { id: 't4', es: 'Cuajamos la mezcla en la sartén y le damos la vuelta con un plato.', hy: 'Զանգվածը եփում ենք թավայում և ափսեի օգնությամբ շրջում։' },
      { id: 't5', es: 'Dejamos reposar un par de minutos y la servimos caliente o templada.', hy: 'Թողնում ենք մի քանի րոպե հանգստանա և մատուցում տաք կամ գոլ վիճակում։' },
    ],
  },
  {
    id: 'st-5', title: 'Cambiar una prenda en la tienda', hyTitle: 'Խանութում հագուստ փոխանակելը', level: 'B1',
    steps: [
      { id: 'ch1', es: 'Compro un abrigo en las rebajas, pero al llegar a casa veo que me queda grande.', hy: 'Զեղչերին վերարկու եմ գնում, բայց տանը տեսնում եմ, որ ինձ մեծ է։' },
      { id: 'ch2', es: 'Busco el tique de compra y compruebo que estoy dentro del plazo de devolución.', hy: 'Գտնում եմ գնման կտրոնը և ստուգում, որ վերադարձի ժամկետի մեջ եմ։' },
      { id: 'ch3', es: 'Vuelvo a la tienda y le explico el problema amablemente al vendedor.', hy: 'Վերադառնում եմ խանութ և սիրալիր բացատրում խնդիրը վաճառողին։' },
      { id: 'ch4', es: 'Paso por el probador con una talla menor y compruebo que me queda perfecta.', hy: 'Մեկ չափ փոքրով մտնում եմ հանդերձարան և տեսնում, որ հիանալի է նստում։' },
      { id: 'ch5', es: 'En la caja hacen el cambio sin coste adicional y me entregan un nuevo comprobante.', hy: 'Դրամարկղում առանց հավելավճարի փոխանակում են և տալիս նոր կտրոն։' },
    ],
  },
];

// 14. Trabalenguas (10 trabalenguas clásicos con práctica de pronunciación)
export const TRABALENGUAS_ITEMS: TrabalenguasItem[] = [
  {
    id: 'tr-1', title: 'Tres tristes tigres', hyTitle: 'Երեք տխուր վագրերը', level: 'A1', focusSound: 'TR / R',
    text: 'Tres tristes tigres tragaban trigo en un trigal; en tres tristes trastos tragaban trigo tres tristes tigres.',
    hyText: 'Երեք տխուր վագրեր ցորենի արտում ցորեն էին կուլ տալիս. երեք տխուր ամանների մեջ երեք տխուր վագրեր ցորեն էին կուլ տալիս։',
    tip: 'Articula con claridad el grupo «tr» sin acelerar al principio.', hyTip: 'Հստակ արտասանիր «tr» հնչյունակապակցությունը՝ սկզբում չշտապելով։', targetSec: 8,
  },
  {
    id: 'tr-2', title: 'El perro de San Roque', hyTitle: 'Սան Ռոկեի շունը', level: 'A1', focusSound: 'RR / R',
    text: 'El perro de San Roque no tiene rabo porque Ramón Rodríguez se lo ha cortado.',
    hyText: 'Սան Ռոկեի շունը պոչ չունի, որովհետև Ռամոն Ռոդրիգեսը կտրել է այն։',
    tip: 'Marca la vibración fuerte de la «rr» y la «r» inicial.', hyTip: 'Ընդգծիր «rr»-ի և բառասկզբի «r»-ի ուժեղ թրթիռը։', targetSec: 6,
  },
  {
    id: 'tr-3', title: 'Pablito clavó un clavito', hyTitle: 'Պաբլիտոն մի մեխ խփեց', level: 'A1', focusSound: 'CL / PL',
    text: 'Pablito clavó un clavito en la calva de un calvito; en la calva de un calvito, un clavito clavó Pablito.',
    hyText: 'Պաբլիտոն մի փոքրիկ մեխ խփեց մի ճաղատիկի գլխին. մի ճաղատիկի գլխին փոքրիկ մեխ խփեց Պաբլիտոն։',
    tip: 'Separa bien las sílabas «cla-vi-to» y «cal-vi-to».', hyTip: 'Հստակ տարբերակիր «cla-vi-to» և «cal-vi-to» վանկերը։', targetSec: 7,
  },
  {
    id: 'tr-4', title: 'Erre con erre cigarro', hyTitle: 'Ռ-ն ռ-ի հետ՝ սիգար', level: 'A2', focusSound: 'RR',
    text: 'Erre con erre cigarro, erre con erre barril; rápido corren los carros cargados de azúcar del ferrocarril.',
    hyText: 'Ռ-ն ռ-ի հետ՝ սիգար, ռ-ն ռ-ի հետ՝ տակառ. արագ են սլանում երկաթուղու շաքարով բեռնված վագոնները։',
    tip: 'Respira antes de «rápido corren los carros» para mantener el ritmo.', hyTip: 'Շունչ քաշիր «rápido corren los carros» հատվածից առաջ՝ ռիթմը պահելու համար։', targetSec: 8,
  },
  {
    id: 'tr-5', title: 'Como poco coco como', hyTitle: 'Քանի որ քիչ կոկոս եմ ուտում', level: 'A2', focusSound: 'C / P',
    text: 'Compadre, cómprame un coco. Compadre, no compro coco, porque como poco coco como, poco coco compro.',
    hyText: 'Ընկե՛ր, ինձ համար կոկոս գնիր։ Ընկե՛ր, կոկոս չեմ գնում, որովհետև քանի որ քիչ կոկոս եմ ուտում, քիչ կոկոս եմ գնում։',
    tip: 'Distingue claramente «como» (verbo comer y conjunción) y «coco».', hyTip: 'Հստակ արտասանիր «como» և «coco» բառերը։', targetSec: 8,
  },
  {
    id: 'tr-6', title: 'Pepe Pecas pica papas', hyTitle: 'Պեպե Պեկասը կարտոֆիլ է կտրում', level: 'A2', focusSound: 'P',
    text: 'Pepe Pecas pica papas con un pico, con un pico pica papas Pepe Pecas.',
    hyText: 'Պեպե Պեկասը կարտոֆիլ է փորում քլունգով, քլունգով կարտոֆիլ է փորում Պեպե Պեկասը։',
    tip: 'Mantén la «p» explosiva sin aspirarla demasiado.', hyTip: 'Իսպաներեն «p»-ն արտասանիր մաքուր և հստակ։', targetSec: 6,
  },
  {
    id: 'tr-7', title: 'El cielo está enladrillado', hyTitle: 'Երկինքը աղյուսապատ է', level: 'B1', focusSound: 'LL / DR',
    text: 'El cielo está enladrillado, ¿quién lo desenladrillará? El desenladrillador que lo desenladrille, buen desenladrillador será.',
    hyText: 'Երկինքը աղյուսապատ է, ո՞վ կքանդի նրա աղյուսները։ Այն աղյուսաքանդողը, ով կքանդի, լավ աղյուսաքանդող կլինի։',
    tip: 'Divide la palabra larga: des-en-la-dri-lla-dor.', hyTip: 'Երկար բառը բաժանիր վանկերի՝ des-en-la-dri-lla-dor։', targetSec: 9,
  },
  {
    id: 'tr-8', title: 'Parangaricutirimícuaro', hyTitle: 'Պարանգարիկուտիրիմիկուարո', level: 'B2', focusSound: 'R / C / T',
    text: 'El rey de Constantinopla se quiere desconstantinopolizar; el que lo desconstantinopolice, buen desconstantinopolizador será.',
    hyText: 'Կոստանդնուպոլսի արքան ուզում է ապակոստանդնուպոլսացվել. ով նրան ապակոստանդնուպոլսացնի, լավ ապակոստանդնուպոլսացնող կլինի։',
    tip: 'Practícalo primero a velocidad media marcando cada vocal.', hyTip: 'Սկզբում վարժվիր միջին արագությամբ՝ ընդգծելով յուրաքանչյուր ձայնավոր։', targetSec: 10,
  },
];

// 15. Tableros extra de Sopa de letras (se suman a los 5 originales)
export const SOPA_EXTRA_BOARDS: SopaBoard[] = [
  {
    id: 'sopa-p3', title: 'Programa 3 — El Bote de Antonio', hyTitle: 'Հաղորդում 3 — Անտոնիոյի գլխավոր մրցանակը', level: 'B1',
    words: [
      { word: 'SALMON', hy: 'Սաղմոն', clue: 'Pez marino de carne rojiza', hyClue: 'Կարմրավուն մսով ծովային ձուկ' },
      { word: 'LAUREL', hy: 'Դափնի', clue: 'Árbol símbolo de gloria', hyClue: 'Փառքի խորհրդանիշ ծառ' },
      { word: 'HOGUERA', hy: 'Խարույկ', clue: 'Fuego hecho al aire libre', hyClue: 'Բաց երկնքի տակ վառվող կրակ' },
      { word: 'MOFETA', hy: 'Ժանտաքիս', clue: 'Animal de olor fétido', hyClue: 'Գարշահոտ արձակող կենդանի' },
      { word: 'RAMPA', hy: 'Թեքահարթակ', clue: 'Plano inclinado para subir', hyClue: 'Թեք հարթություն' },
      { word: 'BODA', hy: 'Հարսանիք', clue: 'Ceremonia de matrimonio', hyClue: 'Ամուսնության արարողություն' },
    ],
  },
  {
    id: 'sopa-restaurante', title: 'En el restaurante y la cocina', hyTitle: 'Ռեստորանում և խոհանոցում', level: 'A1',
    words: [
      { word: 'CARTA', hy: 'Ճաշացանկ', clue: 'Lista de platos', hyClue: 'Ուտեստների ցանկ' },
      { word: 'POSTRE', hy: 'Աղանդեր', clue: 'Plato dulce final', hyClue: 'Քաղցր ուտեստ ճաշի վերջում' },
      { word: 'SARTEN', hy: 'Թավա', clue: 'Para freír la tortilla', hyClue: 'Տորտիլյա տապակելու համար' },
      { word: 'QUESO', hy: 'Պանիր', clue: 'Alimento lácteo', hyClue: 'Կաթնամթերք' },
      { word: 'TOMATE', hy: 'Լոլիկ', clue: 'Fruto rojo jugoso', hyClue: 'Հյութեղ կարմիր բանջարեղեն' },
      { word: 'CAFE', hy: 'Սուրճ', clue: 'Bebida caliente', hyClue: 'Տաք ըմպելիք' },
    ],
  },
  {
    id: 'sopa-viajes', title: 'Aeropuerto, hotel y ciudad', hyTitle: 'Օդանավակայան, հյուրանոց և քաղաք', level: 'A2',
    words: [
      { word: 'AVION', hy: 'Ինքնաթիռ', clue: 'Transporte aéreo', hyClue: 'Օդային տրանսպորտ' },
      { word: 'MALETA', hy: 'Ճամպրուկ', clue: 'Equipaje de viaje', hyClue: 'Ճամփորդական ուղեբեռ' },
      { word: 'HOTEL', hy: 'Հյուրանոց', clue: 'Alojamiento turístico', hyClue: 'Զբոսաշրջային կացարան' },
      { word: 'METRO', hy: 'Մետրո', clue: 'Tren subterráneo', hyClue: 'Ստորգետնյա գնացք' },
      { word: 'TAXI', hy: 'Տաքսի', clue: 'Coche con taxímetro', hyClue: 'Սակաչափով մեքենա' },
      { word: 'PLAZA', hy: 'Հրապարակ', clue: 'Espacio abierto urbano', hyClue: 'Քաղաքային բաց տարածք' },
    ],
  },
];

// 16. Pista musical extra del Programa 3 (se suma a las 4 originales)
export const PISTA_MUSICAL_P3: PistaMusicalItem[] = [
  {
    id: 'pm-p3-1', episode: 'p3', youtubeId: 'p_cg9AGn4_E', startSec: 579, endSec: 690, timecode: '9:39',
    year: '2002',
    clueEs: 'Canción pop en español del año 2002 interpretada por Coti que incluye «No niegues que me buscaste».',
    clueHy: '2002 թվականի իսպաներեն փոփ երգ Կոտիի կատարմամբ՝ «Մի՛ ժխտիր, որ փնտրել ես ինձ» տողով։',
    options: [
      { id: 'p3m1-a', text: 'Antes que ver el sol (Coti)', hy: 'Antes que ver el sol (Կոտի)', isCorrect: true },
      { id: 'p3m1-b', text: 'La camisa negra (Juanes)', hy: 'La camisa negra (Խուանես)', isCorrect: false },
      { id: 'p3m1-c', text: 'Corazón partío (Alejandro Sanz)', hy: 'Corazón partío (Ալեխանդրո Սանս)', isCorrect: false },
      { id: 'p3m1-d', text: 'Bailando (Enrique Iglesias)', hy: 'Bailando (Էնրիկե Իգլեսիաս)', isCorrect: false },
    ],
    explanation: 'En el duelo entre Dafne y Marta del Programa 3 sonó este gran éxito de Coti.',
    hyExplanation: '3-րդ հաղորդման Դաֆնեի և Մարտայի մենամարտում հնչեց Կոտիի այս հիթը։',
  },
  {
    id: 'pm-p3-2', episode: 'p3', youtubeId: 'p_cg9AGn4_E', startSec: 699, endSec: 775, timecode: '11:39',
    year: '1956',
    clueEs: 'Clásico inolvidable del rock and roll interpretado por Elvis Presley (duelo entre Antonio y Carlos).',
    clueHy: 'Ռոք-ն-ռոլի անմոռանալի դասական՝ Էլվիս Փրեսլիի կատարմամբ (Անտոնիոյի և Կառլոսի մենամարտը)։',
    options: [
      { id: 'p3m2-a', text: 'Don’t Be Cruel (Elvis Presley)', hy: 'Don’t Be Cruel (Էլվիս Փրեսլի)', isCorrect: true },
      { id: 'p3m2-b', text: 'Imagine (John Lennon)', hy: 'Imagine (Ջոն Լենոն)', isCorrect: false },
      { id: 'p3m2-c', text: 'Yesterday (The Beatles)', hy: 'Yesterday (Բիթլզ)', isCorrect: false },
      { id: 'p3m2-d', text: 'Hotel California (Eagles)', hy: 'Hotel California (Իգլզ)', isCorrect: false },
    ],
    explanation: 'Antonio la adivinó al instante diciendo «Don’t be cruel, Elvis».',
    hyExplanation: 'Անտոնիոն ակնթարթորեն գուշակեց՝ ասելով «Don’t be cruel, Elvis»։',
  },
  {
    id: 'pm-p3-3', episode: 'p3', youtubeId: 'p_cg9AGn4_E', startSec: 793, endSec: 940, timecode: '13:13',
    year: '1988',
    clueEs: 'Tema español de 1988 cuya pista divertida con otras palabras fue «Bucea sin ti».',
    clueHy: '1988 թ. իսպանական երգ, որի կատակային հուշումն էր «Սուզվում է առանց քեզ» (bucea -> nada — լողում է / ոչինչ)։',
    options: [
      { id: 'p3m3-a', text: 'Nada sin ti (Eros Ramazzotti)', hy: 'Nada sin ti (Էրոս Ռամազոտի)', isCorrect: true },
      { id: 'p3m3-b', text: 'Bajo el mar (La Sirenita)', hy: 'Bajo el mar (Ջրահարսը)', isCorrect: false },
      { id: 'p3m3-c', text: 'Mediterráneo (Serrat)', hy: 'Mediterráneo (Սերատ)', isCorrect: false },
      { id: 'p3m3-d', text: 'Vivir mi vida (Marc Anthony)', hy: 'Vivir mi vida (Մարկ Էնթոնի)', isCorrect: false },
    ],
    explanation: 'El juego de palabras usó «bucea» como pista de «nada» (del verbo nadar).',
    hyExplanation: 'Բառախաղը կառուցված էր «bucea» (սուզվում է) և «nada» (լողում է / ոչինչ) բառերի վրա։',
  },
];

// 17. Listas para Memoria de palabras (por nivel)
export const WORD_MEMORY_POOLS: Record<'A1' | 'A2' | 'B1' | 'B2', { es: string; hy: string }[]> = {
  A1: [
    { es: 'Mesa', hy: 'Սեղան' }, { es: 'Agua', hy: 'Ջուր' }, { es: 'Café', hy: 'Սուրճ' },
    { es: 'Avión', hy: 'Ինքնաթիռ' }, { es: 'Hotel', hy: 'Հյուրանոց' }, { es: 'Taxi', hy: 'Տաքսի' },
    { es: 'Playa', hy: 'Լողափ' }, { es: 'Perro', hy: 'Շուն' }, { es: 'Libro', hy: 'Գիրք' },
    { es: 'Queso', hy: 'Պանիր' }, { es: 'Fruta', hy: 'Միրգ' }, { es: 'Calle', hy: 'Փողոց' },
    { es: 'Gato', hy: 'Կատու' }, { es: 'Reloj', hy: 'Ժամացույց' }, { es: 'Nieve', hy: 'Ձյուն' },
  ],
  A2: [
    { es: 'Maleta', hy: 'Ճամպրուկ' }, { es: 'Camarero', hy: 'Մատուցող' }, { es: 'Semáforo', hy: 'Լուսացույց' },
    { es: 'Tostada', hy: 'Տոստ' }, { es: 'Andén', hy: 'Կառամատույց' }, { es: 'Propina', hy: 'Թեյավճար' },
    { es: 'Sartén', hy: 'Թավա' }, { es: 'Cebolla', hy: 'Սոխ' }, { es: 'Delfín', hy: 'Դելֆին' },
    { es: 'Recuerdo', hy: 'Հուշանվեր' }, { es: 'Probador', hy: 'Հանդերձարան' }, { es: 'Estadio', hy: 'Մարզադաշտ' },
    { es: 'Cascada', hy: 'Ջրվեժ' }, { es: 'Mochila', hy: 'Ուսապարկ' }, { es: 'Balcón', hy: 'Պատշգամբ' },
  ],
  B1: [
    { es: 'Sobremesa', hy: 'Ճաշից հետո զրույց' }, { es: 'Aduana', hy: 'Մաքսատուն' }, { es: 'Transbordo', hy: 'Տեղափոխում' },
    { es: 'Senderismo', hy: 'Քայլարշավ' }, { es: 'Devolución', hy: 'Վերադարձ' }, { es: 'Camaleón', hy: 'Քամելեոն' },
    { es: 'Ecosistema', hy: 'Էկոհամակարգ' }, { es: 'Hoguera', hy: 'Խարույկ' }, { es: 'Laurel', hy: 'Դափնի' },
    { es: 'Brújula', hy: 'Կողմնացույց' }, { es: 'Colador', hy: 'Քամիչ' }, { es: 'Prórroga', hy: 'Լրացուցիչ ժամանակ' },
    { es: 'Atajo', hy: 'Կարճ ճանապարհ' }, { es: 'Caducidad', hy: 'Պիտանելիության ժամկետ' }, { es: 'Barista', hy: 'Բարիստա' },
  ],
  B2: [
    { es: 'Etimología', hy: 'Ստուգաբանություն' }, { es: 'Maridaje', hy: 'Գինու և ուտեստի համադրություն' }, { es: 'Paradoja', hy: 'Պարադոքս' },
    { es: 'Osamenta', hy: 'Կմախք' }, { es: 'Laqueario', hy: 'Լակեարիոս' }, { es: 'Insonorizado', hy: 'Ձայնամեկուսացված' },
    { es: 'Biodiversidad', hy: 'Կենսաբազմազանություն' }, { es: 'Reembolso', hy: 'Գումարի վերադարձ' }, { es: 'Conserjería', hy: 'Կոնսիերժի ծառայություն' },
    { es: 'Sostenible', hy: 'Կայուն' }, { es: 'Conciliación', hy: 'Համադրում' }, { es: 'Emplatado', hy: 'Մատուցման ձևավորում' },
    { es: 'Circunvalación', hy: 'Շրջանցիկ մայրուղի' }, { es: 'Travesía', hy: 'Երկար անցում' }, { es: 'Alérgeno', hy: 'Ալերգեն' },
  ],
};
