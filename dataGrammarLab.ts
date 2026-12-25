export interface GrammarExercise {
  id: string;
  promptEs: string;
  promptHy: string;
  options: { es: string; hy: string; correct: boolean }[];
  correctAnswer: string;
  explanationEs: string;
  explanationHy: string;
}

export interface GrammarModule {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  formulaEs: string;
  summaryEs: string;
  summaryHy: string;
  examples: { es: string; hy: string }[];
  exercises: GrammarExercise[];
}

export interface ConjugationVerb {
  infinitive: string;
  hyInfinitive: string;
  tense: 'Presente' | 'Pretérito Indefinido' | 'Pretérito Imperfecto' | 'Futuro Simple';
  hyTense: string;
  forms: {
    pronoun: string;
    answer: string;
  }[];
}

export const GRAMMAR_MODULES: GrammarModule[] = [
  {
    id: 'g-presente',
    title: 'Presente de Indicativo',
    hyTitle: 'Սահմանական եղանակի ներկա ժամանակ',
    level: 'A1',
    formulaEs: '-AR: -o, -as, -a, -amos, -áis, -an · -ER/-IR: -o, -es, -e, -emos/-imos, -éis/-ís, -en',
    summaryEs: 'Se usa para rutinas diarias, hechos permanentes, descripciones y verdades universales.',
    summaryHy: 'Օգտագործվում է ամենօրյա սովորությունների, մշտական փաստերի և նկարագրությունների համար։',
    examples: [
      { es: 'Todos los días estudio español y escucho música.', hy: 'Ամեն օր իսպաներեն եմ սովորում և երաժշտություն լսում։' },
      { es: 'Nosotros vivimos cerca de la plaza principal.', hy: 'Մենք ապրում ենք գլխավոր հրապարակի մոտ։' },
    ],
    exercises: [
      {
        id: 'pr-1', promptEs: 'Cada mañana yo ______ (beber) un café cortado antes de trabajar.',
        promptHy: 'Ամեն առավոտ ես աշխատելուց առաջ կորտադո սուրճ եմ խմում։',
        options: [
          { es: 'bebo', hy: 'խմում եմ', correct: true },
          { es: 'bebes', hy: 'խմում ես', correct: false },
          { es: 'bebe', hy: 'խմում է', correct: false },
          { es: 'bebemos', hy: 'խմում ենք', correct: false },
        ],
        correctAnswer: 'bebo',
        explanationEs: 'Para «yo» en Presente de Indicativo, los verbos regulares en -er terminan en «-o» (beber → bebo).',
        explanationHy: '«Yo» դեմքի համար ներկա ժամանակում -er կանոնավոր բայերը ստանում են «-o» վերջավորություն (beber → bebo)։',
      },
      {
        id: 'pr-2', promptEs: 'Mis amigos siempre ______ (tener) buenas ideas para el fin de semana.',
        promptHy: 'Իմ ընկերները միշտ լավ գաղափարներ ունեն հանգստյան օրերի համար։',
        options: [
          { es: 'tienen', hy: 'ունեն', correct: true },
          { es: 'tiene', hy: 'ունի', correct: false },
          { es: 'tengo', hy: 'ունեմ', correct: false },
          { es: 'tenéis', hy: 'ունեք', correct: false },
        ],
        correctAnswer: 'tienen',
        explanationEs: '«Mis amigos» corresponde a «ellos», y el verbo irregular «tener» cambia a «tienen».',
        explanationHy: '«Mis amigos»-ը համապատասխանում է «ellos» դեմքին, իսկ «tener» բայը դառնում է «tienen»։',
      },
      {
        id: 'pr-3', promptEs: '¿A qué hora ______ (empezar) el programa de Pasapalabra?',
        promptHy: 'Ժամը քանիսի՞ն է սկսվում «Պասապալաբրա» հաղորդումը։',
        options: [
          { es: 'empieza', hy: 'սկսվում է', correct: true },
          { es: 'empeza', hy: '(սխալ ձև)', correct: false },
          { es: 'empiezo', hy: 'սկսում եմ', correct: false },
          { es: 'empiezan', hy: 'սկսվում են', correct: false },
        ],
        correctAnswer: 'empieza',
        explanationEs: '«Empezar» diptonga la e en ie (e → ie) en tercera persona singular: «empieza».',
        explanationHy: '«Empezar» բայում e-ն դառնում է ie՝ երրորդ դեմք եզակիում՝ «empieza»։',
      },
    ],
  },
  {
    id: 'g-perfecto',
    title: 'Pretérito Perfecto',
    hyTitle: 'Անցյալ կատարյալ (ներկային կապված)',
    level: 'A2',
    formulaEs: 'he / has / ha / hemos / habéis / han + participio (-ado / -ido)',
    summaryEs: 'Expresa acciones pasadas conectadas con el presente (hoy, esta semana, ya, todavía no, alguna vez).',
    summaryHy: 'Արտահայտում է անցյալ գործողություններ՝ կապված ներկայի հետ (այսօր, այս շաբաթ, արդեն, երբևէ)։',
    examples: [
      { es: 'Hoy hemos practicado dos roscos completos.', hy: 'Այսօր երկու ամբողջական ռոսկո ենք խաղացել։' },
      { es: '¿Has probado alguna vez la tortilla española?', hy: 'Երբևէ փորձե՞լ ես իսպանական տորտիլյա։' },
    ],
    exercises: [
      {
        id: 'pf-1', promptEs: 'Esta mañana yo ______ (escribir) un mensaje a mi profesora de español.',
        promptHy: 'Այս առավոտ ես հաղորդագրություն եմ գրել իմ իսպաներենի ուսուցչուհուն։',
        options: [
          { es: 'he escrito', hy: 'գրել եմ', correct: true },
          { es: 'he escribido', hy: '(սխալ դերբայ)', correct: false },
          { es: 'ha escrito', hy: 'գրել է', correct: false },
          { es: 'hemos escrito', hy: 'գրել ենք', correct: false },
        ],
        correctAnswer: 'he escrito',
        explanationEs: 'El participio de «escribir» es irregular: «escrito» (nunca «escribido»).',
        explanationHy: '«Escribir» բայի դերբայը անկանոն է՝ «escrito» (երբեք «escribido» չէ)։',
      },
      {
        id: 'pf-2', promptEs: '¿Todavía no ______ (ver, vosotros) el Programa 3 del bote de Antonio?',
        promptHy: 'Դուք դեռ չե՞ք դիտել Անտոնիոյի գլխավոր մրցանակի 3-րդ հաղորդումը։',
        options: [
          { es: 'habéis visto', hy: 'տեսել եք', correct: true },
          { es: 'habéis veído', hy: '(սխալ ձև)', correct: false },
          { es: 'han visto', hy: 'տեսել են', correct: false },
          { es: 'hemos visto', hy: 'տեսել ենք', correct: false },
        ],
        correctAnswer: 'habéis visto',
        explanationEs: 'Con «vosotros» usamos «habéis» + el participio irregular «visto» (de ver).',
        explanationHy: '«Vosotros»-ի հետ օգտագործվում է «habéis» + անկանոն «visto» դերբայը։',
      },
      {
        id: 'pf-3', promptEs: 'Hoy el avión ______ (salir) puntual desde la Terminal 4.',
        promptHy: 'Այսօր ինքնաթիռը ժամանակին է մեկնել 4-րդ տերմինալից։',
        options: [
          { es: 'ha salido', hy: 'մեկնել է', correct: true },
          { es: 'he salido', hy: 'մեկնել եմ', correct: false },
          { es: 'han salido', hy: 'մեկնել են', correct: false },
          { es: 'había salido', hy: 'մեկնել էր', correct: false },
        ],
        correctAnswer: 'ha salido',
        explanationEs: 'Con marcador «hoy» y sujeto singular («el avión»), corresponde «ha salido».',
        explanationHy: '«Hoy» բառի և եզակի ենթակայի («el avión») հետ օգտագործվում է «ha salido»։',
      },
    ],
  },
  {
    id: 'g-indefinido',
    title: 'Pretérito Indefinido',
    hyTitle: 'Անցյալ կատարյալ (ավարտված գործողություն)',
    level: 'A2',
    formulaEs: 'Ayer, la semana pasada, en 2017 · -é/-aste/-ó · -í/-iste/-ió',
    summaryEs: 'Narra acciones pasadas completamente terminadas en un momento concreto del pasado.',
    summaryHy: 'Պատմում է անցյալում որոշակի պահի լիովին ավարտված գործողությունների մասին (երեկ, անցյալ տարի)։',
    examples: [
      { es: 'El 19 de diciembre de 2017 Antonio ganó el bote.', hy: '2017 թ. դեկտեմբերի 19-ին Անտոնիոն շահեց գլխավոր մրցանակը։' },
      { es: 'Ayer cenamos paella y paseamos por la playa.', hy: 'Երեկ պաելյա ընթրեցինք և զբոսնեցինք լողափով։' },
    ],
    exercises: [
      {
        id: 'in-1', promptEs: 'Ayer nosotros ______ (ir) al aeropuerto para recibir a mis padres.',
        promptHy: 'Երեկ մենք գնացինք օդանավակայան՝ ծնողներիս դիմավորելու։',
        options: [
          { es: 'fuimos', hy: 'գնացինք', correct: true },
          { es: 'íbamos', hy: 'գնում էինք', correct: false },
          { es: 'vamos', hy: 'գնում ենք', correct: false },
          { es: 'fueron', hy: 'գնացին', correct: false },
        ],
        correctAnswer: 'fuimos',
        explanationEs: 'Con «ayer» usamos Indefinido; el verbo irregular «ir» para «nosotros» es «fuimos».',
        explanationHy: '«Ayer»-ի հետ կիրառվում է Indefinido. «ir» բայը «nosotros» դեմքում դառնում է «fuimos»։',
      },
      {
        id: 'in-2', promptEs: 'El verano pasado yo ______ (tener) unas vacaciones inolvidables en Valencia.',
        promptHy: 'Անցյալ ամառ ես անմոռանալի արձակուրդ ունեցա Վալենսիայում։',
        options: [
          { es: 'tuve', hy: 'ունեցա', correct: true },
          { es: 'tení', hy: '(սխալ ձև)', correct: false },
          { es: 'tengo', hy: 'ունեմ', correct: false },
          { es: 'tuvo', hy: 'ունեցավ', correct: false },
        ],
        correctAnswer: 'tuve',
        explanationEs: '«Tener» es irregular en Indefinido con raíz «tuv-»: tuve, tuviste, tuvo.',
        explanationHy: '«Tener» բայը Indefinido-ում անկանոն է՝ «tuv-» արմատով՝ tuve, tuviste, tuvo։',
      },
      {
        id: 'in-3', promptEs: '¿Qué ______ (hacer, tú) anoche después del partido de fútbol?',
        promptHy: 'Ի՞նչ արեցիր երեկ երեկոյան ֆուտբոլի խաղից հետո։',
        options: [
          { es: 'hiciste', hy: 'արեցիր', correct: true },
          { es: 'haciste', hy: '(սխալ ձև)', correct: false },
          { es: 'haces', hy: 'անում ես', correct: false },
          { es: 'hizo', hy: 'արեց', correct: false },
        ],
        correctAnswer: 'hiciste',
        explanationEs: 'La raíz irregular de «hacer» en Indefinido es «hic-»: hice, hiciste, hizo.',
        explanationHy: '«Hacer» բայի անկանոն արմատը Indefinido-ում «hic-» է՝ hice, hiciste, hizo։',
      },
    ],
  },
  {
    id: 'g-imperfecto',
    title: 'Pretérito Imperfecto',
    hyTitle: 'Անցյալ անկատար ժամանակ',
    level: 'A2',
    formulaEs: '-AR: -aba, -abas, -aba, -ábamos, -aban · -ER/-IR: -ía, -ías, -ía, -íamos, -ían',
    summaryEs: 'Describe hábitos en el pasado, escenarios, edades, horas y acciones en desarrollo.',
    summaryHy: 'Նկարագրում է անցյալի սովորություններ, իրավիճակներ, տարիք, ժամ և ընթացքի մեջ եղած գործողություններ։',
    examples: [
      { es: 'Cuando era niño, jugaba al fútbol todas las tardes.', hy: 'Երբ փոքր էի, ամեն երեկո ֆուտբոլ էի խաղում։' },
      { es: 'El hotel tenía vistas preciosas al mar.', hy: 'Հյուրանոցը դեպի ծով հիասքանչ տեսարան ուներ։' },
    ],
    exercises: [
      {
        id: 'im-1', promptEs: 'Antes, mi abuela siempre ______ (preparar) tortilla de patatas los domingos.',
        promptHy: 'Նախկինում տատիկս ամեն կիրակի կարտոֆիլով տորտիլյա էր պատրաստում։',
        options: [
          { es: 'preparaba', hy: 'պատրաստում էր', correct: true },
          { es: 'preparó', hy: 'պատրաստեց', correct: false },
          { es: 'prepara', hy: 'պատրաստում է', correct: false },
          { es: 'preparará', hy: 'կպատրաստի', correct: false },
        ],
        correctAnswer: 'preparaba',
        explanationEs: '«Antes» y «siempre los domingos» indican un hábito repetido en el pasado → Imperfecto.',
        explanationHy: '«Antes» և «siempre los domingos» բառերը ցույց են տալիս անցյալի կրկնվող սովորություն → Imperfecto։',
      },
      {
        id: 'im-2', promptEs: 'Cuando ______ (ser, yo) pequeño, íbamos cada verano a la montaña.',
        promptHy: 'Երբ ես փոքր էի, ամեն ամառ գնում էինք սարեր։',
        options: [
          { es: 'era', hy: 'էի', correct: true },
          { es: 'fui', hy: 'եղա', correct: false },
          { es: 'soy', hy: 'եմ', correct: false },
          { es: 'seré', hy: 'կլինեմ', correct: false },
        ],
        correctAnswer: 'era',
        explanationEs: '«Ser» es uno de los 3 únicos irregulares en Imperfecto (ser → era, ir → iba, ver → veía).',
        explanationHy: '«Ser»-ը Imperfecto-ի երեք անկանոն բայերից մեկն է (ser → era, ir → iba, ver → veía)։',
      },
    ],
  },
  {
    id: 'g-pluscuamperfecto',
    title: 'Pretérito Pluscuamperfecto',
    hyTitle: 'Անցյալ վաղակատար ժամանակ',
    level: 'B1',
    formulaEs: 'había / habías / había / habíamos / habíais / habían + participio',
    summaryEs: 'Expresa una acción anterior a otro momento del pasado («el pasado del pasado»).',
    summaryHy: 'Արտահայտում է անցյալ գործողություն, որը տեղի է ունեցել մեկ այլ անցյալ պահից առաջ։',
    examples: [
      { es: 'Cuando llegamos al restaurante, ya habían cerrado la cocina.', hy: 'Երբ հասանք ռեստորան, խոհանոցն արդեն փակել էին։' },
      { es: 'Nunca había visto un Rosco tan emocionante.', hy: 'Երբեք այդքան հուզիչ Ռոսկո չէի տեսել։' },
    ],
    exercises: [
      {
        id: 'pl-1', promptEs: 'Cuando llegué a la estación, el tren ya ______ (salir).',
        promptHy: 'Երբ հասա կայարան, գնացքն արդեն մեկնել էր։',
        options: [
          { es: 'había salido', hy: 'մեկնել էր', correct: true },
          { es: 'ha salido', hy: 'մեկնել է', correct: false },
          { es: 'salía', hy: 'մեկնում էր', correct: false },
          { es: 'saldrá', hy: 'կմեկնի', correct: false },
        ],
        correctAnswer: 'había salido',
        explanationEs: 'El tren salió antes de que yo llegara; por eso usamos Pluscuamperfecto: «había salido».',
        explanationHy: 'Գնացքը մեկնել էր իմ հասնելուց առաջ, ուստի կիրառվում է Pluscuamperfecto՝ «había salido»։',
      },
      {
        id: 'pl-2', promptEs: 'Antes de ganar el bote, Antonio ya ______ (participar) en 125 programas.',
        promptHy: 'Մինչ գլխավոր մրցանակը շահելը Անտոնիոն արդեն մասնակցել էր 125 հաղորդման։',
        options: [
          { es: 'había participado', hy: 'մասնակցել էր', correct: true },
          { es: 'participó', hy: 'մասնակցեց', correct: false },
          { es: 'ha participado', hy: 'մասնակցել է', correct: false },
          { es: 'habían participado', hy: 'մասնակցել էին', correct: false },
        ],
        correctAnswer: 'había participado',
        explanationEs: 'Es una acción previa a la victoria final del programa 126: «había participado».',
        explanationHy: '126-րդ հաղորդման հաղթանակից առաջ տեղի ունեցած գործողություն է՝ «había participado»։',
      },
    ],
  },
  {
    id: 'g-futuro',
    title: 'Futuro Simple',
    hyTitle: 'Պարզ ապառնի ժամանակ',
    level: 'B1',
    formulaEs: 'Infinitivo completo + -é, -ás, -á, -emos, -éis, -án',
    summaryEs: 'Sirve para predicciones, promesas, planes futuros y suposiciones en el presente.',
    summaryHy: 'Ծառայում է կանխատեսումների, խոստումների, ապագա պլանների և ենթադրությունների համար։',
    examples: [
      { es: 'El año que viene viajaremos a España.', hy: 'Հաջորդ տարի կճամփորդենք Իսպանիա։' },
      { es: 'Mañana hará sol en toda la costa.', hy: 'Վաղը ամբողջ ափին արևոտ կլինի։' },
    ],
    exercises: [
      {
        id: 'fu-1', promptEs: 'Te prometo que mañana te ______ (llamar) en cuanto aterrice el avión.',
        promptHy: 'Խոստանում եմ, որ վաղը քեզ կզանգեմ, հենց ինքնաթիռը վայրէջք կատարի։',
        options: [
          { es: 'llamaré', hy: 'կզանգեմ', correct: true },
          { es: 'llamé', hy: 'զանգեցի', correct: false },
          { es: 'llamaba', hy: 'զանգում էի', correct: false },
          { es: 'llamarás', hy: 'կզանգես', correct: false },
        ],
        correctAnswer: 'llamaré',
        explanationEs: 'En Futuro Simple añadimos «-é» al infinitivo completo para «yo»: llamar + é = llamaré.',
        explanationHy: 'Ապառնիում «yo» դեմքի համար անորոշ բային ավելացվում է «-é»՝ llamar + é = llamaré։',
      },
      {
        id: 'fu-2', promptEs: 'No te preocupes, pronto ______ (tener, nosotros) noticias del hotel.',
        promptHy: 'Մի անհանգստացիր, շուտով հյուրանոցից լուր կունենանք։',
        options: [
          { es: 'tendremos', hy: 'կունենանք', correct: true },
          { es: 'teneremos', hy: '(սխալ ձև)', correct: false },
          { es: 'tuvimos', hy: 'ունեցանք', correct: false },
          { es: 'tenemos', hy: 'ունենք', correct: false },
        ],
        correctAnswer: 'tendremos',
        explanationEs: '«Tener» tiene raíz irregular en futuro («tendr-»): tendré, tendrás, tendremos.',
        explanationHy: '«Tener» բայը ապառնիում անկանոն «tendr-» արմատ ունի՝ tendremos։',
      },
    ],
  },
  {
    id: 'g-ser-estar',
    title: 'Ser y estar',
    hyTitle: 'Ser և estar բայերի տարբերությունը',
    level: 'A1',
    formulaEs: 'SER: identidad, origen, profesión, hora · ESTAR: ubicación, estado temporal, gerundio',
    summaryEs: '«Ser» define rasgos esenciales o permanentes; «estar» indica ubicación física y estados temporales.',
    summaryHy: '«Ser»-ը ցույց է տալիս էական/մշտական հատկանիշներ, իսկ «estar»-ը՝ գտնվելու վայր և ժամանակավոր վիճակ։',
    examples: [
      { es: 'Soy de Armenia y soy profesor de idiomas.', hy: 'Ես Հայաստանից եմ և լեզուների ուսուցիչ եմ։' },
      { es: 'El Museo del Prado está en Madrid y hoy está abierto.', hy: 'Պրադո թանգարանը Մադրիդում է և այսօր բաց է։' },
    ],
    exercises: [
      {
        id: 'se-1', promptEs: 'Perdone, ¿dónde ______ la parada de metro más cercana?',
        promptHy: 'Ներեցեք, որտե՞ղ է մետրոյի ամենամոտ կանգառը։',
        options: [
          { es: 'está', hy: 'գտնվում է (estar)', correct: true },
          { es: 'es', hy: 'է (ser)', correct: false },
          { es: 'son', hy: 'են (ser)', correct: false },
          { es: 'están', hy: 'գտնվում են', correct: false },
        ],
        correctAnswer: 'está',
        explanationEs: 'Para localizar cualquier lugar o persona en el espacio siempre usamos «estar».',
        explanationHy: 'Ցանկացած վայրի կամ մարդու գտնվելու տեղը նշելու համար միշտ օգտագործվում է «estar»։',
      },
      {
        id: 'se-2', promptEs: 'Esta sopa ______ muy caliente todavía, espera un minuto.',
        promptHy: 'Այս ապուրը դեռ շատ տաք է, մի րոպե սպասիր։',
        options: [
          { es: 'está', hy: 'է (ժամանակավոր վիճակ)', correct: true },
          { es: 'es', hy: 'է (մշտական)', correct: false },
          { es: 'eres', hy: 'ես', correct: false },
          { es: 'somos', hy: 'ենք', correct: false },
        ],
        correctAnswer: 'está',
        explanationEs: 'La temperatura temporal de un plato en este momento se expresa con «estar».',
        explanationHy: 'Տվյալ պահին ուտեստի ջերմաստիճանը ժամանակավոր վիճակ է՝ «está»։',
      },
      {
        id: 'se-3', promptEs: 'Mi amiga Marta ______ médica y ______ de Zaragoza.',
        promptHy: 'Իմ ընկերուհի Մարտան բժիշկ է և Սարագոսայից է։',
        options: [
          { es: 'es / es', hy: 'է / է (ser / ser)', correct: true },
          { es: 'está / está', hy: 'estar / estar', correct: false },
          { es: 'es / está', hy: 'ser / estar', correct: false },
          { es: 'está / es', hy: 'estar / ser', correct: false },
        ],
        correctAnswer: 'es / es',
        explanationEs: 'Tanto la profesión («médica») como el origen («de Zaragoza») siempre van con «ser».',
        explanationHy: 'Թե՛ մասնագիտությունը, թե՛ ծագումը միշտ օգտագործվում են «ser» բայով։',
      },
    ],
  },
  {
    id: 'g-por-para',
    title: 'Por y para',
    hyTitle: 'Por և para նախդիրները',
    level: 'B1',
    formulaEs: 'POR: causa, medio, precio, lugar de paso · PARA: finalidad, destinatario, plazo límite',
    summaryEs: '«Por» expresa el motivo, el canal o el intercambio; «para» señala el objetivo, el destino o la fecha límite.',
    summaryHy: '«Por»-ը ցույց է տալիս պատճառ, միջոց կամ գին, իսկ «para»-ն՝ նպատակ, հասցեատեր կամ վերջնաժամկետ։',
    examples: [
      { es: 'Estudio español para viajar y trabajar en Latinoamérica.', hy: 'Իսպաներեն եմ սովորում՝ Լատինական Ամերիկայում ճամփորդելու և աշխատելու համար։' },
      { es: 'Gracias por tu ayuda; pagué veinte euros por el libro.', hy: 'Շնորհակալություն օգնության համար. գրքի համար քսան եվրո վճարեցի։' },
    ],
    exercises: [
      {
        id: 'pp-1', promptEs: 'He comprado estas flores ______ mi madre porque es su cumpleaños.',
        promptHy: 'Այս ծաղիկները գնել եմ մայրիկիս համար, քանի որ նրա ծննդյան օրն է։',
        options: [
          { es: 'para', hy: 'համար (հասցեատեր)', correct: true },
          { es: 'por', hy: 'պատճառով / միջով', correct: false },
        ],
        correctAnswer: 'para',
        explanationEs: 'El destinatario de un regalo o acción siempre lleva «para».',
        explanationHy: 'Նվերի կամ գործողության հասցեատերը միշտ պահանջում է «para»։',
      },
      {
        id: 'pp-2', promptEs: 'El vuelo se retrasó dos horas ______ la tormenta.',
        promptHy: 'Թռիչքը երկու ժամով ուշացավ փոթորկի պատճառով։',
        options: [
          { es: 'por', hy: 'պատճառով', correct: true },
          { es: 'para', hy: 'նպատակով', correct: false },
        ],
        correctAnswer: 'por',
        explanationEs: 'La causa o motivo de un acontecimiento siempre se introduce con «por».',
        explanationHy: 'Իրադարձության պատճառը միշտ արտահայտվում է «por» նախդիրով։',
      },
      {
        id: 'pp-3', promptEs: 'Necesito entregar este proyecto ______ el viernes sin falta.',
        promptHy: 'Պետք է այս նախագիծը անպայման հանձնեմ մինչև ուրբաթ։',
        options: [
          { es: 'para', hy: 'մինչև (վերջնաժամկետ)', correct: true },
          { es: 'por', hy: 'ընթացքում', correct: false },
        ],
        correctAnswer: 'para',
        explanationEs: 'Las fechas límite (plazos) siempre usan «para».',
        explanationHy: 'Վերջնաժամկետների համար միշտ կիրառվում է «para»։',
      },
    ],
  },
  {
    id: 'g-gustar',
    title: 'Verbo Gustar (y similares)',
    hyTitle: 'Gustar և նմանատիպ բայեր',
    level: 'A1',
    formulaEs: '(A mí) me / te / le / nos / os / les + gusta (singular o infinitivo) / gustan (plural)',
    summaryEs: 'El verbo concuerda con lo que gusta, no con la persona que siente el gusto.',
    summaryHy: 'Բայը համաձայնեցվում է դուր եկող առարկայի հետ (եզակի՝ gusta, հոգնակի՝ gustan), ոչ թե մարդու։',
    examples: [
      { es: 'Me gusta mucho viajar en tren.', hy: 'Շատ եմ սիրում գնացքով ճամփորդել։' },
      { es: 'A mis amigos les gustan los juegos de palabras.', hy: 'Իմ ընկերներին դուր են գալիս բառախաղերը։' },
    ],
    exercises: [
      {
        id: 'gu-1', promptEs: 'A nosotros ______ ______ mucho las playas del Mediterráneo.',
        promptHy: 'Մեզ շատ են դուր գալիս Միջերկրական ծովի լողափերը։',
        options: [
          { es: 'nos gustan', hy: 'մեզ դուր են գալիս', correct: true },
          { es: 'nos gusta', hy: 'մեզ դուր է գալիս (եզակի)', correct: false },
          { es: 'me gustan', hy: 'ինձ դուր են գալիս', correct: false },
          { es: 'les gustan', hy: 'նրանց դուր են գալիս', correct: false },
        ],
        correctAnswer: 'nos gustan',
        explanationEs: '«Nosotros» requiere «nos», y «las playas» es plural, así que usamos «gustan».',
        explanationHy: '«Nosotros»-ի համար՝ «nos», իսկ «las playas»-ը հոգնակի է, ուստի՝ «gustan»։',
      },
      {
        id: 'gu-2', promptEs: '¿A ti te ______ cocinar recetas españolas en casa?',
        promptHy: 'Քեզ դո՞ւր է գալիս տանը իսպանական ուտեստներ պատրաստել։',
        options: [
          { es: 'gusta', hy: 'դուր է գալիս', correct: true },
          { es: 'gustan', hy: 'դուր են գալիս', correct: false },
          { es: 'gustas', hy: '(սխալ)', correct: false },
        ],
        correctAnswer: 'gusta',
        explanationEs: 'Cuando sigue un verbo en infinitivo («cocinar»), siempre se usa «gusta» en singular.',
        explanationHy: 'Երբ հաջորդում է անորոշ բայ («cocinar»), միշտ կիրառվում է եզակի «gusta»։',
      },
    ],
  },
  {
    id: 'g-imperativo',
    title: 'Imperativo',
    hyTitle: 'Հրամայական եղանակ',
    level: 'A2',
    formulaEs: 'Tú afirmativo = 3ª pers. presente (habla, come, gira) · Irregulares: ven, di, sal, haz, ten, ve, pon, sé',
    summaryEs: 'Se emplea para dar indicaciones en la calle, instrucciones en recetas, consejos y peticiones.',
    summaryHy: 'Օգտագործվում է փողոցում ուղղություն ցույց տալու, բաղադրատոմսերի քայլերի և խորհուրդների համար։',
    examples: [
      { es: 'Sigue todo recto y gira a la derecha en la farmacia.', hy: 'Գնա ուղիղ և դեղատան մոտ թեքվիր աջ։' },
      { es: 'Bate los huevos y añade una pizca de sal.', hy: 'Հարիր ձվերը և մի պտղունց աղ ավելացրու։' },
    ],
    exercises: [
      {
        id: 'imp-1', promptEs: 'Por favor, ______ (poner, tú) la maleta sobre la báscula.',
        promptHy: 'Խնդրում եմ, դիր ճամպրուկը կշեռքի վրա։',
        options: [
          { es: 'pon', hy: 'դիր', correct: true },
          { es: 'pone', hy: 'դնում է', correct: false },
          { es: 'pones', hy: 'դնում ես', correct: false },
          { es: 'ponga', hy: 'դրեք (usted)', correct: false },
        ],
        correctAnswer: 'pon',
        explanationEs: '«Poner» tiene imperativo irregular para «tú»: «pon».',
        explanationHy: '«Poner» բայի հրամայականը «tú» դեմքի համար անկանոն է՝ «pon»։',
      },
      {
        id: 'imp-2', promptEs: 'Señora, ______ (seguir, usted) todo recto hasta el semáforo.',
        promptHy: 'Տիկին, գնացեք ուղիղ մինչև լուսացույցը։',
        options: [
          { es: 'siga', hy: 'գնացեք (usted)', correct: true },
          { es: 'sigue', hy: 'գնա (tú)', correct: false },
          { es: 'sigues', hy: 'գնում ես', correct: false },
        ],
        correctAnswer: 'siga',
        explanationEs: 'Para el tratamiento formal «usted», el imperativo de «seguir» es «siga».',
        explanationHy: 'Քաղաքավարի «usted» դիմելաձևի համար «seguir» բայի հրամայականը «siga» է։',
      },
    ],
  },
  {
    id: 'g-pronombres',
    title: 'Pronombres (OD, OI y reflexivos)',
    hyTitle: 'Դերանուններ (ուղիղ, անուղղակի և անդրադարձ)',
    level: 'B1',
    formulaEs: 'OD: lo, la, los, las · OI: me, te, le (se), nos, os, les (se) · Orden: OI + OD',
    summaryEs: 'Evitan repetir palabras ya mencionadas. Cuando «le/les» va delante de «lo/la/los/las», cambia a «se».',
    summaryHy: 'Խուսափում են արդեն նշված բառերի կրկնությունից. «le/les»-ը «lo/la»-ից առաջ դառնում է «se»։',
    examples: [
      { es: '¿Tienes el pasaporte? —Sí, lo llevo en la mochila.', hy: 'Անձնագիրդ մոտդ է՞։ —Այո, այն ուսապարկումս է։' },
      { es: '¿Le diste el regalo a Marta? —Sí, se lo di ayer.', hy: 'Մարտային նվերը տվեցի՞ր։ —Այո, երեկ տվեցի նրան։' },
    ],
    exercises: [
      {
        id: 'pro-1', promptEs: '¿Dónde compraste esta camisa? —______ compré ayer en las rebajas.',
        promptHy: 'Որտե՞ղ գնեցիր այս վերնաշապիկը։ —Երեկ զեղչերով գնեցի այն։',
        options: [
          { es: 'La', hy: 'այն (իգական)', correct: true },
          { es: 'Lo', hy: 'այն (արական)', correct: false },
          { es: 'Le', hy: 'նրան', correct: false },
          { es: 'Las', hy: 'դրանք (հոգնակի)', correct: false },
        ],
        correctAnswer: 'La',
        explanationEs: '«Esta camisa» es femenino singular y objeto directo → pronombre «la».',
        explanationHy: '«Esta camisa»-ն իգական եզակի ուղիղ խնդիր է, ուստի դերանունը «la» է։',
      },
      {
        id: 'pro-2', promptEs: '¿Entregaste las llaves al recepcionista? —Sí, ya ______ ______ entregué.',
        promptHy: 'Բանալիները հանձնեցի՞ր ընդունարանի աշխատակցին։ —Այո, արդեն հանձնեցի նրան։',
        options: [
          { es: 'se las', hy: 'նրան դրանք', correct: true },
          { es: 'le las', hy: '(սխալ համադրություն)', correct: false },
          { es: 'lo las', hy: '(սխալ)', correct: false },
          { es: 'se lo', hy: 'նրան այն (ար.)', correct: false },
        ],
        correctAnswer: 'se las',
        explanationEs: '«Le» cambia a «se» delante de «las» (las llaves): «se las entregué».',
        explanationHy: '«Las»-ից առաջ «le»-ն պարտադիր դառնում է «se»՝ «se las entregué»։',
      },
    ],
  },
];

