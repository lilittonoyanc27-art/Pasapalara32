import type { RoscoItem, RoscoSet } from './types';

export type RawRoscoWord = [
  string, // letter A-Z including Ñ
  'Empieza por' | 'Contiene la',
  string, // Spanish answer
  string, // Armenian answer
  string, // Spanish definition
  string  // Armenian definition
];

export interface TopicBlueprint {
  slug: string;
  title: string;
  hyTitle: string;
  desc: string;
  hyDesc: string;
  // Topic-specific words for each CEFR level (overrides/fills the 27 letters for each level)
  A1: RawRoscoWord[];
  A2: RawRoscoWord[];
  B1: RawRoscoWord[];
  B2: RawRoscoWord[];
}

export const ALPHABET_27 = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

// Graded 27-letter fallback banks (A1, A2, B1, B2) used strictly for rare letters
// not explicitly overridden by a topic, guaranteeing 4 distinct words per letter across levels.
export const LEVEL_BANKS: Record<'A1' | 'A2' | 'B1' | 'B2', Record<string, RawRoscoWord>> = {
  A1: {
    A: ['A', 'Empieza por', 'Amigo', 'Ընկեր', 'Persona con la que tienes amistad y confianza.', 'Մարդ, ում հետ ընկերություն և վստահություն ունես։'],
    B: ['B', 'Empieza por', 'Bueno', 'Լավ', 'Que tiene calidad positiva o resulta agradable.', 'Որը դրական որակ ունի կամ հաճելի է։'],
    C: ['C', 'Empieza por', 'Casa', 'Տուն', 'Edificio destinado a ser habitado por personas.', 'Շինություն, որը նախատեսված է մարդկանց բնակության համար։'],
    D: ['D', 'Empieza por', 'Día', 'Օր', 'Tiempo de veinticuatro horas en que la Tierra da una vuelta.', 'Քսանչորսժամյա ժամանակահատված։'],
    E: ['E', 'Empieza por', 'Escuela', 'Դպրոց', 'Centro educativo donde estudian los niños y jóvenes.', 'Կրթական հաստատություն, որտեղ սովորում են երեխաները։'],
    F: ['F', 'Empieza por', 'Familia', 'Ընտանիք', 'Grupo de personas emparentadas que viven juntas.', 'Միմյանց հետ ազգակցական կապ ունեցող մարդկանց խումբ։'],
    G: ['G', 'Empieza por', 'Grande', 'Մեծ', 'Que supera el tamaño normal o habitual.', 'Որը գերազանցում է սովորական չափը։'],
    H: ['H', 'Empieza por', 'Hora', 'Ժամ', 'Unidad de tiempo que equivale a sesenta minutos.', 'Ժամանակի միավոր՝ հավասար վաթսուն րոպեի։'],
    I: ['I', 'Empieza por', 'Idea', 'Գաղափար', 'Pensamiento o plan que se forma en la mente.', 'Միտք կամ ծրագիր, որը ծնվում է մտքում։'],
    J: ['J', 'Empieza por', 'Joven', 'Երիտասարդ', 'Persona que tiene poca edad.', 'Մարդ, ով երիտասարդ տարիքում է։'],
    K: ['K', 'Empieza por', 'Kilo', 'Կիլոգրամ', 'Unidad de peso equivalente a mil gramos.', 'Քաշի միավոր՝ հավասար հազար գրամի։'],
    L: ['L', 'Empieza por', 'Libro', 'Գիրք', 'Conjunto de páginas escritas y encuadernadas.', 'Գրված և կազմված էջերի ամբողջություն։'],
    M: ['M', 'Empieza por', 'Mesa', 'Սեղան', 'Mueble formado por una tabla sostenida por patas.', 'Կահույք՝ ոտքերի վրա ամրացված հարթ մակերեսով։'],
    N: ['N', 'Empieza por', 'Noche', 'Գիշեր', 'Periodo del día desde que se pone el sol hasta que amanece.', 'Օրվա ժամանակահատվածը մայրամուտից մինչև լուսաբաց։'],
    Ñ: ['Ñ', 'Contiene la', 'Niño', 'Երեխա / տղա', 'Persona que está en la etapa de la infancia.', 'Մարդ, ով գտնվում է մանկության տարիքում։'],
    O: ['O', 'Empieza por', 'Ojo', 'Աչք', 'Órgano de la vista con el que vemos el mundo.', 'Տեսողության օրգան, որով տեսնում ենք աշխարհը։'],
    P: ['P', 'Empieza por', 'Puerta', 'Դուռ', 'Abertura con hoja móvil que permite entrar y salir de un lugar.', 'Բացվածք շարժական փեղկով՝ մտնելու և դուրս գալու համար։'],
    Q: ['Q', 'Empieza por', 'Queso', 'Պանիր', 'Alimento sólido obtenido de la leche cuajada.', 'Կաթից ստացվող պինդ սննդամթերք։'],
    R: ['R', 'Empieza por', 'Rojo', 'Կարմիր', 'Color vivo parecido al de la sangre o una fresa madura.', 'Վառ գույն՝ արյան կամ հասած ելակի նման։'],
    S: ['S', 'Empieza por', 'Sol', 'Արև', 'Estrella que ilumina y calienta la Tierra cada día.', 'Աստղ, որն ամեն օր լուսավորում և տաքացնում է Երկիրը։'],
    T: ['T', 'Empieza por', 'Tiempo', 'Ժամանակ / եղանակ', 'Duración de las cosas o estado de la atmósfera.', 'Իրադարձությունների տևողություն կամ մթնոլորտի վիճակ։'],
    U: ['U', 'Empieza por', 'Uno', 'Մեկ', 'Primer número natural que indica unidad.', 'Առաջին բնական թիվը։'],
    V: ['V', 'Empieza por', 'Verde', 'Կանաչ', 'Color típico de la hierba y las hojas de los árboles.', 'Խոտի և ծառերի տերևների բնորոշ գույնը։'],
    W: ['W', 'Empieza por', 'Wifi', 'Վայ-ֆայ', 'Conexión inalámbrica para acceder a internet sin cables.', 'Անլար կապ՝ համացանց մուտք գործելու համար։'],
    X: ['X', 'Contiene la', 'Examen', 'Քննություն', 'Prueba oral o escrita para comprobar los conocimientos.', 'Բանավոր կամ գրավոր ստուգում՝ գիտելիքները գնահատելու համար։'],
    Y: ['Y', 'Empieza por', 'Yogur', 'Յոգուրտ / մածուն', 'Alimento lácteo cremoso que se suele comer en el desayuno.', 'Կաթնամթերք, որը հաճախ ուտում են նախաճաշին։'],
    Z: ['Z', 'Empieza por', 'Zapato', 'Կոշիկ', 'Calzado que cubre el pie hasta el tobillo.', 'Ոտնաման, որը ծածկում է ոտնաթաթը։'],
  },
  A2: {
    A: ['A', 'Empieza por', 'Alquiler', 'Վարձակալություն', 'Pago periódico por usar una vivienda, coche u objeto.', 'Պարբերական վճար՝ բնակարան կամ իր օգտագործելու համար։'],
    B: ['B', 'Empieza por', 'Barrio', 'Թաղամաս', 'Cada una de las zonas en que se divide una ciudad.', 'Քաղաքի բաժանված հատվածներից յուրաքանչյուրը։'],
    C: ['C', 'Empieza por', 'Consejo', 'Խորհուրդ', 'Opinión o recomendación que se da a alguien para ayudarle.', 'Կարծիք կամ առաջարկություն՝ մեկին օգնելու համար։'],
    D: ['D', 'Empieza por', 'Duda', 'Կասկած / հարց', 'Falta de seguridad sobre algo que se piensa o se dice.', 'Անորոշություն որևէ բանի վերաբերյալ։'],
    E: ['E', 'Empieza por', 'Ejemplo', 'Օրինակ', 'Caso concreto que sirve para explicar una regla o idea.', 'Կոնկրետ դեպք՝ կանոնը կամ միտքը բացատրելու համար։'],
    F: ['F', 'Empieza por', 'Fecha', 'Ամսաթիվ', 'Indicación exacta del día, mes y año de un suceso.', 'Իրադարձության օրվա, ամսվա և տարվա նշումը։'],
    G: ['G', 'Empieza por', 'Gasto', 'Ծախս', 'Cantidad de dinero que se emplea en comprar algo.', 'Գումար, որը ծախսվում է ինչ-որ բան գնելու վրա։'],
    H: ['H', 'Empieza por', 'Horario', 'Ժամանակացույց', 'Cuadro que indica las horas de apertura o de clases.', 'Աղյուսակ, որը ցույց է տալիս աշխատանքային կամ դասերի ժամերը։'],
    I: ['I', 'Empieza por', 'Invitación', 'Հրավեր', 'Petición amable para que alguien acuda a una fiesta o reunión.', 'Սիրալիր խնդրանք՝ որևէ միջոցառման մասնակցելու համար։'],
    J: ['J', 'Empieza por', 'Jardín', 'Այգի / պարտեզ', 'Terreno cuidado donde se cultivan plantas y flores.', 'Խնամված տարածք, որտեղ աճեցնում են ծաղիկներ և բույսեր։'],
    K: ['K', 'Empieza por', 'Kilómetro', 'Կիլոմետր', 'Medida de distancia equivalente a mil metros.', 'Հեռավորության չափման միավոր՝ հավասար հազար մետրի։'],
    L: ['L', 'Empieza por', 'Lugar', 'Վայր / տեղ', 'Espacio físico ocupado o destinado a algo concreto.', 'Որոշակի տարածք կամ վայր։'],
    M: ['M', 'Empieza por', 'Mensaje', 'Հաղորդագրություն', 'Información breve que una persona envía a otra.', 'Կարճ տեղեկություն, որը մի մարդ ուղարկում է մյուսին։'],
    N: ['N', 'Empieza por', 'Noticia', 'Լուր / նորություն', 'Información reciente sobre un acontecimiento importante.', 'Թարմ տեղեկություն կարևոր իրադարձության մասին։'],
    Ñ: ['Ñ', 'Contiene la', 'Mañana', 'Առավոտ / վաղը', 'Primera parte del día o el día siguiente al de hoy.', 'Օրվա առաջին մասը կամ այսօրվան հաջորդող օրը։'],
    O: ['O', 'Empieza por', 'Oferta', 'Առաջարկ / զեղչ', 'Propuesta de venta de un producto a precio rebajado.', 'Ապրանքը նվազեցված գնով վաճառելու առաջարկ։'],
    P: ['P', 'Empieza por', 'Pregunta', 'Հարց', 'Oración que se formula para obtener una respuesta.', 'Նախադասություն՝ պատասխան ստանալու նպատակով։'],
    Q: ['Q', 'Empieza por', 'Quedada', 'Հանդիպում', 'Reunión informal acordada entre amigos o conocidos.', 'Ընկերների միջև պայմանավորված ոչ պաշտոնական հանդիպում։'],
    R: ['R', 'Empieza por', 'Recuerdo', 'Հուշ / հուշանվեր', 'Imagen que guarda la memoria o regalo de un viaje.', 'Հիշողության պատկեր կամ ճամփորդության հուշանվեր։'],
    S: ['S', 'Empieza por', 'Seguro', 'Ապահովագրություն / վստահ', 'Contrato de protección o persona convencida de algo.', 'Պաշտպանության պայմանագիր կամ ինչ-որ բանում վստահ լինելը։'],
    T: ['T', 'Empieza por', 'Tarjeta', 'Քարտ', 'Pieza rectangular de plástico o cartón para pagar o identificarse.', 'Ուղղանկյուն քարտ՝ վճարելու կամ նույնականանալու համար։'],
    U: ['U', 'Empieza por', 'Último', 'Վերջին', 'Que está al final de una serie o lista.', 'Որը գտնվում է շարքի վերջում։'],
    V: ['V', 'Empieza por', 'Vecino', 'Հարևան', 'Persona que vive en la misma calle o edificio que otra.', 'Մարդ, ով ապրում է նույն շենքում կամ փողոցում։'],
    W: ['W', 'Empieza por', 'Web', 'Կայք / վեբ', 'Página o conjunto de páginas accesibles por internet.', 'Համացանցում հասանելի էջերի ամբողջություն։'],
    X: ['X', 'Contiene la', 'Éxito', 'Հաջողություն', 'Resultado feliz y satisfactorio de un asunto o proyecto.', 'Գործի կամ ծրագրի բարեհաջող արդյունք։'],
    Y: ['Y', 'Empieza por', 'Yema', 'Դեղնուց', 'Parte central y amarilla del huevo.', 'Ձվի կենտրոնական դեղին մասը։'],
    Z: ['Z', 'Empieza por', 'Zona', 'Գոտի / շրջան', 'Parte determinada de un territorio o de una ciudad.', 'Տարածքի կամ քաղաքի որոշակի հատված։'],
  },
  B1: {
    A: ['A', 'Empieza por', 'Ambiente', 'Միջավայր / մթնոլորտ', 'Condiciones o atmósfera emocional de un lugar.', 'Վայրի պայմանները կամ տրամադրությունը։'],
    B: ['B', 'Empieza por', 'Beneficio', 'Օգուտ / շահույթ', 'Ganancia económica o provecho obtenido de una actividad.', 'Տնտեսական շահույթ կամ օգուտ որևէ գործունեությունից։'],
    C: ['C', 'Empieza por', 'Costumbre', 'Սովորույթ', 'Práctica tradicional repetida por una persona o sociedad.', 'Մարդու կամ հասարակության կողմից կրկնվող ավանդական սովորություն։'],
    D: ['D', 'Empieza por', 'Decisión', 'Որոշում', 'Determinación firme tomada tras analizar opciones.', 'Տարբերակները վերլուծելուց հետո կայացված հաստատուն որոշում։'],
    E: ['E', 'Empieza por', 'Esfuerzo', 'Ջանք', 'Empleo intenso de fuerza física o mental para lograr una meta.', 'Ֆիզիկական կամ մտավոր ուժի լարում՝ նպատակին հասնելու համար։'],
    F: ['F', 'Empieza por', 'Frecuencia', 'Հաճախականություն', 'Número de veces que se repite un hecho en un periodo.', 'Ժամանակահատվածում որևէ երևույթի կրկնվելու քանակը։'],
    G: ['G', 'Empieza por', 'Garantía', 'Երաշխիք', 'Compromiso que asegura la calidad o reparación de un bien.', 'Պարտավորություն, որն ապահովում է ապրանքի որակը կամ վերանորոգումը։'],
    H: ['H', 'Empieza por', 'Habilidad', 'Հմտություն', 'Capacidad y destreza para realizar bien una tarea.', 'Որևէ գործ լավ կատարելու ունակություն և վարպետություն։'],
    I: ['I', 'Empieza por', 'Impresión', 'Տպավորություն', 'Efecto o sensación que algo produce en el ánimo.', 'Ազդեցություն կամ զգացողություն, որն ինչ-որ բան թողնում է մարդու վրա։'],
    J: ['J', 'Empieza por', 'Jornada', 'Աշխատանքային օր', 'Duración del trabajo diario o conjunto de actividades de un día.', 'Օրական աշխատանքի տևողություն կամ օրվա իրադարձություններ։'],
    K: ['K', 'Empieza por', 'Kiosco', 'Կրպակ', 'Puesto pequeño en la vía pública donde se venden periódicos.', 'Փողոցային փոքրիկ կրպակ, որտեղ վաճառում են թերթեր։'],
    L: ['L', 'Empieza por', 'Límite', 'Սահման', 'Línea o punto máximo hasta donde puede llegar algo.', 'Առավելագույն կետ կամ գիծ, որին կարող է հասնել ինչ-որ բան։'],
    M: ['M', 'Empieza por', 'Motivo', 'Պատճառ', 'Causa o razón que mueve a hacer algo.', 'Հիմք կամ պատճառ, որը մղում է ինչ-որ բան անելու։'],
    N: ['N', 'Empieza por', 'Nivel', 'Մակարդակ', 'Grado de calidad, dificultad o conocimiento alcanzado.', 'Որակի, դժվարության կամ գիտելիքի հասած աստիճանը։'],
    Ñ: ['Ñ', 'Contiene la', 'Compañero', 'Ընկեր / գործընկեր', 'Persona que comparte trabajo, estudios o viaje con otra.', 'Մարդ, ով կիսում է աշխատանքը, ուսումը կամ ճամփորդությունը։'],
    O: ['O', 'Empieza por', 'Oportunidad', 'Հնարավորություն', 'Momento o circunstancia favorable para lograr algo.', 'Նպաստավոր պահ կամ հանգամանք՝ ինչ-որ բանի հասնելու համար։'],
    P: ['P', 'Empieza por', 'Propuesta', 'Առաջարկություն', 'Idea o proyecto que se presenta para ser aprobado.', 'Գաղափար կամ նախագիծ, որը ներկայացվում է քննարկման։'],
    Q: ['Q', 'Empieza por', 'Queja', 'Բողոք', 'Expresión de desacuerdo o molestia por un mal servicio.', 'Դժգոհության արտահայտություն վատ սպասարկման պատճառով։'],
    R: ['R', 'Empieza por', 'Requisito', 'Պահանջ / պայման', 'Condición necesaria para obtener o hacer algo.', 'Անհրաժեշտ պայման՝ ինչ-որ բան ստանալու կամ անելու համար։'],
    S: ['S', 'Empieza por', 'Solución', 'Լուծում', 'Respuesta eficaz que resuelve un problema o conflicto.', 'Արդյունավետ պատասխան, որը լուծում է խնդիրը։'],
    T: ['T', 'Empieza por', 'Tendencia', 'Միտում / տենդենց', 'Inclinación o moda predominante en un momento dado.', 'Տվյալ ժամանակաշրջանում գերակշռող ուղղություն կամ նորաձևություն։'],
    U: ['U', 'Empieza por', 'Urgencia', 'Հրատապություն / շտապ օգնություն', 'Necesidad inmediata de actuar con rapidez.', 'Անմիջապես արագ գործելու անհրաժեշտություն։'],
    V: ['V', 'Empieza por', 'Ventaja', 'Առավելություն', 'Circunstancia favorable que coloca a alguien en mejor posición.', 'Նպաստավոր հանգամանք, որն ավելի լավ դիրք է տալիս։'],
    W: ['W', 'Contiene la', 'Software', 'Ծրագրային ապահովում', 'Conjunto de programas e instrucciones informáticas de un dispositivo.', 'Սարքի համակարգչային ծրագրերի ամբողջություն։'],
    X: ['X', 'Contiene la', 'Experiencia', 'Փորձառություն', 'Conocimiento adquirido mediante la práctica y lo vivido.', 'Գործնականում և ապրածով ձեռք բերված գիտելիք։'],
    Y: ['Y', 'Contiene la', 'Proyecto', 'Նախագիծ', 'Plan detallado para llevar a cabo una idea u obra.', 'Մանրամասն պլան՝ գաղափարը կամ գործն իրականացնելու համար։'],
    Z: ['Z', 'Empieza por', 'Zumbido', 'Բզզոց', 'Ruido continuado y suave como el de un insecto o aparato.', 'Շարունակական թույլ ձայն՝ միջատի կամ սարքի պես։'],
  },
  B2: {
    A: ['A', 'Empieza por', 'Auge', 'Վերելք / ծաղկում', 'Periodo de mayor crecimiento, intensidad o éxito de algo.', 'Ամենամեծ աճի, զարգացման կամ հաջողության շրջան։'],
    B: ['B', 'Empieza por', 'Brecha', 'Ճեղքվածք / անջրպետ', 'Diferencia notable o separación entre dos grupos o niveles.', 'Զգալի տարբերություն կամ բաժանում երկու խմբերի միջև։'],
    C: ['C', 'Empieza por', 'Criterio', 'Չափանիշ', 'Norma o principio con el que se juzga y valora un asunto.', 'Կանոն կամ սկզբունք, որով գնահատվում է որևէ հարց։'],
    D: ['D', 'Empieza por', 'Desenlace', 'Հանգուցալուծում', 'Manera en que se resuelve y termina una historia o situación.', 'Իրավիճակի կամ պատմության ավարտի և լուծման եղանակը։'],
    E: ['E', 'Empieza por', 'Eficacia', 'Արդյունավետություն', 'Capacidad de lograr el efecto esperado con precisión.', 'Սպասված արդյունքին ճշգրտորեն հասնելու ունակություն։'],
    F: ['F', 'Empieza por', 'Fomentar', 'Խթանել / քաջալերել', 'Impulsar, promover y favorecer el desarrollo de una actividad.', 'Խրախուսել և նպաստել որևէ գործունեության զարգացմանը։'],
    G: ['G', 'Empieza por', 'Gestión', 'Կառավարում', 'Conjunto de operaciones dirigidas a administrar un proyecto o empresa.', 'Նախագիծը կամ ձեռնարկությունը կառավարելու գործողությունների համակարգ։'],
    H: ['H', 'Empieza por', 'Hipótesis', 'Վարկած', 'Suposición inicial que sirve de base para una investigación.', 'Նախնական ենթադրություն՝ հետազոտության հիմքում։'],
    I: ['I', 'Empieza por', 'Incidencia', 'Միջադեպ / ազդեցություն', 'Acontecimiento imprevisto que altera el desarrollo normal de algo.', 'Անսպասելի դեպք, որը խաթարում է բնականոն ընթացքը։'],
    J: ['J', 'Empieza por', 'Jerarquía', 'Հիերարխիա / աստիճանակարգություն', 'Organización de personas o elementos según su grado de importancia.', 'Մարդկանց կամ տարրերի դասակարգում ըստ կարևորության աստիճանի։'],
    K: ['K', 'Empieza por', 'Karma', 'Կարմա', 'En filosofías orientales, energía derivada de los actos de cada persona.', 'Արևելյան փիլիսոփայության մեջ՝ մարդու արարքներից բխող հետևանք։'],
    L: ['L', 'Empieza por', 'Legado', 'Ժառանգություն', 'Aquello material o cultural que se deja a las generaciones futuras.', 'Նյութական կամ մշակութային ժառանգություն՝ ապագա սերունդներին։'],
    M: ['M', 'Empieza por', 'Matiz', 'Նրբերանգ', 'Pequeña diferencia que distingue un tono, idea o significado.', 'Փոքր տարբերություն, որն առանձնացնում է երանգը կամ իմաստը։'],
    N: ['N', 'Empieza por', 'Noción', 'Պատկերացում / հասկացություն', 'Conocimiento general o idea elemental que se tiene sobre un tema.', 'Ընդհանուր գիտելիք կամ տարրական պատկերացում թեմայի մասին։'],
    Ñ: ['Ñ', 'Contiene la', 'Empeño', 'Համառություն / ձգտում', 'Deseo firme y perseverante de conseguir un objetivo difícil.', 'Դժվար նպատակին հասնելու հաստատակամ ձգտում։'],
    O: ['O', 'Empieza por', 'Obstáculo', 'Խոչընդոտ', 'Dificultad o impedimento que retrasa el avance hacia una meta.', 'Դժվարություն կամ արգելք, որը դանդաղեցնում է առաջընթացը։'],
    P: ['P', 'Empieza por', 'Paradoja', 'Պարադոքս', 'Idea aparentemente contradictoria que encierra una verdad profunda.', 'Թվացյալ հակասական միտք, որը խորը ճշմարտություն է պարունակում։'],
    Q: ['Q', 'Contiene la', 'Equilibrio', 'Հավասարակշռություն', 'Estado de estabilidad entre fuerzas o factores contrapuestos.', 'Կայունության վիճակ՝ հակադիր ուժերի միջև։'],
    R: ['R', 'Empieza por', 'Respaldo', 'Աջակցություն / թիկնակ', 'Apoyo moral o material, y también parte trasera de una silla.', 'Բարոյական կամ նյութական աջակցություն, ինչպես նաև աթոռի թիկնակ։'],
    S: ['S', 'Empieza por', 'Sostenible', 'Կայուն / էկոլոգիապես անվտանգ', 'Que puede mantenerse a largo plazo sin agotar los recursos.', 'Որը կարող է պահպանվել երկարաժամկետ՝ չսպառելով ռեսուրսները։'],
    T: ['T', 'Empieza por', 'Trayectoria', 'Ուղի / կարիերայի ճանապարհ', 'Recorrido seguido por un cuerpo o evolución profesional de alguien.', 'Շարժման գիծ կամ մարդու մասնագիտական անցած ճանապարհը։'],
    U: ['U', 'Empieza por', 'Umbral', 'Շեմ', 'Entrada de una casa o punto mínimo desde el cual ocurre un efecto.', 'Տան մուտքի շեմ կամ որևէ երևույթի սկսվելու նվազագույն կետ։'],
    V: ['V', 'Empieza por', 'Vínculo', 'Կապ / շաղկապ', 'Unión afectiva, lógica o jurídica entre personas o cosas.', 'Հուզական, տրամաբանական կամ իրավական կապ մարդկանց կամ երևույթների միջև։'],
    W: ['W', 'Contiene la', 'Sándwich', 'Սենդվիչ', 'Emparedado de dos rebanadas de pan con relleno variado.', 'Երկու կտոր հացից և միջուկից պատրաստված բուտերբրոդ։'],
    X: ['X', 'Contiene la', 'Reflexión', 'Մտորում / խորհրդածություն', 'Pensamiento atento y profundo antes de tomar una postura.', 'Ուշադիր և խորը մտածողություն՝ դիրքորոշում կազմելուց առաջ։'],
    Y: ['Y', 'Contiene la', 'Coyuntura', 'Իրավիճակ / կոնյունկտուրա', 'Combinación de factores y circunstancias en un momento concreto.', 'Տվյալ պահին գործոնների և հանգամանքների համադրություն։'],
    Z: ['Z', 'Empieza por', 'Zozobra', 'Անհանգստություն / տագնապ', 'Inquietud y aflicción intensa ante una situación incierta.', 'Ուժեղ տագնապ և անհանգստություն անորոշ իրավիճակում։'],
  },
};

