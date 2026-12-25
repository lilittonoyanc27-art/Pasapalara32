export interface DialogueLine {
  speaker: string;
  role: 'A' | 'B';
  es: string;
  hy: string;
}

export interface RoleplayStep {
  partnerLineEs: string;
  partnerLineHy: string;
  choices: {
    es: string;
    hy: string;
    isBest: boolean;
    feedbackEs: string;
    feedbackHy: string;
  }[];
}

export interface ConversationQuestion {
  promptEs: string;
  promptHy: string;
  options: { es: string; hy: string; correct: boolean }[];
}

export interface OpenTeacherPrompt {
  es: string;
  hy: string;
  starterEs: string;
  starterHy: string;
}

export interface ConversationSituation {
  id: string;
  title: string;
  hyTitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  summaryEs: string;
  summaryHy: string;
  usefulPhrases: { es: string; hy: string }[];
  dialogue: DialogueLine[];
  roleplay: RoleplayStep[];
  quiz: ConversationQuestion[];
  openQuestions: OpenTeacherPrompt[];
}

export interface ConversationCategory {
  id: string;
  title: string;
  hyTitle: string;
  descriptionEs: string;
  descriptionHy: string;
  situations: ConversationSituation[];
}

export const CONVERSATION_CATEGORIES: ConversationCategory[] = [
  {
    id: 'restaurante',
    title: 'Restaurante y cafetería',
    hyTitle: 'Ռեստորան և սրճարան',
    descriptionEs: 'Domina situaciones reales desde pedir la carta hasta resolver un error en el pedido.',
    descriptionHy: 'Տիրապետիր իրական իրավիճակներին՝ ճաշացանկ խնդրելուց մինչև պատվերի սխալը պարզաբանելը։',
    situations: [
      {
        id: 'rest-pedir',
        title: 'Pedir comida y bebidas',
        hyTitle: 'Ուտելիք և խմիչք պատվիրել',
        level: 'A1',
        summaryEs: 'Aprende a ordenar primer plato, segundo plato, postre y bebidas con cortesía.',
        summaryHy: 'Սովորիր քաղաքավարի պատվիրել առաջին, երկրորդ ուտեստ, աղանդեր և ըմպելիքներ։',
        usefulPhrases: [
          { es: 'Para empezar, quiero una ensalada mixta.', hy: 'Սկզբի համար ուզում եմ խառը աղցան։' },
          { es: 'De segundo, tomaré salmón a la plancha.', hy: 'Երկրորդի համար կվերցնեմ տապակած սաղմոն։' },
          { es: '¿Me pone un agua sin gas y un café cortado?', hy: 'Կբերե՞ք անգազ ջուր և կորտադո սուրճ։' },
        ],
        dialogue: [
          { speaker: 'Camarero', role: 'A', es: '¡Buenas tardes! ¿Saben ya qué van a tomar?', hy: 'Բարի օր։ Արդեն գիտե՞ք՝ ինչ եք պատվիրելու։' },
          { speaker: 'Cliente', role: 'B', es: 'Sí, de primero quiero una sopa de verduras y de segundo, pollo asado con patatas.', hy: 'Այո, առաջինի համար ուզում եմ բանջարեղենային ապուր, իսկ երկրորդի համար՝ տապակած հավ կարտոֆիլով։' },
          { speaker: 'Camarero', role: 'A', es: 'Estupendo. ¿Y para beber?', hy: 'Հրաշալի է։ Իսկ խմելու համա՞ր։' },
          { speaker: 'Cliente', role: 'B', es: 'Un zumo de naranja natural y una botella de agua sin gas, por favor.', hy: 'Մեկ բնական նարնջի հյութ և մեկ շիշ անգազ ջուր, խնդրում եմ։' },
          { speaker: 'Camarero', role: 'A', es: 'Perfecto, ahora mismo se lo traigo.', hy: 'Հիանալի է, հիմա անմիջապես կբերեմ։' },
        ],
        roleplay: [
          {
            partnerLineEs: '¡Hola! ¿Qué le pongo para beber mientras mira la carta?',
            partnerLineHy: 'Բարև ձեզ։ Ի՞նչ բերեմ խմելու, մինչ նայում եք ճաշացանկը։',
            choices: [
              { es: 'Un agua con hielo y limón, por favor.', hy: 'Ջուր՝ սառույցով և կիտրոնով, խնդրում եմ։', isBest: true, feedbackEs: '¡Excelente! Natural y educado.', feedbackHy: 'Հրաշալի՛ է։ Բնական և քաղաքավարի։' },
              { es: 'Tengo una maleta grande.', hy: 'Ես մեծ ճամպրուկ ունեմ։', isBest: false, feedbackEs: 'Esa frase es para el aeropuerto, no para pedir bebida.', feedbackHy: 'Այս նախադասությունը օդանավակայանի համար է, ոչ թե խմիչք պատվիրելու։' },
            ],
          },
          {
            partnerLineEs: '¿Y qué va a tomar de plato principal?',
            partnerLineHy: 'Իսկ հիմնական ուտեստ ի՞նչ կվերցնեք։',
            choices: [
              { es: 'Para mí, paella de marisco, por favor.', hy: 'Ինձ համար ծովամթերքով պաելյա, խնդրում եմ։', isBest: true, feedbackEs: '¡Muy bien! «Para mí...» suena muy natural en España.', feedbackHy: 'Շատ լավ է։ «Para mí...» արտահայտությունը շատ բնական է հնչում։' },
              { es: 'Quiero girar a la derecha.', hy: 'Ուզում եմ թեքվել աջ։', isBest: false, feedbackEs: 'Aquí debes elegir un plato de comida.', feedbackHy: 'Այստեղ պետք է ուտեստ ընտրել։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué expresión es más natural para pedir en una cafetería en España?',
            promptHy: 'Ո՞ր արտահայտությունն է ամենաբնականը Իսպանիայի սրճարանում պատվիրելիս։',
            options: [
              { es: '¿Me pone un café con leche, por favor?', hy: 'Ինձ կաթով սուրճ կտա՞ք, խնդրում եմ։', correct: true },
              { es: 'Doy un café con leche.', hy: 'Ես տալիս եմ կաթով սուրճ։', correct: false },
              { es: 'Voy al andén dos.', hy: 'Գնում եմ երկրորդ կառամատույց։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Cuál es tu plato favorito cuando vas a un restaurante? Descríbelo.', hy: 'Ո՞րն է քո սիրած ուտեստը ռեստորան գնալիս։ Նկարագրիր այն։', starterEs: 'Cuando voy a un restaurante, normalmente pido...', starterHy: 'Երբ գնում եմ ռեստորան, սովորաբար պատվիրում եմ...' },
          { es: '¿Prefieres comer en casa o salir a cenar fuera? ¿Por qué?', hy: 'Նախընտրում ես տա՞նն ուտել, թե՞ դրսում ընթրել։ Ինչո՞ւ։', starterEs: 'Prefiero... porque el ambiente es...', starterHy: 'Նախընտրում եմ..., որովհետև մթնոլորտը...' },
        ],
      },
      {
        id: 'rest-menu',
        title: 'Pedir la carta y el menú del día',
        hyTitle: 'Խնդրել ճաշացանկը և օրվա մենյուն',
        level: 'A1',
        summaryEs: 'Distingue entre la carta completa y el menú del día económico.',
        summaryHy: 'Տարբերակիր ամբողջական ճաշացանկը և մատչելի օրվա մենյուն։',
        usefulPhrases: [
          { es: 'Disculpe, ¿nos puede traer la carta?', hy: 'Ներեցեք, կարո՞ղ եք բերել ճաշացանկը։' },
          { es: '¿Tienen menú del día hoy? ¿Qué incluye?', hy: 'Այսօր օրվա մենյու ունե՞ք։ Ի՞նչ է ներառում։' },
        ],
        dialogue: [
          { speaker: 'Cliente', role: 'B', es: 'Perdone, ¿tienen menú del día entre semana?', hy: 'Ներեցեք, աշխատանքային օրերին օրվա մենյու ունե՞ք։' },
          { speaker: 'Camarero', role: 'A', es: 'Sí, cuesta catorce euros e incluye primero, segundo, pan, bebida y postre o café.', hy: 'Այո, արժե տասնչորս եվրո և ներառում է առաջին, երկրորդ, հաց, խմիչք և աղանդեր կամ սուրճ։' },
          { speaker: 'Cliente', role: 'B', es: '¡Qué bien! ¿Nos trae la carta también para ver las tapas?', hy: 'Ի՜նչ լավ է։ Ճաշացանկն էլ կբերե՞ք՝ նախուտեստները տեսնելու համար։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Buenas tardes, ¿tienen reserva o prefieren mesa en la terraza?',
            partnerLineHy: 'Բարի օր, ամրագրում ունե՞ք, թե՞ նախընտրում եք սեղան բացօթյա հատվածում։',
            choices: [
              { es: 'Una mesa para dos en la terraza y la carta, por favor.', hy: 'Երկու հոգու համար սեղան դրսում և ճաշացանկը, խնդրում եմ։', isBest: true, feedbackEs: '¡Perfecto!', feedbackHy: 'Կատարյալ է։' },
              { es: 'Mi vuelo tiene retraso.', hy: 'Իմ թռիչքն ուշանում է։', isBest: false, feedbackEs: 'Recuerda responder sobre la mesa y el menú.', feedbackHy: 'Հիշիր պատասխանել սեղանի և մենյուի մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué suele incluir el menú del día en España?',
            promptHy: 'Ի՞նչ է սովորաբար ներառում օրվա մենյուն Իսպանիայում։',
            options: [
              { es: 'Primer plato, segundo plato, bebida, pan y postre o café', hy: 'Առաջին ուտեստ, երկրորդ ուտեստ, խմիչք, հաց և աղանդեր կամ սուրճ', correct: true },
              { es: 'Solo una taza de café', hy: 'Միայն մեկ գավաթ սուրճ', correct: false },
              { es: 'Una habitación con desayuno', hy: 'Սենյակ՝ նախաճաշով', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Te gusta probar platos nuevos cuando viajas a otro país?', hy: 'Սիրո՞ւմ ես նոր ուտեստներ փորձել այլ երկիր ճամփորդելիս։', starterEs: 'Sí, siempre me gusta probar la comida típica porque...', starterHy: 'Այո, միշտ սիրում եմ փորձել տեղական սնունդը, որովհետև...' },
        ],
      },
      {
        id: 'rest-ingredientes',
        title: 'Preguntar por los ingredientes y alergias',
        hyTitle: 'Հարցնել ուտեստի բաղադրության և ալերգիաների մասին',
        level: 'A2',
        summaryEs: 'Pregunta qué lleva cada plato, si pica o si contiene alérgenos.',
        summaryHy: 'Հարցրու՝ ինչ է պարունակում ուտեստը, կծո՞ւ է, կամ ալերգեններ ունի՞։',
        usefulPhrases: [
          { es: 'Disculpe, ¿qué ingredientes lleva este plato?', hy: 'Ներեցեք, ի՞նչ բաղադրիչներ կան այս ուտեստի մեջ։' },
          { es: 'Soy alérgico a los frutos secos, ¿lleva nueces?', hy: 'Ալերգիա ունեմ ընկուզեղենից, ընկույզ կա՞ մեջը։' },
          { es: '¿Tienen opciones vegetarianas o sin gluten?', hy: 'Բուսակերների կամ առանց գլյուտենի տարբերակներ ունե՞ք։' },
        ],
        dialogue: [
          { speaker: 'Cliente', role: 'B', es: 'Perdone, ¿qué lleva exactamente el gazpacho andaluz?', hy: 'Ներեցեք, ի՞նչ է պարունակում անդալուսական գասպաչոն։' },
          { speaker: 'Camarero', role: 'A', es: 'Lleva tomate maduro, pepino, pimiento verde, ajo, aceite de oliva, vinagre y un poco de pan.', hy: 'Պարունակում է հասած լոլիկ, վարունգ, կանաչ պղպեղ, սխտոր, ձիթայուղ, քացախ և մի քիչ հաց։' },
          { speaker: 'Cliente', role: 'B', es: '¿Lo pueden preparar sin pan? Es que soy celíaco y no tomo gluten.', hy: 'Կարո՞ղ եք առանց հացի պատրաստել։ Գլյուտեն չեմ օգտագործում։' },
          { speaker: 'Camarero', role: 'A', es: 'Sin problema, nuestro gazpacho de hoy no lleva pan, es cien por cien sin gluten.', hy: 'Ոչ մի խնդիր, մեր այսօրվա գասպաչոն առանց հացի է, լիովին առանց գլյուտենի։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Le recomiendo nuestra tarta de la casa.',
            partnerLineHy: 'Խորհուրդ եմ տալիս մեր ֆիրմային տորթը։',
            choices: [
              { es: '¿Lleva almendras o leche? Tengo intolerancia a la lactosa.', hy: 'Նուշ կամ կաթ կա՞ մեջը։ Լակտոզայի անհանդուրժողականություն ունեմ։', isBest: true, feedbackEs: '¡Genial! Pregunta muy clara y útil.', feedbackHy: 'Հրաշալի՛ է։ Շատ հստակ և օգտակար հարց։' },
              { es: '¿Dónde está la estación de tren?', hy: 'Որտե՞ղ է երկաթուղային կայարանը։', isBest: false, feedbackEs: 'Pregunta por los ingredientes de la tarta.', feedbackHy: 'Հարցրու տորթի բաղադրիչների մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué verbo se usa habitualmente para preguntar los ingredientes de un plato?',
            promptHy: 'Ո՞ր բայն է սովորաբար օգտագործվում ուտեստի բաղադրիչները հարցնելու համար։',
            options: [
              { es: '¿Qué lleva este plato?', hy: 'Ի՞նչ է պարունակում (lleva) այս ուտեստը։', correct: true },
              { es: '¿Qué conduce este plato?', hy: 'Ի՞նչ է վարում այս ուտեստը։', correct: false },
              { es: '¿Dónde duerme este plato?', hy: 'Որտե՞ղ է քնում այս ուտեստը։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Hay algún ingrediente que no te guste nada? ¿Cuál?', hy: 'Կա՞ որևէ բաղադրիչ, որն ընդհանրապես չես սիրում։ Ո՞րը։', starterEs: 'No me gusta nada... prefiero los platos con...', starterHy: 'Ընդհանրապես չեմ սիրում..., նախընտրում եմ ուտեստներ՝ ...' },
        ],
      },
      {
        id: 'rest-cuenta',
        title: 'Pedir la cuenta y pagar',
        hyTitle: 'Խնդրել հաշիվը և վճարել',
        level: 'A1',
        summaryEs: 'Pide la cuenta, pregunta si aceptan tarjeta y divide el pago con amigos.',
        summaryHy: 'Խնդրիր հաշիվը, հարցրու՝ քարտով ընդունո՞ւմ են, և բաժանիր հաշիվը ընկերների հետ։',
        usefulPhrases: [
          { es: '¿Nos trae la cuenta, por favor?', hy: 'Կբերե՞ք հաշիվը, խնդրում եմ։' },
          { es: '¿Podemos pagar por separado con tarjeta?', hy: 'Կարո՞ղ ենք առանձին վճարել քարտով։' },
        ],
        dialogue: [
          { speaker: 'Cliente', role: 'B', es: 'Disculpe, estaba todo buenísimo. ¿Nos puede traer la cuenta?', hy: 'Ներեցեք, ամեն ինչ շատ համեղ էր։ Կարո՞ղ եք բերել հաշիվը։' },
          { speaker: 'Camarero', role: 'A', es: 'Me alegro mucho. Son treinta y ocho euros con cincuenta. ¿Pagan en efectivo o con tarjeta?', hy: 'Շատ ուրախ եմ։ Երեսունութ եվրո և հիսուն ցենտ է։ Կանխի՞կ եք վճարելու, թե՞ քարտով։' },
          { speaker: 'Cliente', role: 'B', es: 'Con tarjeta, por favor. Quédese con el cambio del café.', hy: 'Քարտով, խնդրում եմ։ Սուրճի մանրը պահեք ձեզ։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Aquí tiene la cuenta. ¿Desean un café o un chupito antes de irse?',
            partnerLineHy: 'Ահա հաշիվը։ Գնալուց առաջ սուրճ կցանկանա՞ք։',
            choices: [
              { es: 'No, gracias, solo queremos pagar con tarjeta.', hy: 'Ոչ, շնորհակալություն, միայն ուզում ենք վճարել քարտով։', isBest: true, feedbackEs: '¡Correcto y muy natural!', feedbackHy: 'Ճիշտ և շատ բնական։' },
              { es: 'Necesito una habitación doble.', hy: 'Ինձ երկտեղանոց սենյակ է պետք։', isBest: false, feedbackEs: 'Responde sobre el pago de la cuenta.', feedbackHy: 'Պատասխանիր հաշիվը վճարելու մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa «pagar por separado»?',
            promptHy: 'Ի՞նչ է նշանակում «pagar por separado»։',
            options: [
              { es: 'Cada persona paga su parte de la cuenta', hy: 'Յուրաքանչյուրը վճարում է հաշվի իր մասը', correct: true },
              { es: 'Irse sin pagar', hy: 'Գնալ առանց վճարելու', correct: false },
              { es: 'Pagar el próximo mes', hy: 'Վճարել հաջորդ ամիս', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: 'En tu país, ¿se suele dejar propina en los restaurantes?', hy: 'Քո երկրում ռեստորաններում սովորաբար թեյավճար թողնո՞ւմ են։', starterEs: 'En Armenia normalmente dejamos propina cuando...', starterHy: 'Հայաստանում սովորաբար թեյավճար ենք թողնում, երբ...' },
        ],
      },
      {
        id: 'rest-error',
        title: 'Explicar un error en el pedido',
        hyTitle: 'Բացատրել, որ պատվերը սխալ են բերել',
        level: 'B1',
        summaryEs: 'Reclama con educación cuando te traen otro plato o la comida está fría.',
        summaryHy: 'Քաղաքավարի բացատրիր, երբ այլ ուտեստ են բերել կամ ուտելիքը սառն է։',
        usefulPhrases: [
          { es: 'Perdone, creo que ha habido una confusión con mi pedido.', hy: 'Ներեցեք, կարծում եմ՝ իմ պատվերի հետ շփոթություն է եղել։' },
          { es: 'Yo había pedido pescado, no carne.', hy: 'Ես ձուկ էի պատվիրել, ոչ թե միս։' },
          { es: '¿Podría cambiarlo, por favor? La sopa está un poco fría.', hy: 'Կարո՞ղ եք փոխել, խնդրում եմ։ Ապուրը մի քիչ սառն է։' },
        ],
        dialogue: [
          { speaker: 'Cliente', role: 'B', es: 'Disculpe, perdone un momento. Creo que este no es mi plato.', hy: 'Ներեցեք, մի վայրկյան։ Կարծում եմ՝ սա իմ ուտեստը չէ։' },
          { speaker: 'Camarero', role: 'A', es: '¡Ay, perdón! ¿No había pedido usted la pasta boloñesa?', hy: 'Օ՜յ, ներողություն։ Դուք բոլոնյեզ մակարո՞ն չէիք պատվիրել։' },
          { speaker: 'Cliente', role: 'B', es: 'No, yo pedí ensalada mediterránea y tortilla de patatas sin cebolla.', hy: 'Ոչ, ես պատվիրել էի միջերկրածովյան աղցան և առանց սոխի տորտիլյա։' },
          { speaker: 'Camarero', role: 'A', es: 'Mil disculpas, lo cambio enseguida y les invitamos a los cafés por el error.', hy: 'Հազար ներողություն, անմիջապես կփոխեմ, և սխալի համար սուրճը մեր հաշվին է։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Aquí tiene su filete de ternera muy hecho.',
            partnerLineHy: 'Ահա ձեր շատ տապակած հորթի միսը։',
            choices: [
              { es: 'Perdone, creo que hay un error: yo pedí pescado al horno.', hy: 'Ներեցեք, կարծում եմ սխալ է եղել. ես ջեռոցում եփված ձուկ էի պատվիրել։', isBest: true, feedbackEs: '¡Muy educado y directo!', feedbackHy: 'Շատ քաղաքավարի և հստակ։' },
              { es: 'El avión despega a las cinco.', hy: 'Ինքնաթիռը թռչում է ժամը հինգին։', isBest: false, feedbackEs: 'Explica el error en tu plato.', feedbackHy: 'Բացատրիր ուտեստի սխալը։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Cómo empiezas una reclamación educada en un restaurante?',
            promptHy: 'Ինչպե՞ս սկսել քաղաքավարի դիտողությունը ռեստորանում։',
            options: [
              { es: 'Perdone, creo que ha habido una confusión con mi pedido.', hy: 'Ներեցեք, կարծում եմ՝ պատվերի հետ շփոթություն է եղել։', correct: true },
              { es: '¡Dame otra cosa ahora!', hy: 'Հիմա ինձ ուրիշ բան տո՛ւր։', correct: false },
              { es: 'No sé dónde está el hotel.', hy: 'Չգիտեմ՝ որտեղ է հյուրանոցը։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Alguna vez te trajeron un pedido equivocado? ¿Cómo reaccionaste?', hy: 'Երբևէ քեզ սխալ պատվեր բերե՞լ են։ Ինչպե՞ս արձագանքեցիր։', starterEs: 'Una vez en un restaurante me trajeron... y yo dije...', starterHy: 'Մի անգամ ռեստորանում ինձ բերեցին..., և ես ասացի...' },
        ],
      },
    ],
  },
  {
    id: 'aeropuerto',
    title: 'Aeropuerto',
    hyTitle: 'Օդանավակայան',
    descriptionEs: 'Facturación, equipaje, pasaportes, puerta de embarque y gestión de retrasos.',
    descriptionHy: 'Գրանցում, ուղեբեռ, անձնագրային ստուգում, նստեցման դարպաս և ուշացումների կարգավորում։',
    situations: [
      {
        id: 'aero-checkin',
        title: 'Facturación del vuelo y entrega de equipaje',
        hyTitle: 'Թռիչքի գրանցում և ուղեբեռի հանձնում',
        level: 'A2',
        summaryEs: 'Registra tu vuelo, elige ventanilla o pasillo y entrega tu maleta.',
        summaryHy: 'Գրանցվիր թռիչքին, ընտրիր պատուհանի կամ միջանցքի տեղ և հանձնիր ճամպրուկդ։',
        usefulPhrases: [
          { es: 'Buenos días, vengo a facturar para el vuelo a Madrid.', hy: 'Բարի լույս, եկել եմ գրանցվելու Մադրիդի չվերթին։' },
          { es: '¿Puedo tener un asiento junto a la ventanilla?', hy: 'Կարո՞ղ եմ պատուհանի մոտ նստատեղ ունենալ։' },
          { es: 'Esta maleta pesa dieciocho kilos.', hy: 'Այս ճամպրուկը կշռում է տասնութ կիլոգրամ։' },
        ],
        dialogue: [
          { speaker: 'Agente', role: 'A', es: 'Buenos días, ¿su pasaporte y reserva, por favor?', hy: 'Բարի լույս, ձեր անձնագիրն ու ամրագրումը, խնդրում եմ։' },
          { speaker: 'Viajero', role: 'B', es: 'Aquí tiene. Quiero facturar esta maleta y llevar la mochila como equipaje de mano.', hy: 'Ահա, խնդրեմ։ Ուզում եմ հանձնել այս ճամպրուկը, իսկ ուսապարկը տանել որպես ձեռքի ուղեբեռ։' },
          { speaker: 'Agente', role: 'A', es: 'Perfecto, pesa diecinueve kilos. ¿Prefiere ventanilla o pasillo?', hy: 'Հիանալի է, կշռում է տասնինը կիլոգրամ։ Պատուհա՞ն եք նախընտրում, թե՞ միջանցք։' },
          { speaker: 'Viajero', role: 'B', es: 'Ventanilla, si queda libre. Muchas gracias.', hy: 'Պատուհան, եթե ազատ կա։ Շատ շնորհակալություն։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Coloque la maleta en la báscula, por favor. ¿Lleva algún líquido o batería dentro?',
            partnerLineHy: 'Դրեք ճամպրուկը կշեռքին, խնդրում եմ։ Ներսում հեղուկներ կամ մարտկոցներ կա՞ն։',
            choices: [
              { es: 'No, llevo la batería externa en mi mochila de mano.', hy: 'Ոչ, արտաքին մարտկոցը ձեռքի ուսապարկումս է։', isBest: true, feedbackEs: '¡Exacto! Las baterías siempre van en cabina.', feedbackHy: 'Ճիշտ է։ Մարտկոցները միշտ պետք է լինեն ձեռքի ուղեբեռում։' },
              { es: 'Quiero un café descafeinado.', hy: 'Ուզում եմ առանց կոֆեինի սուրճ։', isBest: false, feedbackEs: 'Responde sobre tu equipaje.', feedbackHy: 'Պատասխանիր ուղեբեռի մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Dónde entregas tu maleta grande antes del vuelo?',
            promptHy: 'Որտե՞ղ ես հանձնում մեծ ճամպրուկդ թռիչքից առաջ։',
            options: [
              { es: 'En el mostrador de facturación', hy: 'Գրանցման կետում', correct: true },
              { es: 'En la terraza del restaurante', hy: 'Ռեստորանի տեռասում', correct: false },
              { es: 'En el probador de ropa', hy: 'Հագուստի հանդերձարանում', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Prefieres viajar con ventanilla o pasillo en el avión? ¿Por qué?', hy: 'Ինքնաթիռում պատուհանի՞ մոտ ես նախընտրում նստել, թե՞ միջանցքի։ Ինչո՞ւ։', starterEs: 'Siempre elijo... porque me gusta...', starterHy: 'Միշտ ընտրում եմ..., որովհետև սիրում եմ...' },
        ],
      },
      {
        id: 'aero-pasaporte',
        title: 'Control de pasaportes y búsqueda de puerta',
        hyTitle: 'Անձնագրային ստուգում և նստեցման դարպասի որոնում',
        level: 'A2',
        summaryEs: 'Responde al agente de fronteras y encuentra rápidamente tu puerta de embarque.',
        summaryHy: 'Պատասխանիր սահմանապահին և արագ գտիր քո նստեցման դարպասը։',
        usefulPhrases: [
          { es: 'Vengo de turismo durante diez días.', hy: 'Եկել եմ զբոսաշրջության՝ տասը օրով։' },
          { es: 'Disculpe, ¿dónde está la puerta de embarque B14?', hy: 'Ներեցեք, որտե՞ղ է B14 նստեցման դարպասը։' },
        ],
        dialogue: [
          { speaker: 'Agente', role: 'A', es: '¿Cuál es el motivo de su viaje y cuántos días permanecerá en España?', hy: 'Ո՞րն է ձեր ճամփորդության նպատակը և քանի՞ օր եք մնալու Իսպանիայում։' },
          { speaker: 'Viajero', role: 'B', es: 'Vengo de vacaciones a visitar Madrid y Barcelona durante ocho días.', hy: 'Եկել եմ արձակուրդի՝ ութ օրով այցելելու Մադրիդ և Բարսելոնա։' },
          { speaker: 'Agente', role: 'A', es: 'Muy bien, buen viaje. La puerta C12 está al fondo a la izquierda.', hy: 'Շատ լավ, բարի ճանապարհ։ C12 դարպասը վերջում է՝ ձախ կողմում։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Buenas noches. ¿Dónde se va a alojar durante su estancia?',
            partnerLineHy: 'Բարի երեկո։ Որտե՞ղ եք մնալու ձեր այցի ընթացքում։',
            choices: [
              { es: 'En un hotel en el centro, aquí tengo la confirmación de la reserva.', hy: 'Կենտրոնի հյուրանոցում, ահա ամրագրման հաստատումը։', isBest: true, feedbackEs: '¡Respuesta impecable!', feedbackHy: 'Անթերի պատասխան։' },
              { es: 'Voy a comprar tomates.', hy: 'Գնալու եմ լոլիկ գնելու։', isBest: false, feedbackEs: 'Indica tu alojamiento o dirección.', feedbackHy: 'Նշիր քո հյուրանոցը կամ հասցեն։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué documento enseñas en la puerta de embarque junto al pasaporte?',
            promptHy: 'Ի՞նչ փաստաթուղթ ես ցույց տալիս նստեցման դարպասում՝ անձնագրի հետ։',
            options: [
              { es: 'La tarjeta de embarque', hy: 'Նստեցման կտրոնը (tarjeta de embarque)', correct: true },
              { es: 'La carta de postres', hy: 'Աղանդերների մենյուն', correct: false },
              { es: 'La llave de casa', hy: 'Տան բանալին', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿A qué ciudad hispanohablante te gustaría volar en tus próximas vacaciones?', hy: 'Ո՞ր իսպանախոս քաղաք կուզեիր թռչել քո հաջորդ արձակուրդին։', starterEs: 'Me encantaría volar a... porque quiero conocer...', starterHy: 'Շատ կուզեի թռչել..., որովհետև ուզում եմ տեսնել...' },
        ],
      },
      {
        id: 'aero-retraso',
        title: 'Retraso o cancelación de vuelo',
        hyTitle: 'Թռիչքի ուշացում կամ չեղարկում',
        level: 'B1',
        summaryEs: 'Gestiona cambios de vuelo, conexiones perdidas, bonos de comida y reclamaciones.',
        summaryHy: 'Կարգավորիր չվերթի փոփոխությունը, բաց թողնված տրանզիտը և փոխհատուցումը։',
        usefulPhrases: [
          { es: 'Mi vuelo ha sido cancelado, ¿cuándo sale el próximo avión?', hy: 'Իմ թռիչքը չեղարկվել է, ե՞րբ է մեկնում հաջորդ ինքնաթիռը։' },
          { es: 'Voy a perder mi conexión, ¿pueden reubicarme en otro vuelo?', hy: 'Բաց եմ թողնելու հաջորդ թռիչքս, կարո՞ղ եք ինձ տեղափոխել այլ չվերթ։' },
        ],
        dialogue: [
          { speaker: 'Viajero', role: 'B', es: 'Disculpe, el vuelo IB302 aparece cancelado en la pantalla. ¿Qué podemos hacer?', hy: 'Ներեցեք, IB302 չվերթը էկրանին չեղարկված է ցույց տալիս։ Ի՞նչ կարող ենք անել։' },
          { speaker: 'Agente', role: 'A', es: 'Lo sentimos mucho. Podemos reubicarle en el vuelo de las nueve o en el de mañana con hotel incluido.', hy: 'Շատ ենք ցավում։ Կարող ենք տեղափոխել ժամը իննի չվերթին կամ վաղվանին՝ ներառյալ հյուրանոցը։' },
          { speaker: 'Viajero', role: 'B', es: 'Prefiero el de las nueve, por favor. ¿Nos entregan un vale para cenar mientras esperamos?', hy: 'Նախընտրում եմ ժամը իննինը, խնդրում եմ։ Սպասելու ընթացքում ընթրիքի կտրոն տալի՞ս եք։' },
          { speaker: 'Agente', role: 'A', es: 'Sí, aquí tiene su nueva tarjeta de embarque y un bono para los restaurantes de la terminal.', hy: 'Այո, ահա ձեր նոր նստեցման կտրոնը և տերմինալի ռեստորանների վաուչերը։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Su vuelo tiene un retraso de tres horas por mal tiempo.',
            partnerLineHy: 'Ձեր չվերթը վատ եղանակի պատճառով երեք ժամով ուշանում է։',
            choices: [
              { es: 'Entiendo. ¿Me afectará a mi vuelo de conexión y dónde puedo presentar una consulta?', hy: 'Հասկանում եմ։ Դա կազդի՞ իմ հաջորդ տրանզիտային թռիչքի վրա։', isBest: true, feedbackEs: '¡Muy sereno y eficaz!', feedbackHy: 'Շատ հանգիստ և արդյունավետ պատասխան։' },
              { es: 'Quiero pedir la cuenta del restaurante.', hy: 'Ուզում եմ ռեստորանի հաշիվը խնդրել։', isBest: false, feedbackEs: 'Pregunta por tu conexión o alternativas de vuelo.', feedbackHy: 'Հարցրու քո չվերթի կամ այլընտրանքի մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa «reubicar a un pasajero»?',
            promptHy: 'Ի՞նչ է նշանակում «reubicar a un pasajero»։',
            options: [
              { es: 'Asignarle plaza en otro vuelo disponible', hy: 'Նրան տեղ հատկացնել այլ հասանելի չվերթում', correct: true },
              { es: 'Venderle una maleta nueva', hy: 'Նրան նոր ճամպրուկ վաճառել', correct: false },
              { es: 'Pedirle un taxi', hy: 'Նրա համար տաքսի կանչել', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Qué haces normalmente para no aburrirte si un vuelo se retrasa?', hy: 'Սովորաբար ի՞նչ ես անում չձանձրանալու համար, երբ թռիչքն ուշանում է։', starterEs: 'Cuando un vuelo se retrasa, aprovecho para...', starterHy: 'Երբ թռիչքն ուշանում է, օգտվում եմ առիթից և...' },
        ],
      },
    ],
  },
  {
    id: 'hotel',
    title: 'Hotel',
    hyTitle: 'Հյուրանոց',
    descriptionEs: 'Reservas, check-in y check-out, recepción y solución de problemas en la habitación.',
    descriptionHy: 'Ամրագրում, գրանցում և դուրսգրում, ընդունարան և սենյակի խնդիրների լուծում։',
    situations: [
      {
        id: 'hot-reserva',
        title: 'Reservar habitación, check-in y check-out',
        hyTitle: 'Սենյակի ամրագրում, գրանցում և դուրսգրում',
        level: 'A1',
        summaryEs: 'Reserva fechas, confirma si incluye desayuno y realiza la entrada y salida.',
        summaryHy: 'Ամրագրիր օրերը, ճշտիր նախաճաշի առկայությունը և ձևակերպիր մուտքն ու ելքը։',
        usefulPhrases: [
          { es: 'Quiero reservar una habitación doble para tres noches.', hy: 'Ուզում եմ երկտեղանոց սենյակ ամրագրել երեք գիշերով։' },
          { es: '¿A qué hora es el desayuno y a qué hora es el check-out?', hy: 'Ժամը քանիսի՞ն է նախաճաշը և ժամը քանիսի՞ն է դուրսգրումը։' },
        ],
        dialogue: [
          { speaker: 'Recepcionista', role: 'A', es: '¡Bienvenidos al Hotel Sol! ¿Tienen reserva?', hy: 'Բարի գալուստ «Սոլ» հյուրանոց։ Ամրագրում ունե՞ք։' },
          { speaker: 'Huésped', role: 'B', es: 'Sí, a nombre de Ani Grigoryan, una habitación doble con desayuno incluido.', hy: 'Այո, Անի Գրիգորյանի անունով՝ երկտեղանոց համար՝ ներառյալ նախաճաշը։' },
          { speaker: 'Recepcionista', role: 'A', es: 'Aquí está su tarjeta llave: planta cuarta, habitación 405. El desayuno es de siete a diez.', hy: 'Ահա ձեր քարտ-բանալին՝ չորրորդ հարկ, 405 համար։ Նախաճաշը 7-ից 10-ն է։' },
          { speaker: 'Huésped', role: 'B', es: 'Muchas gracias. ¿Podríamos dejar las maletas en consigna el último día tras el check-out?', hy: 'Շատ շնորհակալություն։ Վերջին օրը դուրս գալուց հետո կարո՞ղ ենք ճամպրուկները պահեստում թողնել։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Buenos días, ¿desea hacer el check-out ahora?',
            partnerLineHy: 'Բարի լույս, հիմա՞ եք ուզում դուրս գրվել հյուրանոցից։',
            choices: [
              { es: 'Sí, aquí tiene la llave de la 405. ¿Me puede dar la factura?', hy: 'Այո, ահա 405 համարի բանալին։ Կարո՞ղ եք տալ հաշիվ-ապրանքագիրը։', isBest: true, feedbackEs: '¡Perfecto!', feedbackHy: 'Հիանալի է։' },
              { es: 'Necesito comprar un billete de metro.', hy: 'Ինձ մետրոյի տոմս է պետք։', isBest: false, feedbackEs: 'Responde sobre la salida del hotel.', feedbackHy: 'Պատասխանիր հյուրանոցից դուրս գալու մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Dónde dejas tu equipaje unas horas después del check-out?',
            promptHy: 'Որտե՞ղ ես թողնում ճամպրուկդ դուրսգրումից հետո մի քանի ժամով։',
            options: [
              { es: 'En la consigna del hotel', hy: 'Հյուրանոցի պահասենյակում (consigna)', correct: true },
              { es: 'En la cocina', hy: 'Խոհանոցում', correct: false },
              { es: 'En el ascensor', hy: 'Վերելակում', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Qué es lo más importante para ti al elegir un hotel: ubicación, precio o desayuno?', hy: 'Ի՞նչն է քեզ համար ամենակարևորը հյուրանոց ընտրելիս՝ դի՞րքը, գի՞նը, թե՞ նախաճաշը։', starterEs: 'Para mí lo más importante en un hotel es...', starterHy: 'Ինձ համար հյուրանոցում ամենակարևորը...' },
        ],
      },
      {
        id: 'hot-problemas',
        title: 'Resolver problemas en la habitación',
        hyTitle: 'Սենյակում խնդիրներ լուծել',
        level: 'B1',
        summaryEs: 'Comunica incidencias con el aire acondicionado, el wifi, el ruido o las toallas.',
        summaryHy: 'Հաղորդիր օդորակիչի, վայ-ֆայի, աղմուկի կամ սրբիչների հետ կապված խնդիրների մասին։',
        usefulPhrases: [
          { es: 'El aire acondicionado no funciona bien en mi habitación.', hy: 'Իմ սենյակում օդորակիչը լավ չի աշխատում։' },
          { es: 'No llega la señal de wifi y necesito trabajar.', hy: 'Վայ-ֆայի ազդանշանը չի հասնում, իսկ ինձ պետք է աշխատել։' },
          { es: '¿Sería posible cambiar a una habitación más tranquila?', hy: 'Հնարավո՞ր է տեղափոխվել ավելի հանգիստ սենյակ։' },
        ],
        dialogue: [
          { speaker: 'Huésped', role: 'B', es: 'Buenas tardes, llamo desde la habitación 208. No sale agua caliente en la ducha.', hy: 'Բարի օր, զանգում եմ 208 համարից։ Ցնցուղից տաք ջուր չի գալիս։' },
          { speaker: 'Recepcionista', role: 'A', es: 'Cuánto lo siento. Envío al técnico ahora mismo y, si tarda, le cambiamos a una habitación superior.', hy: 'Շատ եմ ցավում։ Անմիջապես մասնագետ եմ ուղարկում, իսկ եթե ձգձգվի, ձեզ կտեղափոխենք ավելի լավ համար։' },
          { speaker: 'Huésped', role: 'B', es: 'Muchas gracias por su rapidez. También necesitábamos dos toallas extra.', hy: 'Շատ շնորհակալություն արագ արձագանքի համար։ Նաև երկու հավելյալ սրբիչ է մեզ պետք։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Recepción, dígame, ¿en qué podemos ayudarle?',
            partnerLineHy: 'Ընդունարանն է, ասեք, ինչո՞վ կարող ենք օգնել։',
            choices: [
              { es: 'Hola, mi tarjeta llave se ha desmagnetizado y no abre la puerta.', hy: 'Բարև ձեզ, իմ քարտ-բանալին չի աշխատում և դուռը չի բացում։', isBest: true, feedbackEs: '¡Excelente vocabulario real!', feedbackHy: 'Հիանալի իրական բառապաշար։' },
              { es: 'Me gustaría pedir una tortilla sin cebolla.', hy: 'Կուզեի պատվիրել տորտիլյա առանց սոխի։', isBest: false, feedbackEs: 'Explica un problema propio de la habitación.', feedbackHy: 'Բացատրիր սենյակին վերաբերող խնդիր։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿A quién llamas si no funciona la calefacción del cuarto?',
            promptHy: 'Ո՞ւմ ես զանգում, եթե սենյակի ջեռուցումը չի աշխատում։',
            options: [
              { es: 'A recepción para que envíen a mantenimiento', hy: 'Ընդունարան՝ որ տեխնիկական մասնագետ ուղարկեն', correct: true },
              { es: 'Al control de pasaportes', hy: 'Անձնագրային ստուգման կետ', correct: false },
              { es: 'Al conductor del autobús', hy: 'Ավտոբուսի վարորդին', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Has tenido alguna vez un imprevisto en un hotel? ¿Cómo lo solucionaste?', hy: 'Երբևէ անսպասելի խնդիր ունեցե՞լ ես հյուրանոցում։ Ինչպե՞ս լուծեցիր։', starterEs: 'Una vez en un hotel pasó que... y en recepción...', starterHy: 'Մի անգամ հյուրանոցում պատահեց, որ..., և ընդունարանում...' },
        ],
      },
    ],
  },
  {
    id: 'transporte',
    title: 'Transporte y ciudad',
    hyTitle: 'Տրանսպորտ և քաղաք',
    descriptionEs: 'Billetes, metro, autobús, tren, taxi y cómo preguntar o dar indicaciones.',
    descriptionHy: 'Տոմսեր, մետրո, ավտոբուս, գնացք, տաքսի և ճանապարհ հարցնելն ու բացատրելը։',
    situations: [
      {
        id: 'trans-billetes',
        title: 'Comprar billetes de metro, autobús y tren',
        hyTitle: 'Մետրոյի, ավտոբուսի և գնացքի տոմս գնել',
        level: 'A1',
        summaryEs: 'Compra billetes sencillos, de ida y vuelta o bonos de diez viajes.',
        summaryHy: 'Գնիր մեկ ուղղության, երկկողմանի տոմս կամ տասը ուղևորության աբոնեմենտ։',
        usefulPhrases: [
          { es: 'Quiero un billete de ida y vuelta a Toledo, por favor.', hy: 'Ուզում եմ գնալ-գալու տոմս դեպի Տոլեդո, խնդրում եմ։' },
          { es: '¿De qué andén sale el tren de las diez y media?', hy: 'Ո՞ր կառամատույցից է մեկնում 10:30-ի գնացքը։' },
          { es: '¿Necesito hacer transbordo para llegar al centro?', hy: 'Կենտրոն հասնելու համար պե՞տք է գիծ փոխել։' },
        ],
        dialogue: [
          { speaker: 'Viajero', role: 'B', es: 'Hola, quiero cargar un abono de diez viajes de metro y autobús.', hy: 'Բարև ձեզ, ուզում եմ լիցքավորել մետրոյի և ավտոբուսի տասը ուղևորության քարտ։' },
          { speaker: 'Taquillero', role: 'A', es: 'Claro, son doce euros con veinte. Sirve tanto para el metro como para el autobús urbano.', hy: 'Իհարկե, տասներկու եվրո և քսան ցենտ է։ Գործում է և՛ մետրոյի, և՛ քաղաքային ավտոբուսի համար։' },
          { speaker: 'Viajero', role: 'B', es: '¿Qué línea debo coger para ir a la Plaza Mayor?', hy: 'Ո՞ր գիծը պետք է նստեմ Պլասա Մայոր գնալու համար։' },
          { speaker: 'Taquillero', role: 'A', es: 'Tome la línea 2 dirección Cuatro Caminos y bájese en Sol, son solo tres paradas.', hy: 'Նստեք 2-րդ գիծը և իջեք «Սոլ» կայարանում, ընդամենը երեք կանգառ է։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Siguiente, por favor. ¿Qué billete necesita?',
            partnerLineHy: 'Հաջորդը, խնդրում եմ։ Ի՞նչ տոմս է ձեզ պետք։',
            choices: [
              { es: 'Un billete de ida y vuelta para el tren rápido de mañana.', hy: 'Վաղվա արագընթաց գնացքի երկկողմանի տոմս։', isBest: true, feedbackEs: '¡Muy claro!', feedbackHy: 'Շատ հստակ է։' },
              { es: 'Una pizza con mucho queso.', hy: 'Շատ պանրով պիցցա։', isBest: false, feedbackEs: 'Estás en la estación comprando billetes.', feedbackHy: 'Դու կայարանում ես՝ տոմս գնելիս։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa «hacer transbordo»?',
            promptHy: 'Ի՞նչ է նշանակում «hacer transbordo»։',
            options: [
              { es: 'Cambiar de una línea de metro o tren a otra', hy: 'Մի գծից տեղափոխվել մյուս գիծ', correct: true },
              { es: 'Bajar la ventanilla del taxi', hy: 'Իջեցնել տաքսու պատուհանը', correct: false },
              { es: 'Pagar la cuenta en efectivo', hy: 'Վճարել հաշիվը կանխիկ', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Qué transporte público prefieres en tu ciudad: metro, autobús o caminar?', hy: 'Քո քաղաքում ո՞ր տրանսպորտն ես նախընտրում՝ մետրո՞, ավտոբո՞ւս, թե՞ ոտքով քայլել։', starterEs: 'En mi día a día prefiero moverme en... porque...', starterHy: 'Առօրյայում նախընտրում եմ տեղաշարժվել..., որովհետև...' },
        ],
      },
      {
        id: 'trans-taxi',
        title: 'Pedir un taxi y conversar con el taxista',
        hyTitle: 'Տաքսի կանչել և շփվել վարորդի հետ',
        level: 'A2',
        summaryEs: 'Indica tu destino, pregunta el tiempo estimado y paga con tarjeta o efectivo.',
        summaryHy: 'Նշիր հասցեդ, հարցրու մոտավոր ժամանակը և վճարիր քարտով կամ կանխիկ։',
        usefulPhrases: [
          { es: 'Buenas tardes, ¿me lleva a la calle Mayor número 25?', hy: 'Բարի օր, կտանե՞ք Մայոր փողոց 25 համար։' },
          { es: '¿Cuánto tardaremos más o menos con este tráfico?', hy: 'Այս երթևեկությամբ մոտավորապես որքա՞ն կտևի։' },
          { es: 'Puede parar aquí mismo en la esquina, gracias.', hy: 'Կարող եք հենց այստեղ անկյունում կանգնել, շնորհակալություն։' },
        ],
        dialogue: [
          { speaker: 'Pasajero', role: 'B', es: '¡Hola! Al aeropuerto, Terminal 4, por favor. Tengo el vuelo a las seis.', hy: 'Բարև ձեզ։ Օդանավակայան, 4-րդ տերմինալ, խնդրում եմ։ Թռիչքս ժամը վեցին է։' },
          { speaker: 'Taxista', role: 'A', es: 'No se preocupe, ahora no hay atasco y llegamos en veinticinco minutos.', hy: 'Մի անհանգստացեք, հիմա խցանում չկա, քսանհինգ րոպեում կհասնենք։' },
          { speaker: 'Pasajero', role: 'B', es: 'Genial. ¿Puedo pagar con tarjeta y pedir recibo?', hy: 'Հրաշալի է։ Կարո՞ղ եմ քարտով վճարել և կտրոն վերցնել։' },
          { speaker: 'Taxista', role: 'A', es: 'Por supuesto, llevo datáfono y le imprimo el recibo al llegar.', hy: 'Իհարկե, տերմինալ ունեմ, հասնելիս կտպեմ կտրոնը։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Buenas tardes, ¿adónde vamos hoy?',
            partnerLineHy: 'Բարի օր, այսօր ո՞ւր ենք գնում։',
            choices: [
              { es: 'Al Museo del Prado, por favor. ¿Sabe si hay mucho tráfico?', hy: 'Պրադո թանգարան, խնդրում եմ։ Գիտե՞ք՝ շա՞տ է երթևեկությունը։', isBest: true, feedbackEs: '¡Estupendo!', feedbackHy: 'Հրաշալի է։' },
              { es: 'Traiga un poco más de sal.', hy: 'Մի քիչ էլ աղ բերեք։', isBest: false, feedbackEs: 'Indica un destino al taxista.', feedbackHy: 'Տաքսու վարորդին ասա ուղղությունը։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué aparato del taxi permite pagar con tarjeta?',
            promptHy: 'Տաքսու ո՞ր սարքով է հնարավոր քարտով վճարել։',
            options: [
              { es: 'El datáfono', hy: 'POS-տերմինալը (datáfono)', correct: true },
              { es: 'El colador', hy: 'Քամիչը', correct: false },
              { es: 'El despertador', hy: 'Զարթուցիչը', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Sueles charlar con los taxistas cuando viajas en taxi?', hy: 'Տաքսիով գնալիս սովորաբար զրուցո՞ւմ ես վարորդների հետ։', starterEs: 'A veces hablo con ellos sobre el tiempo o...', starterHy: 'Երբեմն խոսում եմ նրանց հետ եղանակի կամ...' },
        ],
      },
      {
        id: 'trans-indicaciones',
        title: 'Preguntar y explicar cómo llegar a un lugar',
        hyTitle: 'Ճանապարհ հարցնել և բացատրել մյուսին',
        level: 'A2',
        summaryEs: 'Pide direcciones y aprende a dar instrucciones claras paso a paso.',
        summaryHy: 'Հարցրու ճանապարհը և սովորիր քայլ առ քայլ հստակ բացատրել երթուղին։',
        usefulPhrases: [
          { es: 'Perdone, ¿sabe si hay una farmacia cerca de aquí?', hy: 'Ներեցեք, գիտե՞ք՝ այստեղ մոտակայքում դեղատուն կա՞։' },
          { es: 'Siga todo recto dos manzanas, cruce el semáforo y gire a la izquierda.', hy: 'Գնացեք ուղիղ երկու թաղամաս, անցեք լուսացույցը և թեքվեք ձախ։' },
          { es: 'Está justo enfrente del parque, no tiene pérdida.', hy: 'Ուղիղ այգու դիմացն է, չեք մոլորվի։' },
        ],
        dialogue: [
          { speaker: 'Turista', role: 'B', es: 'Disculpe, ¿me puede indicar cómo llegar a la estación de autobuses?', hy: 'Ներեցեք, կարո՞ղ եք ցույց տալ՝ ինչպես հասնեմ ավտոկայան։' },
          { speaker: 'Vecino', role: 'A', es: 'Sí, claro. Siga esta avenida todo recto hasta la rotonda grande.', hy: 'Այո, իհարկե։ Գնացեք այս պողոտայով ուղիղ մինչև մեծ շրջանաձև խաչմերուկը։' },
          { speaker: 'Vecino', role: 'A', es: 'Allí gire a la derecha y camine cinco minutos; la verá a su izquierda, al lado de un banco.', hy: 'Այնտեղ թեքվեք աջ և քայլեք հինգ րոպե. կտեսնեք ձեր ձախ կողմում՝ բանկի կողքին։' },
          { speaker: 'Turista', role: 'B', es: '¡Qué bien explicado! Muchísimas gracias.', hy: 'Ի՜նչ լավ բացատրեցիք։ Անչափ շնորհակալ եմ։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Perdone, estoy un poco perdido. ¿Dónde está la plaza principal?',
            partnerLineHy: 'Ներեցեք, մի քիչ մոլորվել եմ։ Որտե՞ղ է գլխավոր հրապարակը։',
            choices: [
              { es: 'Muy fácil: siga recto, gire en la segunda calle a la izquierda y está enfrente.', hy: 'Շատ հեշտ է՝ գնացեք ուղիղ, երկրորդ փողոցից թեքվեք ձախ, և ուղիղ դիմացն է։', isBest: true, feedbackEs: '¡Indicaciones clarísimas!', feedbackHy: 'Շատ պարզ ուղղություններ։' },
              { es: 'La tortilla lleva huevos.', hy: 'Տորտիլյայի մեջ ձու կա։', isBest: false, feedbackEs: 'Da una indicación de dirección.', feedbackHy: 'Տուր ուղղության բացատրություն։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa la expresión española «no tiene pérdida»?',
            promptHy: 'Ի՞նչ է նշանակում իսպաներեն «no tiene pérdida» արտահայտությունը։',
            options: [
              { es: 'Es muy fácil de encontrar, no te puedes perder', hy: 'Շատ հեշտ է գտնել, չես կարող մոլորվել', correct: true },
              { es: 'Está cerrado hoy', hy: 'Այսօր փակ է', correct: false },
              { es: 'Es demasiado caro', hy: 'Չափազանց թանկ է', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: 'Explica en español cómo llegar desde tu casa hasta tu lugar favorito de tu ciudad.', hy: 'Իսպաներեն բացատրիր՝ ինչպես քո տնից հասնել քաղաքիդ ամենասիրելի վայրը։', starterEs: 'Al salir de mi casa, giro a la... y sigo recto hasta...', starterHy: 'Տնից դուրս գալիս թեքվում եմ... և գնում ուղիղ մինչև...' },
        ],
      },
    ],
  },
  {
    id: 'tiendas',
    title: 'Supermercado y tiendas',
    hyTitle: 'Սուպերմարկետ և խանութներ',
    descriptionEs: 'Compra de alimentos, diálogo con el vendedor, precios, descuentos, devoluciones y pago.',
    descriptionHy: 'Մթերքների գնում, զրույց վաճառողի հետ, գներ, զեղչեր, վերադարձ և վճարում։',
    situations: [
      {
        id: 'tien-super',
        title: 'Comprar productos en el supermercado',
        hyTitle: 'Մթերքներ գնել սուպերմարկետում',
        level: 'A1',
        summaryEs: 'Pregunta en qué pasillo están los productos, pide cantidades al peso y paga en caja.',
        summaryHy: 'Հարցրու՝ որ բաժնում են ապրանքները, խնդրիր կշռով քանակություն և վճարիր դրամարկղում։',
        usefulPhrases: [
          { es: 'Disculpe, ¿en qué pasillo está el aceite de oliva?', hy: 'Ներեցեք, ո՞ր շարքում է ձիթայուղը։' },
          { es: 'Póngame medio kilo de tomates maduros, por favor.', hy: 'Ինձ կես կիլոգրամ հասած լոլիկ կշռեք, խնդրում եմ։' },
          { es: '¿Necesita bolsa? —No, gracias, traigo mi bolsa de tela.', hy: 'Տոպրակ պե՞տք է։ —Ոչ, շնորհակալություն, իմ կտորե պայուսակն ունեմ։' },
        ],
        dialogue: [
          { speaker: 'Cliente', role: 'B', es: 'Buenos días, ¿dónde puedo encontrar harina y huevos frescos?', hy: 'Բարի լույս, որտե՞ղ կարող եմ գտնել ալյուր և թարմ ձու։' },
          { speaker: 'Empleada', role: 'A', es: 'En el pasillo tres, justo al lado de los lácteos.', hy: 'Երրորդ շարքում՝ ուղիղ կաթնամթերքի կողքին։' },
          { speaker: 'Cliente', role: 'B', es: 'Gracias. ¿Y estos quesos tienen descuento hoy?', hy: 'Շնորհակալություն։ Իսկ այս պանիրները այսօր զեղչ ունե՞ն։' },
          { speaker: 'Empleada', role: 'A', es: 'Sí, la segunda unidad está al cincuenta por ciento.', hy: 'Այո, երկրորդ հատը հիսուն տոկոս զեղչով է։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Hola en frutería, ¿qué le pongo hoy?',
            partnerLineHy: 'Բարև ձեզ մրգի բաժնում, այսօր ի՞նչ կշռեմ ձեզ համար։',
            choices: [
              { es: 'Un kilo de naranjas para zumo y medio kilo de fresas.', hy: 'Մեկ կիլոգրամ հյութի նարինջ և կես կիլոգրամ ելակ։', isBest: true, feedbackEs: '¡Perfecto manejo de cantidades!', feedbackHy: 'Քանակների հրաշալի կիրառում։' },
              { es: 'Quiero hacer el check-out.', hy: 'Ուզում եմ դուրս գրվել հյուրանոցից։', isBest: false, feedbackEs: 'Pide frutas o verduras.', feedbackHy: 'Պատվիրիր մրգեր կամ բանջարեղեն։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Cómo pides 500 gramos de queso en una tienda en España?',
            promptHy: 'Ինչպե՞ս ես Իսպանիայի խանութում խնդրում 500 գրամ պանիր։',
            options: [
              { es: 'Medio kilo de queso, por favor.', hy: 'Կես կիլոգրամ պանիր, խնդրում եմ։', correct: true },
              { es: 'Una docena de metros de queso.', hy: 'Տասներկու մետր պանիր։', correct: false },
              { es: 'Un billete de queso.', hy: 'Պանրի տոմս։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Sueles hacer una lista antes de ir al supermercado o improvisas?', hy: 'Սուպերմարկետ գնալուց առաջ սովորաբար ցուցակ գրո՞ւմ ես, թե՞ տեղում ես ընտրում։', starterEs: 'Normalmente hago una lista porque así...', starterHy: 'Սովորաբար ցուցակ եմ կազմում, որովհետև այդպես...' },
        ],
      },
      {
        id: 'tien-ropa',
        title: 'Hablar con el vendedor, precios, descuentos y devoluciones',
        hyTitle: 'Շփվել վաճառողի հետ, գներ, զեղչեր և ապրանքի վերադարձ',
        level: 'B1',
        summaryEs: 'Pregunta tallas, compara precios en rebajas y tramita un cambio o devolución.',
        summaryHy: 'Հարցրու չափսեր, ճշտիր զեղչերը և ձևակերպիր փոխանակում կամ վերադարձ։',
        usefulPhrases: [
          { es: '¿Me puedo probar esta chaqueta? ¿Dónde están los probadores?', hy: 'Կարո՞ղ եմ փորձել այս բաճկոնը։ Որտե՞ղ են հանդերձարանները։' },
          { es: '¿Cuánto cuesta con el descuento aplicado?', hy: 'Որքա՞ն արժե զեղչը հաշված։' },
          { es: 'Quiero devolver esta camisa porque me queda estrecha; aquí tengo el tique.', hy: 'Ուզում եմ վերադարձնել այս վերնաշապիկը, որովհետև նեղ է. ահա կտրոնը։' },
        ],
        dialogue: [
          { speaker: 'Vendedor', role: 'A', es: '¡Hola! ¿Le puedo ayudar en algo?', hy: 'Բարև ձեզ։ Կարո՞ղ եմ ինչ-որ բանով օգնել։' },
          { speaker: 'Cliente', role: 'B', es: 'Sí, compré este jersey ayer, pero prefiero cambiarlo por una talla L o devolverlo.', hy: 'Այո, երեկ գնեցի այս սվիտերը, բայց կուզեի փոխել L չափսի հետ կամ վերադարձնել։' },
          { speaker: 'Vendedor', role: 'A', es: 'Sin problema, ¿trae el tique? Voy a comprobar si queda la talla L en azul marino.', hy: 'Ոչ մի խնդիր, կտրոնը ձեզ մո՞տ է։ Հիմա կստուգեմ՝ մուգ կապույտ L չափս մնացե՞լ է։' },
          { speaker: 'Cliente', role: 'B', es: 'Sí, aquí está el comprobante. Si no queda en azul, me vale en gris.', hy: 'Այո, ահա կտրոնը։ Եթե կապույտ չլինի, մոխրագույնն էլ կլինի։' },
        ],
        roleplay: [
          {
            partnerLineEs: 'Esta prenda está al treinta por ciento de descuento hoy.',
            partnerLineHy: 'Այս հագուստն այսօր երեսուն տոկոս զեղչով է։',
            choices: [
              { es: '¡Qué bien! ¿Y si no le vale a mi hermano, cuántos días tengo para cambiarla?', hy: 'Ի՜նչ լավ է։ Իսկ եթե եղբորս չլինի, քանի՞ օր ունեմ փոխելու համար։', isBest: true, feedbackEs: '¡Pregunta muy inteligente!', feedbackHy: 'Շատ խելացի հարց։' },
              { es: 'El tren sale del andén cuatro.', hy: 'Գնացքը մեկնում է չորրորդ կառամատույցից։', isBest: false, feedbackEs: 'Pregunta sobre la prenda o el cambio.', feedbackHy: 'Հարցրու հագուստի կամ փոխանակման մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué documento necesitas siempre para hacer una devolución?',
            promptHy: 'Ո՞ր փաստաթուղթն է միշտ անհրաժեշտ ապրանքը վերադարձնելու համար։',
            options: [
              { es: 'El tique o comprobante de compra', hy: 'Գնման կտրոնը (tique / comprobante)', correct: true },
              { es: 'La tarjeta de embarque', hy: 'Ինքնաթիռի նստեցման կտրոնը', correct: false },
              { es: 'El mapa del metro', hy: 'Մետրոյի քարտեզը', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Prefieres comprar ropa en tiendas físicas o por internet? Explica tus razones.', hy: 'Հագուստ գնելիս նախընտրո՞ւմ ես խանութ գնալ, թե՞ օնլայն պատվիրել։ Բացատրիր պատճառները։', starterEs: 'Prefiero comprar... porque me permite...', starterHy: 'Նախընտրում եմ գնել..., որովհետև դա թույլ է տալիս...' },
        ],
      },
    ],
  },
  {
    id: 'vida-cotidiana',
    title: 'Vida cotidiana',
    hyTitle: 'Առօրյա կյանք',
    descriptionEs: 'El día a día, planes de fin de semana, familia, aficiones, viajes, tiempo, trabajo y estudios.',
    descriptionHy: 'Առօրյա օր, հանգստյան օրերի պլաններ, ընտանիք, հոբբիներ, ճամփորդություն, եղանակ, աշխատանք և ուսում։',
    situations: [
      {
        id: 'vida-dia-planes',
        title: 'Cómo fue el día y planes de fin de semana',
        hyTitle: 'Ինչպես անցավ օրը և հանգստյան օրերի պլանները',
        level: 'A2',
        summaryEs: 'Cuenta lo que hiciste hoy y organiza actividades divertidas para el sábado y domingo.',
        summaryHy: 'Պատմիր՝ ինչ արեցիր այսօր, և պլանավորիր շաբաթ-կիրակիի զբաղմունքները։',
        usefulPhrases: [
          { es: 'Hoy he tenido un día bastante intenso, pero productivo.', hy: 'Այսօր բավականին հագեցած, բայց արդյունավետ օր եմ ունեցել։' },
          { es: '¿Qué planes tienes para este fin de semana?', hy: 'Ի՞նչ պլաններ ունես այս հանգստյան օրերի համար։' },
          { es: 'El sábado vamos a hacer una excursión a la montaña.', hy: 'Շաբաթ օրը էքսկուրսիա ենք գնալու լեռներ։' },
        ],
        dialogue: [
          { speaker: 'Lucía', role: 'A', es: '¡Hola! ¿Qué tal te ha ido el día hoy?', hy: 'Բարև։ Ինչպե՞ս անցավ այսօրվա օրդ։' },
          { speaker: 'Aram', role: 'B', es: 'Muy bien, por la mañana estudié español y por la tarde fui al gimnasio con un amigo.', hy: 'Շատ լավ, առավոտյան իսպաներեն սովորեցի, իսկ կեսօրից հետո ընկերոջս հետ գնացի մարզասրահ։' },
          { speaker: 'Lucía', role: 'A', es: '¡Qué energía! ¿Tienes algún plan para el fin de semana?', hy: 'Ի՜նչ եռանդ։ Հանգստյան օրերի համար պլան ունե՞ս։' },
          { speaker: 'Aram', role: 'B', es: 'Sí, el sábado quiero ir al cine y el domingo comeré con mi familia.', hy: 'Այո, շաբաթ օրը ուզում եմ կինո գնալ, իսկ կիրակի ճաշելու եմ ընտանիքիս հետ։' },
        ],
        roleplay: [
          {
            partnerLineEs: '¡Por fin es viernes! ¿Te apetece tomar un café mañana por la tarde?',
            partnerLineHy: 'Վերջապես ուրբաթ է։ Կցանկանա՞ս վաղը ցերեկը մի գավաթ սուրճ խմել։',
            choices: [
              { es: '¡Sí, me encantaría! ¿Quedamos a las cinco en la plaza?', hy: 'Այո՛, մեծ հաճույքով։ Հանդիպե՞նք ժամը հինգին հրապարակում։', isBest: true, feedbackEs: '¡Genial! «Quedar» es el verbo perfecto en España.', feedbackHy: 'Հրաշալի է։ «Quedar» բայը կատարյալ է հանդիպում պայմանավորվելու համար։' },
              { es: 'Necesito facturar mi maleta.', hy: 'Պետք է գրանցեմ ճամպրուկս։', isBest: false, feedbackEs: 'Responde a la invitación de tu amigo.', feedbackHy: 'Պատասխանիր ընկերոջդ հրավերին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa «¿Te apetece ir al cine?»?',
            promptHy: 'Ի՞նչ է նշանակում «¿Te apetece ir al cine?»։',
            options: [
              { es: '¿Tienes ganas de ir al cine?', hy: 'Կինո գնալու ցանկություն ունե՞ս։', correct: true },
              { es: '¿Dónde trabajas?', hy: 'Որտե՞ղ ես աշխատում։', correct: false },
              { es: '¿Cuánto cuesta la entrada?', hy: 'Ինչքա՞ն արժե տոմսը։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: 'Describe cómo sería tu fin de semana ideal de principio a fin.', hy: 'Նկարագրիր՝ ինչպիսին կլիներ քո իդեալական հանգստյան օրը սկզբից մինչև վերջ։', starterEs: 'Mi fin de semana ideal empieza desayunando despacio y luego...', starterHy: 'Իմ իդեալական հանգստյան օրը սկսվում է դանդաղ նախաճաշով, իսկ հետո...' },
        ],
      },
      {
        id: 'vida-familia-hobbies',
        title: 'Familia, amigos, aficiones y deportes',
        hyTitle: 'Ընտանիք, ընկերներ, հոբբիներ և սպորտ',
        level: 'A2',
        summaryEs: 'Presenta a tu familia, describe a tus amigos y habla de tus deportes favoritos.',
        summaryHy: 'Ներկայացրու ընտանիքդ, նկարագրիր ընկերներիդ և խոսիր սիրած մարզաձևերի մասին։',
        usefulPhrases: [
          { es: 'En mi tiempo libre me encanta leer, escuchar música y jugar al fútbol.', hy: 'Ազատ ժամանակ շատ եմ սիրում կարդալ, երաժշտություն լսել և ֆուտբոլ խաղալ։' },
          { es: 'Mi hermana mayor vive cerca y nos vemos todos los domingos.', hy: 'Իմ ավագ քույրը մոտ է ապրում, և ամեն կիրակի հանդիպում ենք։' },
        ],
        dialogue: [
          { speaker: 'Elena', role: 'A', es: '¿Tienes hermanos o eres hijo único?', hy: 'Քույր կամ եղբայր ունե՞ս, թե՞ միակ երեխան ես։' },
          { speaker: 'David', role: 'B', es: 'Tengo un hermano pequeño que juega al baloncesto y una hermana que estudia arquitectura.', hy: 'Ունեմ փոքր եղբայր, ով բասկետբոլ է խաղում, և քույր, ով ճարտարապետություն է սովորում։' },
          { speaker: 'Elena', role: 'A', es: '¡Qué familia tan activa! ¿Y cuál es tu afición favorita?', hy: 'Ի՜նչ ակտիվ ընտանիք է։ Իսկ քո ամենասիրած զբաղմունքը ո՞րն է։' },
          { speaker: 'David', role: 'B', es: 'Me apasiona el senderismo, el fútbol y cocinar platos nuevos con amigos.', hy: 'Շատ եմ սիրում քայլարշավներ, ֆուտբոլ և ընկերների հետ նոր ուտեստներ պատրաստել։' },
        ],
        roleplay: [
          {
            partnerLineEs: '¿Practicas algún deporte durante la semana?',
            partnerLineHy: 'Շաբաթվա ընթացքում որևէ մարզաձևով զբաղվո՞ւմ ես։',
            choices: [
              { es: 'Sí, voy a nadar dos veces por semana y los sábados salgo a correr.', hy: 'Այո, շաբաթը երկու անգամ լողի եմ գնում, իսկ շաբաթ օրերին՝ վազելու։', isBest: true, feedbackEs: '¡Respuesta completísima!', feedbackHy: 'Շատ ամբողջական պատասխան։' },
              { es: 'La cuenta, por favor.', hy: 'Հաշիվը, խնդրում եմ։', isBest: false, feedbackEs: 'Habla de tus deportes o aficiones.', feedbackHy: 'Խոսիր քո սպորտի կամ հոբբիի մասին։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué significa «me apasiona»?',
            promptHy: 'Ի՞նչ է նշանակում «me apasiona»։',
            options: [
              { es: 'Me encanta muchísimo algo', hy: 'Ինչ-որ բան շատ-շատ եմ սիրում', correct: true },
              { es: 'Me aburre mucho', hy: 'Շատ է ձանձրացնում ինձ', correct: false },
              { es: 'No lo entiendo', hy: 'Չեմ հասկանում', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: 'Háblame de un buen amigo tuyo: ¿cómo es y qué os gusta hacer juntos?', hy: 'Պատմիր քո լավ ընկերոջ մասին՝ ինչպիսի՞ն է նա և ի՞նչ եք սիրում միասին անել։', starterEs: 'Mi mejor amigo/a es una persona muy... y juntos solemos...', starterHy: 'Իմ լավագույն ընկերը շատ ... մարդ է, և միասին սովորաբար...' },
        ],
      },
      {
        id: 'vida-viajes-tiempo-trabajo',
        title: 'Viajes, el tiempo, trabajo y estudios',
        hyTitle: 'Ճամփորդություններ, եղանակ, աշխատանք և ուսում',
        level: 'B1',
        summaryEs: 'Charla sobre destinos soñados, el clima de cada estación y tus metas profesionales.',
        summaryHy: 'Զրուցիր երազած երկրների, տարվա եղանակների և մասնագիտական նպատակների մասին։',
        usefulPhrases: [
          { es: 'Hoy hace sol y una temperatura muy agradable, unos veintidós grados.', hy: 'Այսօր արևոտ է և շատ հաճելի ջերմաստիճան՝ մոտ քսաներկու աստիճան։' },
          { es: 'Estoy estudiando español porque quiero viajar y crecer profesionalmente.', hy: 'Իսպաներեն եմ սովորում, որովհետև ուզում եմ ճամփորդել և մասնագիտորեն աճել։' },
        ],
        dialogue: [
          { speaker: 'Sofía', role: 'A', es: '¡Qué buen tiempo hace hoy! ¿Qué estación del año prefieres tú?', hy: 'Ի՜նչ լավ եղանակ է այսօր։ Տարվա ո՞ր եղանակն ես նախընտրում։' },
          { speaker: 'Hayk', role: 'B', es: 'Me encanta la primavera porque no hace demasiado calor y los días son largos.', hy: 'Շատ եմ սիրում գարունը, որովհետև շատ շոգ չէ, և օրերը երկար են։' },
          { speaker: 'Sofía', role: 'A', es: '¿Y a qué te dedicas actualmente? ¿Trabajas o estudias?', hy: 'Իսկ հիմա ինչո՞վ ես զբաղվում։ Աշխատո՞ւմ ես, թե՞ սովորում։' },
          { speaker: 'Hayk', role: 'B', es: 'Trabajo en tecnología y además estudio español para viajar el próximo verano por España.', hy: 'Աշխատում եմ տեխնոլոգիաների ոլորտում և նաև իսպաներեն եմ սովորում՝ հաջորդ ամառ Իսպանիայով ճամփորդելու համար։' },
        ],
        roleplay: [
          {
            partnerLineEs: '¿Qué tiempo suele hacer en tu ciudad en invierno y en verano?',
            partnerLineHy: 'Քո քաղաքում սովորաբար ինչպիսի՞ եղանակ է ձմռանը և ամռանը։',
            choices: [
              { es: 'En invierno hace frío y nieva a veces, pero en verano hace mucho sol y calor.', hy: 'Ձմռանը ցուրտ է և երբեմն ձյուն է գալիս, իսկ ամռանը շատ արևոտ ու շոգ է։', isBest: true, feedbackEs: '¡Excelente uso de «hace frío / calor / sol»!', feedbackHy: '«Hace frío / calor / sol» արտահայտությունների հրաշալի կիրառում։' },
              { es: 'El queso está en el pasillo dos.', hy: 'Պանիրը երկրորդ շարքում է։', isBest: false, feedbackEs: 'Describe el clima de tu ciudad.', feedbackHy: 'Նկարագրիր քո քաղաքի եղանակը։' },
            ],
          },
        ],
        quiz: [
          {
            promptEs: '¿Qué pregunta significa «¿En qué trabajas?»?',
            promptHy: 'Ո՞ր հարցն է նշանակում «Ինչո՞վ ես զբաղվում / որտե՞ղ ես աշխատում»։',
            options: [
              { es: '¿A qué te dedicas?', hy: 'Ինչո՞վ ես զբաղվում։', correct: true },
              { es: '¿Qué hora es?', hy: 'Ժամը քանի՞սն է։', correct: false },
              { es: '¿Qué tiempo hace?', hy: 'Ինչպիսի՞ եղանակ է։', correct: false },
            ],
          },
        ],
        openQuestions: [
          { es: '¿Cuál ha sido el viaje más inolvidable de tu vida y por qué?', hy: 'Ո՞րն է եղել քո կյանքի ամենաանմոռանալի ճամփորդությունը և ինչո՞ւ։', starterEs: 'El viaje que más recuerdo fue cuando visité...', starterHy: 'Ամենահիշարժան ճամփորդությունը այն էր, երբ այցելեցի...' },
          { es: '¿Por qué decidiste estudiar español y qué objetivo quieres lograr este año?', hy: 'Ինչո՞ւ որոշեցիր սովորել իսպաներեն և ի՞նչ նպատակ ես ուզում իրագործել այս տարի։', starterEs: 'Estudio español porque... y este año quiero...', starterHy: 'Իսպաներեն եմ սովորում, որովհետև..., և այս տարի ուզում եմ...' },
        ],
      },
    ],
  },
];
