export interface KitchenItem {
  id: string;
  symbol: string;
  es: string;
  hy: string;
  type: 'ingrediente' | 'utensilio';
  noteEs: string;
  noteHy: string;
}

export interface RecipeStep {
  id: string;
  actionVerb: string;
  hyVerb: string;
  instructionEs: string;
  instructionHy: string;
  commentaryEs: string;
  commentaryHy: string;
  utensil: string;
  requiredIngredientIds: string[];
}

export interface RecipeQuiz {
  promptEs: string;
  promptHy: string;
  options: { es: string; hy: string; correct: boolean }[];
  explanationEs: string;
  explanationHy: string;
}

export interface RecipeData {
  id: string;
  title: string;
  hyTitle: string;
  symbol: string;
  level: 'A1' | 'A2' | 'B1';
  timeLabel: string;
  summaryEs: string;
  summaryHy: string;
  ingredients: { id: string; symbol: string; es: string; hy: string; qty: string }[];
  utensils: { id: string; symbol: string; es: string; hy: string }[];
  steps: RecipeStep[];
  quiz: RecipeQuiz[];
}

export const KITCHEN_GLOSSARY: KitchenItem[] = [
  { id: 'u1', symbol: '🍳', es: 'La sartén', hy: 'Թավան', type: 'utensilio', noteEs: 'Para freír, pochar y cuajar tortillas.', noteHy: 'Տապակելու և տորտիլյա պատրաստելու համար։' },
  { id: 'u2', symbol: '🍲', es: 'La olla', hy: 'Կաթսան', type: 'utensilio', noteEs: 'Para hervir pasta, sopas y guisos.', noteHy: 'Մակարոն, ապուր և շոգեխաշած ուտեստներ եփելու համար։' },
  { id: 'u3', symbol: '🔪', es: 'El cuchillo', hy: 'Դանակը', type: 'utensilio', noteEs: 'Para cortar y picar verduras o pan.', noteHy: 'Բանջարեղեն կամ հաց կտրատելու համար։' },
  { id: 'u4', symbol: '🪵', es: 'La tabla de cortar', hy: 'Կտրատելու տախտակը', type: 'utensilio', noteEs: 'Superficie segura para picar alimentos.', noteHy: 'Անվտանգ մակերես՝ սնունդը կտրատելու համար։' },
  { id: 'u5', symbol: '🥣', es: 'El bol', hy: 'Խորը ամանը (թաս)', type: 'utensilio', noteEs: 'Ideal para batir huevos o mezclar ensaladas.', noteHy: 'Հարմար է ձու հարելու կամ աղցան խառնելու համար։' },
  { id: 'u6', symbol: '🥄', es: 'La cuchara de madera', hy: 'Փայտե գդալը', type: 'utensilio', noteEs: 'Para remover salsas sin rayar la sartén.', noteHy: 'Սոուսները խառնելու համար՝ առանց թավան քերծելու։' },
  { id: 'u7', symbol: '🧇', es: 'La tostadora', hy: 'Տոստերը', type: 'utensilio', noteEs: 'Tuesta el pan en pocos minutos para el desayuno.', noteHy: 'Մի քանի րոպեում բովում է նախաճաշի հացը։' },
  { id: 'u8', symbol: '🔥', es: 'El horno', hy: 'Ջեռոցը', type: 'utensilio', noteEs: 'Hornea pizzas, bizcochos y flanes al baño María.', noteHy: 'Թխում է պիցցա, խմորեղեն և ֆլան։' },
  { id: 'u9', symbol: '🫗', es: 'El colador', hy: 'Քամիչը', type: 'utensilio', noteEs: 'Escurre el agua de la pasta cocida.', noteHy: 'Քամում է եփված մակարոնի ջուրը։' },
  { id: 'u10', symbol: '🧁', es: 'El molde', hy: 'Կաղապարը', type: 'utensilio', noteEs: 'Da forma a postres como el flan o el bizcocho.', noteHy: 'Ձև է տալիս աղանդերներին՝ ֆլանին կամ տորթին։' },
  { id: 'i1', symbol: '🫒', es: 'Aceite de oliva', hy: 'Ձիթայուղ', type: 'ingrediente', noteEs: 'Base imprescindible de la cocina mediterránea.', noteHy: 'Միջերկրածովյան խոհանոցի անփոխարինելի հիմքը։' },
  { id: 'i2', symbol: '🥚', es: 'Huevos', hy: 'Ձու', type: 'ingrediente', noteEs: 'Esenciales para tortilla y postres caseros.', noteHy: 'Անհրաժեշտ է տորտիլյայի և տնական աղանդերների համար։' },
  { id: 'i3', symbol: '🥔', es: 'Patatas', hy: 'Կարտոֆիլ', type: 'ingrediente', noteEs: 'Se pelan y se cortan en láminas finas.', noteHy: 'Կլպվում և բարակ շերտերով կտրատվում է։' },
  { id: 'i4', symbol: '🍅', es: 'Tomate maduro', hy: 'Հասած լոլիկ', type: 'ingrediente', noteEs: 'Perfecto rallado en tostadas o en salsa.', noteHy: 'Հրաշալի է քերած՝ տոստի վրա կամ սոուսի մեջ։' },
  { id: 'i5', symbol: '🧀', es: 'Queso mozzarella', hy: 'Մոցարելա պանիր', type: 'ingrediente', noteEs: 'Se funde deliciosamente sobre la pizza caliente.', noteHy: 'Հիանալի հալվում է տաք պիցցայի վրա։' },
  { id: 'i6', symbol: '🧅', es: 'Cebolla', hy: 'Սոխ', type: 'ingrediente', noteEs: 'Aporta dulzor al pocharla despacio.', noteHy: 'Դանդաղ տապակելիս քաղցր համ է տալիս։' },
  { id: 'i7', symbol: '🧄', es: 'Ajo', hy: 'Սխտոր', type: 'ingrediente', noteEs: 'Da un aroma irresistible a sofritos y salsas.', noteHy: 'Անուշաբույր հոտ է տալիս սոուսներին։' },
  { id: 'i8', symbol: '🧂', es: 'Sal y pimienta', hy: 'Աղ և պղպեղ', type: 'ingrediente', noteEs: 'Condimentos básicos para ajustar el sabor.', noteHy: 'Հիմնական համեմունքներ՝ համը կարգավորելու համար։' },
];