export function buildTopicRoscos(topics: TopicBlueprint[]): RoscoSet[] {
  const levels: ('A1' | 'A2' | 'B1' | 'B2')[] = ['A1', 'A2', 'B1', 'B2'];
  const levelLabelHy: Record<'A1' | 'A2' | 'B1' | 'B2', string> = {
    A1: 'Մակարդակ A1 (Սկսնակ)',
    A2: 'Մակարդակ A2 (Տարրական)',
    B1: 'Մակարդակ B1 (Միջին)',
    B2: 'Մակարդակ B2 (Բարձր միջին)',
  };
  const result: RoscoSet[] = [];

  for (const topic of topics) {
    for (const lvl of levels) {
      const map = new Map<string, RawRoscoWord>();
      // Fill with level bank first
      for (const letter of ALPHABET_27) {
        map.set(letter, LEVEL_BANKS[lvl][letter]);
      }
      // Override with topic-specific words for this level
      for (const entry of topic[lvl]) {
        map.set(entry[0].toUpperCase(), entry);
      }

      const items: RoscoItem[] = ALPHABET_27.map((letter, idx) => {
        const [lt, mode, answer, hyAnswer, definition, hyDefinition] = map.get(letter)!;
        return {
          id: `${topic.slug}-${lvl.toLowerCase()}-${idx + 1}`,
          letter: lt,
          mode,
          answer,
          acceptedAnswers: [],
          hyAnswer,
          definition,
          hyDefinition,
          explanation: `«${answer}» (${topic.title}, ${lvl}): ${definition}`,
          hyExplanation: `«${answer}» (${hyAnswer}) — ${hyDefinition}`,
          source: `${topic.title} · ${lvl}`,
        };
      });

      result.push({
        id: `rosco-${topic.slug}-${lvl.toLowerCase()}`,
        title: `${topic.title} — Nivel ${lvl}`,
        hyTitle: `${topic.hyTitle} — ${levelLabelHy[lvl]}`,
        level: lvl,
        topic: topic.title,
        hyTopic: topic.hyTitle,
        description: `${topic.desc} Círculo completo de 27 letras adaptado al nivel ${lvl}.`,
        hyDescription: `${topic.hyDesc} 27 տառերի ամբողջական շրջան՝ ${levelLabelHy[lvl]} համար։`,
        source: topic.title,
        items,
      });
    }
  }
  return result;
}
