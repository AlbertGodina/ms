// Base de dades de preguntes: TREBALL, POTÈNCIA I RENDIMENT
// Cada pregunta té "tags": quin concepte es treballa (treball, potència, rendiment...)
// i el tipus de dada o situació. Es considera g = 10 m/s².
const questionsEnergia = [
    {
        id: "energia-001",
        question: "Empenys un carretó de la compra amb una força constant de 40 N en la direcció del moviment durant 25 metres. Quin treball has fet?",
        nivell: "basic",
        options: [
            "65 J",
            "1000 J",
            "1,6 J",
            "100 J"
        ],
        correct: 1,
        tags: ["treball"],
        explanation: "Quan la força és constant i paral·lela al desplaçament, W = F · d = 40 N × 25 m = 1000 J."
    },
    {
        id: "energia-002",
        question: "En aixecar verticalment una caixa 1,2 m has fet un treball de 180 J amb una força constant cap amunt. Quina força has aplicat?",
        nivell: "mitja",
        options: [
            "150 N",
            "216 N",
            "15 N",
            "0,007 N"
        ],
        correct: 0,
        tags: ["treball", "força"],
        explanation: "Aïllem la força de W = F · d: F = W / d = 180 J / 1,2 m = 150 N."
    },
    {
        id: "energia-003",
        question: "Per arrossegar un sac de sorra has fet un treball de 600 J aplicant una força constant de 30 N en la direcció del moviment. Quina distància has recorregut?",
        nivell: "mitja",
        options: [
            "18000 m",
            "0,05 m",
            "20 m",
            "570 m"
        ],
        correct: 2,
        tags: ["treball", "distància"],
        explanation: "Aïllem la distància de W = F · d: d = W / F = 600 J / 30 N = 20 m."
    },
    {
        id: "energia-004",
        question: "Puges una motxilla de 8 kg per l'escala de l'institut: 3 plantes de 3 m cadascuna. Quin treball has fet contra el pes de la motxilla? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "72 J",
            "240 J",
            "720 J",
            "2160 J"
        ],
        correct: 2,
        tags: ["treball", "pes"],
        explanation: "La força és el pes: F = m · g = 8 × 10 = 80 N. L'altura total és 3 × 3 = 9 m. Per tant W = 80 N × 9 m = 720 J."
    },
    {
        id: "energia-005",
        question: "Un motor de grua aixeca un palet amb una força vertical constant de 3000 N fins a 4 m d'altura en 6 s. Quina potència mecànica mitjana desenvolupa?",
        nivell: "avancat",
        options: [
            "500 W",
            "2000 W",
            "12000 W",
            "72000 W"
        ],
        correct: 1,
        tags: ["potència", "treball"],
        explanation: "Primer el treball: W = 3000 N × 4 m = 12000 J. Després la potència: P = W / t = 12000 J / 6 s = 2000 W."
    },
    {
        id: "energia-006",
        question: "Quant de temps triga un motor de 500 W a fer un treball de 15000 J?",
        nivell: "mitja",
        options: [
            "15 s",
            "7 500 000 s",
            "0,033 s",
            "30 s"
        ],
        correct: 3,
        tags: ["potència", "temps"],
        explanation: "Aïllem el temps de P = W / t: t = W / P = 15000 J / 500 W = 30 s."
    },
    {
        id: "energia-007",
        question: "La moto d'un amic té un motor de 36800 W. Quants cavalls de vapor (CV) són? (1 CV = 736 W)",
        nivell: "mitja",
        options: [
            "27 084 800 CV",
            "36,8 CV",
            "0,02 CV",
            "50 CV"
        ],
        correct: 3,
        tags: ["potència", "unitats"],
        explanation: "Per passar de watts a CV dividim entre 736: 36800 W / 736 W/CV = 50 CV."
    },
    {
        id: "energia-008",
        question: "El forn de casa té una potència de 2 kW. Quants watts són?",
        nivell: "basic",
        options: [
            "2 W",
            "20 W",
            "200 W",
            "2000 W"
        ],
        correct: 3,
        tags: ["potència", "unitats"],
        explanation: "El prefix quilo (k) significa mil: 2 kW = 2 × 1000 W = 2000 W."
    },
    {
        id: "energia-009",
        question: "Un motor elèctric absorbeix una potència de 2 kW i té un rendiment del 85 %. Quina potència útil desenvolupa?",
        nivell: "mitja",
        options: [
            "340 W",
            "2353 W",
            "1700 W",
            "170 W"
        ],
        correct: 2,
        tags: ["rendiment", "potència"],
        explanation: "La potència útil és la potència total pel rendiment: P útil = 2000 W × 0,85 = 1700 W."
    },
    {
        id: "energia-010",
        question: "Una cinta transportadora aplica una força de 800 N en la direcció del moviment per desplaçar caixes 20 m en 8 s. El motor absorbeix 2200 W. Quin és el rendiment del conjunt motor-cinta?",
        nivell: "avancat",
        options: [
            "72,7 %",
            "90,9 %",
            "110 %",
            "9,09 %"
        ],
        correct: 1,
        tags: ["rendiment", "treball", "potència"],
        explanation: "Treball útil: 800 N × 20 m = 16000 J. Potència útil: 16000 J / 8 s = 2000 W. Rendiment: 2000 / 2200 × 100 = 90,9 %."
    },
    {
        id: "energia-011",
        question: "Una bombeta incandescent absorbeix una potència elèctrica de 60 W i emet 6 W en forma de llum útil. Quin és el seu rendiment?",
        nivell: "basic",
        options: [
            "90 %",
            "54 %",
            "10 %",
            "1 %"
        ],
        correct: 2,
        tags: ["rendiment", "transformacions d'energia"],
        explanation: "η = P útil / P consumida × 100 = 6/60 × 100 = 10 %. Els altres 54 W es transfereixen principalment en forma no útil per il·luminar."
    },
    {
        id: "energia-012",
        question: "Un motor absorbeix 800 W i té un rendiment del 75 %. Quina potència es perd (principalment en forma de calor)?",
        nivell: "mitja",
        options: [
            "600 W",
            "1067 W",
            "75 W",
            "200 W"
        ],
        correct: 3,
        tags: ["rendiment", "potència", "transformacions d'energia"],
        explanation: "Potència útil = 800 × 0,75 = 600 W. Potència perduda = total − útil = 800 − 600 = 200 W."
    },
    {
        id: "energia-013",
        question: "Un ascensor i la seva càrrega tenen una massa total de 900 kg i pugen 18 m en 24 s a velocitat constant. Sense considerar contrapesos ni altres efectes, quina potència útil cal per elevar-los? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "675 W",
            "6750 W",
            "8000 W",
            "162000 W"
        ],
        correct: 1,
        tags: ["potència", "treball", "pes"],
        explanation: "Pes: 900 × 10 = 9000 N. Treball: 9000 N × 18 m = 162000 J. Potència: 162000 J / 24 s = 6750 W."
    },
    {
        id: "energia-014",
        question: "El motor d'un ascensor absorbeix 8000 W i desenvolupa una potència útil de 6750 W. Quin és el seu rendiment?",
        nivell: "mitja",
        options: [
            "27,1 %",
            "67,5 %",
            "84,4 %",
            "118,5 %"
        ],
        correct: 2,
        tags: ["rendiment", "potència"],
        explanation: "η = 6750/8000 × 100 ≈ 84,4 %. En una conversió energètica, el rendiment no pot superar el 100 % si es comptabilitzen totes les entrades."
    },
    {
        id: "energia-015",
        question: "Una grua i un operari eleven la mateixa càrrega a la mateixa altura; la grua tarda 10 s i l'operari una hora. Què és cert respecte del treball útil contra el pes?",
        nivell: "mitja",
        options: [
            "La grua fa més treball que l'obrer",
            "L'obrer té més potència que la grua",
            "Fan el mateix treball, però la grua té més potència",
            "Fan el mateix treball i tenen la mateixa potència"
        ],
        correct: 2,
        tags: ["treball", "potència", "conceptual"],
        explanation: "El treball útil contra el pes és el mateix: W = m·g·h. Com que la grua triga menys temps, té una potència útil mitjana més gran."
    },
    {
        id: "energia-016",
        question: "En un taller una màquina elevadora puja un cotxe de 1200 kg fins a 180 cm d'altura en 20 s. Quina potència desenvolupa? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "108 W",
            "10800 W",
            "21600 W",
            "1080 W"
        ],
        correct: 3,
        tags: ["potència", "treball", "pes"],
        explanation: "Força: 1200 × 10 = 12000 N. Altura: 180 cm = 1,8 m. Treball: 12000 × 1,8 = 21600 J. Potència: 21600 J / 20 s = 1080 W."
    },
    {
        id: "energia-017",
        question: "Per què el rendiment mecànic d'una màquina real amb fregament és inferior al 100 %?",
        nivell: "basic",
        options: [
            "Perquè el treball útil és més gran que el consumit",
            "Perquè el fregament crea energia",
            "Perquè part de l'energia d'entrada es transforma en energia no útil per a la funció mecànica",
            "Perquè l'energia es destrueix"
        ],
        correct: 2,
        tags: ["rendiment", "transformacions d'energia", "conceptual"],
        explanation: "El fregament transforma part de l'energia mecànica en energia interna de les peces i de l'entorn. L'energia es conserva, però no tota acaba com a treball mecànic útil."
    },
    {
        id: "energia-018",
        question: "Una bomba hidràulica puja 500 kg d'aigua a un dipòsit situat a 6 m d'altura en 10 s. Si el seu motor absorbeix 4000 W, quin és el rendiment? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "75 %",
            "30 %",
            "133 %",
            "60 %"
        ],
        correct: 0,
        tags: ["rendiment", "potència", "treball"],
        explanation: "Pes: 500 × 10 = 5000 N. Treball: 5000 × 6 = 30000 J. Potència útil: 30000 / 10 = 3000 W. Rendiment: 3000 / 4000 × 100 = 75 %."
    },
    // ============================================
    // TRANSFORMACIONS ENERGÈTIQUES
    // ============================================
    {
        id: "energia-019",
        question: "Quina transformació d'energia té lloc en un panell solar fotovoltaic?",
        nivell: "basic",
        options: [
            "Elèctrica a lumínica",
            "Lumínica a elèctrica",
            "Química a elèctrica",
            "Tèrmica a mecànica"
        ],
        correct: 1,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "El panell rep energia de la radiació solar (energia radiant) i transforma una part en energia elèctrica."
    },
    {
        id: "energia-020",
        question: "Mentre es carrega la bateria d'un telèfon mòbil, l'energia elèctrica es transforma principalment en...",
        nivell: "basic",
        options: [
            "Energia lumínica",
            "Energia química",
            "Energia cinètica",
            "Energia nuclear"
        ],
        correct: 1,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "Durant la càrrega s'emmagatzema energia química a la bateria. Quan es descarrega, es transfereix energia elèctrica al circuit. Una part es dissipa en cada procés."
    },
    {
        id: "energia-021",
        question: "Un ciclista frena fins a aturar-se. L'energia cinètica de la bicicleta es transforma sobretot en...",
        nivell: "basic",
        options: [
            "Energia elèctrica",
            "Energia química",
            "Energia interna o tèrmica",
            "Energia potencial"
        ],
        correct: 2,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "Amb frens de fregament, l'energia cinètica es transforma principalment en energia interna de les peces i de l'entorn, que s'escalfen."
    },
    {
        id: "energia-022",
        question: "Quina d'aquestes cadenes representa una central hidroelèctrica?",
        nivell: "basic",
        options: [
            "Química → tèrmica → elèctrica",
            "Radiant → elèctrica → mecànica",
            "Elèctrica → cinètica → potencial",
            "Potencial gravitatòria → mecànica → elèctrica"
        ],
        correct: 3,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "L'aigua embassada té energia potencial gravitatòria; en caure i fluir acciona una turbina i l'alternador transforma energia mecànica en elèctrica."
    },
    {
        id: "energia-023",
        question: "Una pilota cau des d'una taula. Mentre cau, la seva energia potencial es va transformant en...",
        nivell: "basic",
        options: [
            "Energia cinètica",
            "Energia química",
            "Energia elèctrica",
            "Energia lumínica"
        ],
        correct: 0,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "En perdre altura, la pilota perd energia potencial i guanya velocitat, és a dir, energia cinètica."
    },
    {
        id: "energia-024",
        question: "Quina afirmació sobre la conservació de l'energia és correcta?",
        nivell: "basic",
        options: [
            "L'energia es destrueix quan s'usa",
            "L'energia es crea en els aparells elèctrics",
            "L'energia no es crea ni es destrueix: només es transforma",
            "Una part de l'energia desapareix sempre com a pèrdua"
        ],
        correct: 2,
        tags: ["transformacions d'energia", "conceptual"],
        explanation: "L'energia total d'un sistema aïllat es conserva. Pot transformar-se o, en sistemes oberts, transferir-se. L'energia dissipada no desapareix: deixa de ser útil per a la funció que estudiem."
    },
    {
        id: "energia-025",
        question: "Una estufa elèctrica resistiva transforma energia elèctrica en energia tèrmica dins d'una habitació. Quin és, aproximadament, el seu rendiment respecte a l'energia elèctrica que rep?",
        nivell: "basic",
        options: [
            "Gairebé el 100 %",
            "50 %",
            "10 %",
            "0 %"
        ],
        correct: 0,
        tags: ["transformacions d'energia", "rendiment"],
        explanation: "Si considerem útil tota la calor cedida a l'habitació, pràcticament tota l'energia elèctrica que rep l'estufa esdevé energia tèrmica útil. No és el mateix que l'eficiència global de producció d'electricitat."
    },
    // ============================================
    // TREBALL (ampliació)
    // ============================================
    {
        id: "energia-026",
        question: "Un jardiner empeny un carretó amb una força constant de 80 N en la direcció del moviment al llarg de 12 m. Quin treball fa?",
        nivell: "basic",
        options: [
            "92 J",
            "6,7 J",
            "960 J",
            "9600 J"
        ],
        correct: 2,
        tags: ["treball"],
        explanation: "W = F · d = 80 N × 12 m = 960 J."
    },
    {
        id: "energia-027",
        question: "Per arrossegar una caixa 25 m hem fet un treball de 1500 J. Hem aplicat una força constant paral·lela al moviment. Quina força hem aplicat?",
        nivell: "mitja",
        options: [
            "60 N",
            "37 500 N",
            "0,017 N",
            "1475 N"
        ],
        correct: 0,
        tags: ["treball", "força"],
        explanation: "F = W / d = 1500 J / 25 m = 60 N."
    },
    {
        id: "energia-028",
        question: "Un treball de 2400 J s'ha fet aplicant una força constant de 120 N en la direcció del desplaçament. Quina distància s'ha recorregut?",
        nivell: "mitja",
        options: [
            "288 000 m",
            "20 m",
            "0,05 m",
            "2280 m"
        ],
        correct: 1,
        tags: ["treball", "distància"],
        explanation: "d = W / F = 2400 J / 120 N = 20 m."
    },
    {
        id: "energia-029",
        question: "Un operari puja una caixa de 25 kg a una taula d'1,6 m d'altura. Quin treball fa contra el pes? (g = 10 m/s²)",
        nivell: "mitja",
        options: [
            "40 J",
            "4000 J",
            "25 J",
            "400 J"
        ],
        correct: 3,
        tags: ["treball", "pes"],
        explanation: "El pes és 25 · 10 = 250 N. El treball és W = 250 N × 1,6 m = 400 J."
    },
    {
        id: "energia-030",
        question: "Empenys una paret amb molta força, però no es mou. Quin treball mecànic fas sobre la paret?",
        nivell: "basic",
        options: [
            "Zero, perquè no hi ha desplaçament",
            "Molt gran, perquè fas molta força",
            "Depèn del temps que empenyis",
            "Igual a la força en joules"
        ],
        correct: 0,
        tags: ["treball", "conceptual"],
        explanation: "El treball mecànic sobre la paret és zero perquè el desplaçament és zero. Això no significa que el cos no consumeixi energia."
    },
    // ============================================
    // POTÈNCIA (ampliació)
    // ============================================
    {
        id: "energia-031",
        question: "Un motor fa un treball de 9000 J en 30 s. Quina és la seva potència?",
        nivell: "basic",
        options: [
            "270 000 W",
            "9030 W",
            "0,0033 W",
            "300 W"
        ],
        correct: 3,
        tags: ["potència"],
        explanation: "P = W / t = 9000 J / 30 s = 300 W."
    },
    {
        id: "energia-032",
        question: "Un assecador de cabells té una potència de 1800 W. Quants quilowatts (kW) són?",
        nivell: "mitja",
        options: [
            "18 kW",
            "1,8 kW",
            "0,18 kW",
            "1800 kW"
        ],
        correct: 1,
        tags: ["potència", "unitats"],
        explanation: "1 kW són 1000 W, per tant 1800 W = 1800 / 1000 = 1,8 kW."
    },
    {
        id: "energia-033",
        question: "Un motor desenvolupa una potència mecànica constant de 400 W durant 5 minuts. Quin treball realitza?",
        nivell: "mitja",
        options: [
            "2000 J",
            "1200 J",
            "120 000 J",
            "80 J"
        ],
        correct: 2,
        tags: ["potència", "treball", "temps"],
        explanation: "Primer passem el temps a segons: 5 min = 300 s. De P = W / t, W = P · t = 400 W × 300 s = 120 000 J."
    },
    {
        id: "energia-034",
        question: "Una persona de massa 60 kg puja unes escales fins a 4 m d'altura en 8 s. Quina és la potència útil mitjana respecte a l'augment d'energia potencial gravitatòria? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "75 W",
            "4800 W",
            "300 W",
            "2400 W"
        ],
        correct: 2,
        tags: ["potència", "treball", "pes"],
        explanation: "Pes: 60 · 10 = 600 N. Treball: 600 · 4 = 2400 J. Potència: 2400 / 8 = 300 W."
    },
    {
        id: "energia-035",
        question: "Un cotxe té un motor de 90 CV. Quants watts són? (1 CV = 736 W)",
        nivell: "mitja",
        options: [
            "6624 W",
            "66 240 W",
            "0,12 W",
            "90 736 W"
        ],
        correct: 1,
        tags: ["potència", "unitats"],
        explanation: "Multipliquem pels watts de cada CV: 90 × 736 = 66 240 W."
    },
    // ============================================
    // RENDIMENT (ampliació)
    // ============================================
    {
        id: "energia-036",
        question: "Un motor absorbeix 500 W i desenvolupa una potència útil de 400 W. Quin és el seu rendiment?",
        nivell: "basic",
        options: [
            "125 %",
            "20 %",
            "80 %",
            "100 %"
        ],
        correct: 2,
        tags: ["rendiment", "potència"],
        explanation: "η = P útil / P total × 100 = 400 / 500 × 100 = 80 %."
    },
    {
        id: "energia-037",
        question: "Un motor de 3 kW té un rendiment del 60 %. Quina potència útil desenvolupa?",
        nivell: "mitja",
        options: [
            "5000 W",
            "1200 W",
            "180 W",
            "1800 W"
        ],
        correct: 3,
        tags: ["rendiment", "potència", "unitats"],
        explanation: "3 kW = 3000 W. P útil = 3000 × 0,60 = 1800 W."
    },
    {
        id: "energia-038",
        question: "Una bombeta LED té un rendiment més alt que una incandescent. Què vol dir això?",
        nivell: "basic",
        options: [
            "Gasta menys energia elèctrica per donar la mateixa llum",
            "Dona menys llum",
            "Té més potència",
            "No s'escalfa mai"
        ],
        correct: 0,
        tags: ["rendiment", "transformacions d'energia", "conceptual"],
        explanation: "Per produir una quantitat de llum equivalent, una bombeta LED necessita menys potència elèctrica que una incandescent. El resultat concret depèn de les bombetes comparades."
    },
    {
        id: "energia-039",
        question: "Un muntacàrregues puja una càrrega de 150 kg fins a 8 m en 10 s. El seu motor absorbeix 2000 W. Quin és el rendiment? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "75 %",
            "60 %",
            "6 %",
            "166 %"
        ],
        correct: 1,
        tags: ["rendiment", "potència", "treball"],
        explanation: "Pes: 1500 N. Treball útil: 1500 · 8 = 12 000 J. Potència útil: 12 000 / 10 = 1200 W. Rendiment: 1200 / 2000 × 100 = 60 %."
    }
];