export const RECIPES: RecipeData[] = [
  {
    id: 'rec-desayuno',
    title: 'Desayuno español (Tostadas con tomate y café)',
    hyTitle: 'Իսպանական նախաճաշ (Տոստ լոլիկով և սուրճ)',
    symbol: '☕',
    level: 'A1',
    timeLabel: '10 min',
    summaryEs: 'El desayuno clásico de las cafeterías de España: pan crujiente con tomate rallado, aceite de oliva y café con leche.',
    summaryHy: 'Իսպանիայի սրճարանների դասական նախաճաշը՝ խրթխրթան հաց քերած լոլիկով, ձիթայուղով և կաթով սուրճով։',
    ingredients: [
      { id: 'pan', symbol: '🥖', es: 'Pan rústico', hy: 'Գյուղական հաց', qty: '2 rebanadas' },
      { id: 'tomate', symbol: '🍅', es: 'Tomate maduro', hy: 'Հասած լոլիկ', qty: '1 unidad' },
      { id: 'aceite', symbol: '🫒', es: 'Aceite de oliva virgen', hy: 'Ձիթայուղ', qty: '1 chorrito' },
      { id: 'cafe', symbol: '☕', es: 'Café y leche', hy: 'Սուրճ և կաթ', qty: '1 taza' },
    ],
    utensils: [
      { id: 'tostadora', symbol: '🧇', es: 'Tostadora', hy: 'Տոստեր' },
      { id: 'rallador', symbol: '🧀', es: 'Rallador', hy: 'Քերիչ' },
      { id: 'cafetera', symbol: '☕', es: 'Cafetera', hy: 'Սրճեփ' },
    ],
    steps: [
      {
        id: 'd1', actionVerb: 'Tostar', hyVerb: 'Բովել',
        instructionEs: 'Corta dos rebanadas de pan rústico y tuéstalas hasta que queden doradas y crujientes.',
        instructionHy: 'Կտրիր երկու շերտ հաց և բովիր, մինչև դառնան ոսկեգույն ու խրթխրթան։',
        commentaryEs: '«Primero corto el pan y lo pongo en la tostadora para que quede bien crujiente.»',
        commentaryHy: '«Նախ կտրում եմ հացը և դնում տոստերի մեջ, որ լավ խրթխրթան դառնա։»',
        utensil: 'Tostadora', requiredIngredientIds: ['pan'],
      },
      {
        id: 'd2', actionVerb: 'Rallar', hyVerb: 'Քերել',
        instructionEs: 'Lava el tomate maduro, pártelo por la mitad y rállalo en un bol pequeño.',
        instructionHy: 'Լվա հասած լոլիկը, կիսիր և քերիր փոքր ամանի մեջ։',
        commentaryEs: '«Ahora estoy rallando un tomate fresco y maduro en el bol.»',
        commentaryHy: '«Հիմա ամանի մեջ քերում եմ թարմ ու հասած լոլիկը։»',
        utensil: 'Rallador', requiredIngredientIds: ['tomate'],
      },
      {
        id: 'd3', actionVerb: 'Aliñar', hyVerb: 'Համեմել',
        instructionEs: 'Unta el tomate sobre la tostada caliente, añade aceite de oliva virgen y una pizca de sal.',
        instructionHy: 'Քսիր լոլիկը տաք տոստի վրա, ավելացրու ձիթայուղ և մի պտղունց աղ։',
        commentaryEs: '«Añado un buen chorrito de aceite de oliva y un poquito de sal.»',
        commentaryHy: '«Ավելացնում եմ լավ չափաբաժնով ձիթայուղ և մի փոքր աղ։»',
        utensil: 'Cuchillo', requiredIngredientIds: ['aceite'],
      },
      {
        id: 'd4', actionVerb: 'Servir', hyVerb: 'Մատուցել',
        instructionEs: 'Prepara un café con leche caliente y sirve todo junto recién hecho.',
        instructionHy: 'Պատրաստիր տաք կաթով սուրճ և ամեն ինչ թարմ մատուցիր միասին։',
        commentaryEs: '«¡Listo! Ya tengo mi desayuno español preparado. ¡Qué aproveche!»',
        commentaryHy: '«Պատրա՛ստ է։ Իմ իսպանական նախաճաշն արդեն պատրաստ է։ Բարի ախորժակ։»',
        utensil: 'Cafetera', requiredIngredientIds: ['cafe'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Qué verbo describe calentar el pan hasta que quede crujiente?',
        promptHy: 'Ո՞ր բայն է նկարագրում հացը տաքացնելը՝ մինչև խրթխրթան դառնալը։',
        options: [
          { es: 'Tostar', hy: 'Բովել (tostar)', correct: true },
          { es: 'Hervir', hy: 'Եռացնել', correct: false },
          { es: 'Congelar', hy: 'Սառեցնել', correct: false },
        ],
        explanationEs: '«Tostar» da nombre también a «tostada» y «tostadora».',
        explanationHy: '«Tostar» բայից են ծագում նաև «tostada» և «tostadora» բառերը։',
      },
    ],
  },
  {
    id: 'rec-pizza',
    title: 'Pizza artesanal casera',
    hyTitle: 'Տնական պիցցա',
    symbol: '🍕',
    level: 'A2',
    timeLabel: '35 min',
    summaryEs: 'Amasa la base, extiende la salsa de tomate, añade mozzarella y hornea una pizza crujiente.',
    summaryHy: 'Հունցիր խմորը, քսիր լոլիկի սոուսը, ավելացրու մոցարելա և թխիր խրթխրթան պիցցա։',
    ingredients: [
      { id: 'harina', symbol: '🌾', es: 'Harina, agua y levadura', hy: 'Ալյուր, ջուր և խմորիչ', qty: '300 g' },
      { id: 'salsa', symbol: '🍅', es: 'Salsa de tomate y orégano', hy: 'Լոլիկի սոուս և օրեգանո', qty: '4 cucharadas' },
      { id: 'queso', symbol: '🧀', es: 'Queso mozzarella', hy: 'Մոցարելա պանիր', qty: '150 g' },
      { id: 'albahaca', symbol: '🌿', es: 'Hojas de albahaca fresca', hy: 'Թարմ ռեհանի տերևներ', qty: 'Al gusto' },
    ],
    utensils: [
      { id: 'bol', symbol: '🥣', es: 'Bol grande', hy: 'Մեծ աման' },
      { id: 'rodillo', symbol: '🥖', es: 'Rodillo', hy: 'Գրտնակ' },
      { id: 'horno', symbol: '🔥', es: 'Horno', hy: 'Ջեռոց' },
    ],
    steps: [
      {
        id: 'p1', actionVerb: 'Amasar', hyVerb: 'Հունցել',
        instructionEs: 'Mezcla la harina con agua templada, sal y levadura, y amasa durante 10 minutos.',
        instructionHy: 'Խառնիր ալյուրը գոլ ջրի, աղի և խմորիչի հետ, և հունցիր 10 րոպե։',
        commentaryEs: '«Estoy amasando la harina con las manos hasta conseguir una masa suave.»',
        commentaryHy: '«Ձեռքերով հունցում եմ ալյուրը՝ մինչև փափուկ խմոր ստանալը։»',
        utensil: 'Bol grande', requiredIngredientIds: ['harina'],
      },
      {
        id: 'p2', actionVerb: 'Extender', hyVerb: 'Բացել (խմորը)',
        instructionEs: 'Estira la masa en forma circular y extiende la salsa de tomate con orégano.',
        instructionHy: 'Գրտնակիր խմորը կլոր ձևով և քսիր օրեգանոյով լոլիկի սոուսը։',
        commentaryEs: '«Extiendo la salsa de tomate desde el centro hacia los bordes.»',
        commentaryHy: '«Լոլիկի սոուսը տարածում եմ կենտրոնից դեպի եզրերը։»',
        utensil: 'Rodillo', requiredIngredientIds: ['salsa'],
      },
      {
        id: 'p3', actionVerb: 'Cubrir', hyVerb: 'Ծածկել',
        instructionEs: 'Reparte el queso mozzarella por toda la superficie de la pizza.',
        instructionHy: 'Հավասարապես բաշխիր մոցարելա պանիրը պիցցայի ամբողջ մակերեսով։',
        commentaryEs: '«Ahora añado bastante queso mozzarella para que se funda bien.»',
        commentaryHy: '«Հիմա առատ մոցարելա եմ ավելացնում, որ լավ հալվի։»',
        utensil: 'Tabla', requiredIngredientIds: ['queso'],
      },
      {
        id: 'p4', actionVerb: 'Hornear', hyVerb: 'Թխել',
        instructionEs: 'Hornea a 220 grados durante 12 minutos y decora con albahaca fresca al sacarla.',
        instructionHy: 'Թխիր 220 աստիճանում 12 րոպե և հանելուց հետո զարդարիր թարմ ռեհանով։',
        commentaryEs: '«Meto la pizza en el horno caliente y al final pongo hojas de albahaca.»',
        commentaryHy: '«Պիցցան դնում եմ տաք ջեռոցը, իսկ վերջում ավելացնում ռեհանի տերևներ։»',
        utensil: 'Horno', requiredIngredientIds: ['albahaca'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Qué verbo usamos para trabajar la harina y el agua con las manos?',
        promptHy: 'Ո՞ր բայն ենք օգտագործում ալյուրն ու ջուրը ձեռքերով հունցելու համար։',
        options: [
          { es: 'Amasar', hy: 'Հունցել (amasar)', correct: true },
          { es: 'Pelar', hy: 'Կլպել', correct: false },
          { es: 'Escurrir', hy: 'Քամել', correct: false },
        ],
        explanationEs: '«Amasar» viene de «masa» (խմոր).',
        explanationHy: '«Amasar» բայը ծագում է «masa» (խմոր) բառից։',
      },
    ],
  },
  {
    id: 'rec-tortilla',
    title: 'Tortilla española de patatas',
    hyTitle: 'Իսպանական կարտոֆիլով տորտիլյա',
    symbol: '🍳',
    level: 'A2',
    timeLabel: '30 min',
    summaryEs: 'El plato estrella de España: aprende a pochar las patatas, batir los huevos y dar la vuelta a la tortilla.',
    summaryHy: 'Իսպանիայի ամենահայտնի ուտեստը՝ սովորիր տապակել կարտոֆիլը, հարել ձուն և շրջել տորտիլյան։',
    ingredients: [
      { id: 'patatas', symbol: '🥔', es: 'Patatas', hy: 'Կարտոֆիլ', qty: '4 medianas' },
      { id: 'cebolla', symbol: '🧅', es: 'Cebolla (opcional)', hy: 'Սոխ (ըստ ցանկության)', qty: '1 unidad' },
      { id: 'huevos', symbol: '🥚', es: 'Huevos frescos', hy: 'Թարմ ձու', qty: '5 unidades' },
      { id: 'aceite', symbol: '🫒', es: 'Aceite de oliva y sal', hy: 'Ձիթայուղ և աղ', qty: 'Abundante' },
    ],
    utensils: [
      { id: 'cuchillo', symbol: '🔪', es: 'Cuchillo y tabla', hy: 'Դանակ և տախտակ' },
      { id: 'sarten', symbol: '🍳', es: 'Sartén antiadherente', hy: 'Թավա' },
      { id: 'plato', symbol: '🍽️', es: 'Plato grande', hy: 'Մեծ ափսե' },
    ],
    steps: [
      {
        id: 't1', actionVerb: 'Pelar y cortar', hyVerb: 'Կլպել և կտրատել',
        instructionEs: 'Pela las patatas y córtalas en láminas finas; pica también la cebolla si te gusta con cebolla.',
        instructionHy: 'Կլպիր կարտոֆիլը և բարակ շերտերով կտրատիր. կտրատիր նաև սոխը, եթե սիրում ես սոխով։',
        commentaryEs: '«Primero pelo las patatas y las corto en láminas finas sobre la tabla.»',
        commentaryHy: '«Նախ կլպում եմ կարտոֆիլը և բարակ շերտերով կտրատում տախտակի վրա։»',
        utensil: 'Cuchillo y tabla', requiredIngredientIds: ['patatas', 'cebolla'],
      },
      {
        id: 't2', actionVerb: 'Pochar', hyVerb: 'Մարմանդ տապակել',
        instructionEs: 'Pocha las patatas y la cebolla en abundante aceite de oliva a fuego medio hasta que estén tiernas.',
        instructionHy: 'Միջին կրակի վրա առատ ձիթայուղով տապակիր կարտոֆիլն ու սոխը՝ մինչև փափկեն։',
        commentaryEs: '«Estoy pochando las patatas despacio para que queden muy tiernas por dentro.»',
        commentaryHy: '«Կարտոֆիլը դանդաղ տապակում եմ, որ ներսից շատ փափուկ լինի։»',
        utensil: 'Sartén antiadherente', requiredIngredientIds: ['aceite'],
      },
      {
        id: 't3', actionVerb: 'Batir y mezclar', hyVerb: 'Հարել և խառնել',
        instructionEs: 'Bate los huevos en un bol con sal y mezcla las patatas escurridas durante cinco minutos.',
        instructionHy: 'Ամանի մեջ աղով հարիր ձվերը և 5 րոպե խառնիր քամված կարտոֆիլի հետ։',
        commentaryEs: '«Bato cinco huevos en el bol y los mezclo bien con las patatas calientes.»',
        commentaryHy: '«Հարում եմ հինգ ձու և լավ խառնում տաք կարտոֆիլի հետ։»',
        utensil: 'Bol', requiredIngredientIds: ['huevos'],
      },
      {
        id: 't4', actionVerb: 'Cuajar y girar', hyVerb: 'Եփել և շրջել',
        instructionEs: 'Cuaja la tortilla tres minutos por un lado, dale la vuelta con un plato grande y cocina el otro lado.',
        instructionHy: 'Եփիր 3 րոպե մի կողմից, մեծ ափսեի օգնությամբ շրջիր և եփիր մյուս կողմը։',
        commentaryEs: '«¡Momento clave! Coloco el plato encima de la sartén y le doy la vuelta con seguridad.»',
        commentaryHy: '«Կարևոր պահն է։ Ափսեն դնում եմ թավայի վրա և վստահ շրջում եմ։»',
        utensil: 'Plato grande', requiredIngredientIds: ['huevos'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Para qué se usa un plato grande al cocinar la tortilla española?',
        promptHy: 'Ինչի՞ համար է օգտագործվում մեծ ափսեն իսպանական տորտիլյա պատրաստելիս։',
        options: [
          { es: 'Para darle la vuelta a la tortilla en la sartén', hy: 'Թավայի մեջ տորտիլյան շրջելու համար', correct: true },
          { es: 'Para rallar el queso', hy: 'Պանիրը քերելու համար', correct: false },
          { es: 'Para hervir el agua', hy: 'Ջուրը եռացնելու համար', correct: false },
        ],
        explanationEs: '«Dar la vuelta con un plato» es el truco tradicional español.',
        explanationHy: 'Ափսեով շրջելը իսպանական ավանդական հնարքն է։',
      },
    ],
  },
  {
    id: 'rec-ensalada',
    title: 'Ensalada mediterránea fresca',
    hyTitle: 'Թարմ միջերկրածովյան աղցան',
    symbol: '🥗',
    level: 'A1',
    timeLabel: '12 min',
    summaryEs: 'Una ensalada colorida y saludable con lechuga, tomate, pepino, aceitunas y queso fresco.',
    summaryHy: 'Գունեղ և առողջարար աղցան՝ հազարով, լոլիկով, վարունգով, ձիթապտղով և թարմ պանրով։',
    ingredients: [
      { id: 'lechuga', symbol: '🥬', es: 'Lechuga fresca', hy: 'Թարմ հազար', qty: '1 pieza' },
      { id: 'tomates', symbol: '🍅', es: 'Tomates y pepino', hy: 'Լոլիկ և վարունգ', qty: '2 unidades' },
      { id: 'olivas', symbol: '🫒', es: 'Aceitunas y queso fresco', hy: 'Ձիթապտուղ և թարմ պանիր', qty: '100 g' },
      { id: 'alino', symbol: '🫗', es: 'Aceite, vinagre y sal', hy: 'Ձեթ, քացախ և աղ', qty: 'Al gusto' },
    ],
    utensils: [
      { id: 'colador', symbol: '🫗', es: 'Colador', hy: 'Քամիչ' },
      { id: 'cuchillo', symbol: '🔪', es: 'Cuchillo', hy: 'Դանակ' },
      { id: 'ensaladera', symbol: '🥗', es: 'Ensaladera', hy: 'Աղցանաման' },
    ],
    steps: [
      {
        id: 'e1', actionVerb: 'Lavar y escurrir', hyVerb: 'Լվանալ և քամել',
        instructionEs: 'Lava muy bien las hojas de lechuga con agua fría y escúrrelas en el colador.',
        instructionHy: 'Սառը ջրով լավ լվա հազարի տերևները և քամիր քամիչի մեջ։',
        commentaryEs: '«Lavo y seco muy bien la lechuga para que la ensalada quede fresca.»',
        commentaryHy: '«Լավ լվանում և չորացնում եմ հազարը, որ աղցանը թարմ լինի։»',
        utensil: 'Colador', requiredIngredientIds: ['lechuga'],
      },
      {
        id: 'e2', actionVerb: 'Trocear', hyVerb: 'Կտրատել կտորների',
        instructionEs: 'Corta los tomates en gajos y el pepino en rodajas finas.',
        instructionHy: 'Կտրատիր լոլիկը կտորների, իսկ վարունգը՝ բարակ օղակների։',
        commentaryEs: '«Corto el tomate y el pepino en trozos iguales sobre la tabla.»',
        commentaryHy: '«Տախտակի վրա հավասար կտորներով կտրատում եմ լոլիկն ու վարունգը։»',
        utensil: 'Cuchillo', requiredIngredientIds: ['tomates'],
      },
      {
        id: 'e3', actionVerb: 'Añadir', hyVerb: 'Ավելացնել',
        instructionEs: 'Coloca todo en la ensaladera y añade las aceitunas y los dados de queso fresco.',
        instructionHy: 'Ամեն ինչ լցրու աղցանամանի մեջ և ավելացրու ձիթապտուղն ու թարմ պանրի կտորները։',
        commentaryEs: '«Añado aceitunas mediterráneas y queso fresco cortado en dados.»',
        commentaryHy: '«Ավելացնում եմ միջերկրածովյան ձիթապտուղ և խորանարդիկներով թարմ պանիր։»',
        utensil: 'Ensaladera', requiredIngredientIds: ['olivas'],
      },
      {
        id: 'e4', actionVerb: 'Aliñar y remover', hyVerb: 'Համեմել և խառնել',
        instructionEs: 'Aliña justo antes de servir con aceite de oliva, unas gotas de vinagre y sal.',
        instructionHy: 'Մատուցելուց անմիջապես առաջ համեմիր ձիթայուղով, մի քանի կաթիլ քացախով և աղով։',
        commentaryEs: '«Remuevo suavemente la ensalada justo antes de llevarla a la mesa.»',
        commentaryHy: '«Սեղանին մատուցելուց անմիջապես առաջ նրբորեն խառնում եմ աղցանը։»',
        utensil: 'Ensaladera', requiredIngredientIds: ['alino'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Qué significa «aliñar una ensalada»?',
        promptHy: 'Ի՞նչ է նշանակում «aliñar una ensalada»։',
        options: [
          { es: 'Condimentarla con aceite, vinagre y sal', hy: 'Համեմել այն ձեթով, քացախով և աղով', correct: true },
          { es: 'Meterla en el horno una hora', hy: 'Մեկ ժամով դնել ջեռոցը', correct: false },
          { es: 'Ponerla en la tostadora', hy: 'Դնել տոստերի մեջ', correct: false },
        ],
        explanationEs: '«Aliñar» es el verbo esencial para preparar cualquier ensalada en español.',
        explanationHy: '«Aliñar» բայը հիմնական բայն է իսպաներենում աղցան համեմելու համար։',
      },
    ],
  },
  {
    id: 'rec-pasta',
    title: 'Pasta casera con salsa de tomate y albahaca',
    hyTitle: 'Տնական մակարոն՝ լոլիկի և ռեհանի սոուսով',
    symbol: '🍝',
    level: 'A2',
    timeLabel: '25 min',
    summaryEs: 'Cuece la pasta al dente, sofríe ajo y tomate natural y termina con queso rallado.',
    summaryHy: 'Եփիր մակարոնը ալ դենտե, պատրաստիր սխտորով ու լոլիկով սոուսը և ավելացրու քերած պանիր։',
    ingredients: [
      { id: 'pasta', symbol: '🍝', es: 'Espaguetis o macarrones', hy: 'Սպագետի կամ մակարոն', qty: '250 g' },
      { id: 'sofrito', symbol: '🧄', es: 'Ajo, cebolla y tomate triturado', hy: 'Սխտոր, սոխ և մանրացված լոլիկ', qty: '400 g' },
      { id: 'sal', symbol: '🧂', es: 'Agua con sal', hy: 'Աղով ջուր', qty: '2 litros' },
      { id: 'parmesano', symbol: '🧀', es: 'Queso rallado y albahaca', hy: 'Քերած պանիր և ռեհան', qty: 'Al gusto' },
    ],
    utensils: [
      { id: 'olla', symbol: '🍲', es: 'Olla grande', hy: 'Մեծ կաթսա' },
      { id: 'sarten', symbol: '🍳', es: 'Sartén honda', hy: 'Խորը թավա' },
      { id: 'colador', symbol: '🫗', es: 'Colador', hy: 'Քամիչ' },
    ],
    steps: [
      {
        id: 'pa1', actionVerb: 'Hervir', hyVerb: 'Եռացնել',
        instructionEs: 'Pon a hervir abundante agua en una olla grande y añade una cucharada de sal.',
        instructionHy: 'Մեծ կաթսայում առատ ջուր դիր եռալու և ավելացրու մեկ գդալ աղ։',
        commentaryEs: '«Caliento el agua en la olla hasta que empiece a hervir con fuerza.»',
        commentaryHy: '«Կաթսայում ջուրը տաքացնում եմ, մինչև ուժեղ եռա։»',
        utensil: 'Olla grande', requiredIngredientIds: ['sal'],
      },
      {
        id: 'pa2', actionVerb: 'Sofreír', hyVerb: 'Սոխառած անել',
        instructionEs: 'Sofríe el ajo picado con cebolla en aceite de oliva y agrega el tomate triturado.',
        instructionHy: 'Ձիթայուղի մեջ տապակիր մանր կտրատած սխտորն ու սոխը և ավելացրու լոլիկը։',
        commentaryEs: '«Mientras tanto, preparo un sofrito aromático con ajo y tomate natural.»',
        commentaryHy: '«Մինչ այդ պատրաստում եմ բուրավետ սոուսը սխտորով և բնական լոլիկով։»',
        utensil: 'Sartén honda', requiredIngredientIds: ['sofrito'],
      },
      {
        id: 'pa3', actionVerb: 'Cocer y escurrir', hyVerb: 'Եփել և քամել',
        instructionEs: 'Cuece la pasta durante 9 minutos al dente y escúrrela con el colador.',
        instructionHy: 'Եփիր մակարոնը 9 րոպե և քամիր քամիչի օգնությամբ։',
        commentaryEs: '«Escurro la pasta con el colador justo cuando está al dente.»',
        commentaryHy: '«Քամիչով քամում եմ մակարոնը, երբ այն հենց ալ դենտե է։»',
        utensil: 'Colador', requiredIngredientIds: ['pasta'],
      },
      {
        id: 'pa4', actionVerb: 'Mezclar y rallar', hyVerb: 'Խառնել և քերել',
        instructionEs: 'Mezcla la pasta con la salsa caliente y espolvorea queso rallado y albahaca.',
        instructionHy: 'Խառնիր մակարոնը տաք սոուսի հետ և վրան ցանիր քերած պանիր ու ռեհան։',
        commentaryEs: '«Sirvo la pasta humeante con queso rallado por encima. ¡Deliciosa!»',
        commentaryHy: '«Մատուցում եմ տաք մակարոնը՝ վրան քերած պանրով։ Շատ համեղ է։»',
        utensil: 'Sartén honda', requiredIngredientIds: ['parmesano'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Qué utensilio sirve para quitar el agua de la pasta cocida?',
        promptHy: 'Ո՞ր պարագան է ծառայում եփված մակարոնի ջուրը քամելու համար։',
        options: [
          { es: 'El colador', hy: 'Քամիչը (el colador)', correct: true },
          { es: 'El rodillo', hy: 'Գրտնակը', correct: false },
          { es: 'La tostadora', hy: 'Տոստերը', correct: false },
        ],
        explanationEs: '«Colar» o «escurrir» se hace siempre con un colador.',
        explanationHy: 'Քամելը կատարվում է քամիչի (colador) միջոցով։',
      },
    ],
  },
  {
    id: 'rec-postre',
    title: 'Postre tradicional: Flan casero con caramelo',
    hyTitle: 'Ավանդական աղանդեր՝ տնական կարամելով ֆլան',
    symbol: '🍮',
    level: 'B1',
    timeLabel: '45 min',
    summaryEs: 'Uno de los postres favoritos de España: suave crema de huevo, leche y vainilla cubierta de caramelo dorado.',
    summaryHy: 'Իսպանիայի ամենասիրված աղանդերներից մեկը՝ ձվի, կաթի և վանիլի նուրբ կրեմ՝ ոսկեգույն կարամելով։',
    ingredients: [
      { id: 'azucar', symbol: '🍯', es: 'Azúcar para caramelo', hy: 'Շաքար՝ կարամելի համար', qty: '120 g' },
      { id: 'huevos', symbol: '🥚', es: 'Huevos grandes', hy: 'Մեծ ձու', qty: '4 unidades' },
      { id: 'leche', symbol: '🥛', es: 'Leche entera', hy: 'Կաթ', qty: '500 ml' },
      { id: 'vainilla', symbol: '🌼', es: 'Esencia de vainilla o canela', hy: 'Վանիլ կամ դարչին', qty: '1 cucharadita' },
    ],
    utensils: [
      { id: 'cazo', symbol: '🍲', es: 'Cazo', hy: 'Փոքր կաթսա' },
      { id: 'molde', symbol: '🧁', es: 'Molde de flan', hy: 'Ֆլանի կաղապար' },
      { id: 'horno', symbol: '🔥', es: 'Horno', hy: 'Ջեռոց' },
    ],
    steps: [
      {
        id: 'po1', actionVerb: 'Caramelizar', hyVerb: 'Կարամելացնել',
        instructionEs: 'Derrite el azúcar en un cazo hasta obtener caramelo dorado y cubre el fondo del molde.',
        instructionHy: 'Փոքր կաթսայում հալեցրու շաքարը մինչև ոսկեգույն կարամել և լցրու կաղապարի հատակին։',
        commentaryEs: '«Preparo el caramelo a fuego suave con cuidado de que no se queme.»',
        commentaryHy: '«Մարմանդ կրակով կարամել եմ պատրաստում՝ զգուշանալով, որ չայրվի։»',
        utensil: 'Cazo', requiredIngredientIds: ['azucar'],
      },
      {
        id: 'po2', actionVerb: 'Batir', hyVerb: 'Հարել',
        instructionEs: 'Bate los huevos con el resto del azúcar y la vainilla en un bol sin hacer demasiada espuma.',
        instructionHy: 'Ամանի մեջ հարիր ձվերը մնացած շաքարի և վանիլի հետ՝ առանց շատ փրփուր ստանալու։',
        commentaryEs: '«Bato suavemente los huevos con la vainilla para lograr una textura cremosa.»',
        commentaryHy: '«Նրբորեն հարում եմ ձուն վանիլի հետ՝ նուրբ կրեմային կառուցվածքի համար։»',
        utensil: 'Bol', requiredIngredientIds: ['huevos', 'vainilla'],
      },
      {
        id: 'po3', actionVerb: 'Verter', hyVerb: 'Լցնել',
        instructionEs: 'Incorpora la leche templada, mezcla bien y vierte la preparación sobre el molde caramelizado.',
        instructionHy: 'Ավելացրու գոլ կաթը, լավ խառնիր և լցրու կարամելով կաղապարի մեջ։',
        commentaryEs: '«Vierto la mezcla despacio dentro del molde sobre el caramelo.»',
        commentaryHy: '«Զանգվածը դանդաղ լցնում եմ կարամելի վրա կաղապարի մեջ։»',
        utensil: 'Molde de flan', requiredIngredientIds: ['leche'],
      },
      {
        id: 'po4', actionVerb: 'Hornear y enfriar', hyVerb: 'Թխել և սառեցնել',
        instructionEs: 'Hornea al baño María durante 40 minutos, deja enfriar en la nevera y desmolda.',
        instructionHy: 'Թխիր ջրային բաղնիքում 40 րոպե, սառեցրու սառնարանում և հանիր կաղապարից։',
        commentaryEs: '«Cuando está bien frío, le doy la vuelta en un plato y el caramelo cae por encima.»',
        commentaryHy: '«Երբ լավ սառչում է, շրջում եմ ափսեի վրա, և կարամելը գեղեցիկ հոսում է վրայով։»',
        utensil: 'Horno', requiredIngredientIds: ['azucar'],
      },
    ],
    quiz: [
      {
        promptEs: '¿Qué significa cocinar «al baño María»?',
        promptHy: 'Ի՞նչ է նշանակում եփել «ջրային բաղնիքում» (al baño María)։',
        options: [
          { es: 'Colocar el molde dentro de una bandeja con agua caliente en el horno', hy: 'Կաղապարը դնել տաք ջրով լի տապակի մեջ ջեռոցում', correct: true },
          { es: 'Freír el postre en aceite hirviendo', hy: 'Աղանդերը տապակել եռացող ձեթում', correct: false },
          { es: 'Servir el flan sin cocinar', hy: 'Մատուցել առանց եփելու', correct: false },
        ],
        explanationEs: 'El baño María asegura un calor suave y uniforme para que el flan quede sedoso.',
        explanationHy: 'Ջրային բաղնիքը ապահովում է մեղմ ու հավասարաչափ տաքություն՝ նուրբ ֆլանի համար։',
      },
    ],
  },
];