// Entrenador interactivo de conjugación de verbos (módulo 12)
export const CONJUGATION_VERBS: ConjugationVerb[] = [
  {
    infinitive: 'Hablar', hyInfinitive: 'Խոսել', tense: 'Presente', hyTense: 'Ներկա',
    forms: [
      { pronoun: 'yo', answer: 'hablo' }, { pronoun: 'tú', answer: 'hablas' },
      { pronoun: 'él / ella', answer: 'habla' }, { pronoun: 'nosotros', answer: 'hablamos' },
      { pronoun: 'vosotros', answer: 'habláis' }, { pronoun: 'ellos / ellas', answer: 'hablan' },
    ],
  },
  {
    infinitive: 'Tener', hyInfinitive: 'Ունենալ', tense: 'Presente', hyTense: 'Ներկա',
    forms: [
      { pronoun: 'yo', answer: 'tengo' }, { pronoun: 'tú', answer: 'tienes' },
      { pronoun: 'él / ella', answer: 'tiene' }, { pronoun: 'nosotros', answer: 'tenemos' },
      { pronoun: 'vosotros', answer: 'tenéis' }, { pronoun: 'ellos / ellas', answer: 'tienen' },
    ],
  },
  {
    infinitive: 'Ir', hyInfinitive: 'Գնալ', tense: 'Pretérito Indefinido', hyTense: 'Անցյալ կատարյալ',
    forms: [
      { pronoun: 'yo', answer: 'fui' }, { pronoun: 'tú', answer: 'fuiste' },
      { pronoun: 'él / ella', answer: 'fue' }, { pronoun: 'nosotros', answer: 'fuimos' },
      { pronoun: 'vosotros', answer: 'fuisteis' }, { pronoun: 'ellos / ellas', answer: 'fueron' },
    ],
  },
  {
    infinitive: 'Comer', hyInfinitive: 'Ուտել', tense: 'Pretérito Imperfecto', hyTense: 'Անցյալ անկատար',
    forms: [
      { pronoun: 'yo', answer: 'comía' }, { pronoun: 'tú', answer: 'comías' },
      { pronoun: 'él / ella', answer: 'comía' }, { pronoun: 'nosotros', answer: 'comíamos' },
      { pronoun: 'vosotros', answer: 'comíais' }, { pronoun: 'ellos / ellas', answer: 'comían' },
    ],
  },
  {
    infinitive: 'Viajar', hyInfinitive: 'Ճամփորդել', tense: 'Futuro Simple', hyTense: 'Պարզ ապառնի',
    forms: [
      { pronoun: 'yo', answer: 'viajaré' }, { pronoun: 'tú', answer: 'viajarás' },
      { pronoun: 'él / ella', answer: 'viajará' }, { pronoun: 'nosotros', answer: 'viajaremos' },
      { pronoun: 'vosotros', answer: 'viajaréis' }, { pronoun: 'ellos / ellas', answer: 'viajarán' },
    ],
  },
  {
    infinitive: 'Hacer', hyInfinitive: 'Անել', tense: 'Futuro Simple', hyTense: 'Պարզ ապառնի',
    forms: [
      { pronoun: 'yo', answer: 'haré' }, { pronoun: 'tú', answer: 'harás' },
      { pronoun: 'él / ella', answer: 'hará' }, { pronoun: 'nosotros', answer: 'haremos' },
      { pronoun: 'vosotros', answer: 'haréis' }, { pronoun: 'ellos / ellas', answer: 'harán' },
    ],
  },
];
