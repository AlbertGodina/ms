// Base de dades de preguntes: MÀQUINES SIMPLES (palanca, pla inclinat, politja)
// Cada pregunta té "tags": el primer és el tema i la resta indiquen què es treballa.
// Model ideal: AM = nombre de trams que sostenen el conjunt mòbil; AM = 2n només en els muntatges amb dos trams sustentadors per politja mòbil.
const questionsMaquines = [
    // ============================================
    // PALANQUES
    // ============================================
    {
        id: "maquines-001",
        question: "Estàs ajudant a casa a moure un moble molt pesat amb una barra de ferro de 2 metres. Si col·loques el punt de suport a 40 cm del moble, quina és la relació entre la força que has de fer tu i el pes del moble?",
        nivell: "mitja",
        options: [
            "Hauràs de fer la meitat de la força del pes del moble",
            "Hauràs de fer només 1/4 de la força del pes del moble",
            "Hauràs de fer només 1/5 de la força del pes del moble",
            "Hauràs de fer la mateixa força que el pes del moble"
        ],
        correct: 1,
        tags: ["palanca", "avantatge mecànic", "força"],
        explanation: "La palanca té un avantatge mecànic de 4. Si la barra mesura 2 m (200 cm) i el suport està a 40 cm del moble, el teu braç de palanca és 160 cm. L'avantatge mecànic és 160/40 = 4, així que només necessites 1/4 de la força."
    },
    {
        id: "maquines-002",
        question: "Al pati hi ha un balancí de 4 m amb el suport al centre. Un alumne de 50 kg seu a un extrem i un de 40 kg vol equilibrar-lo a l'altre costat. És possible sense moure el primer alumne?",
        nivell: "avancat",
        options: [
            "No: hauria de seure a 2,5 m del suport, fora del balancí",
            "Sí, a 2 m del suport",
            "Sí, a 1,5 m del suport",
            "Sí, a 1,25 m del suport"
        ],
        correct: 0,
        tags: ["palanca", "equilibri"],
        explanation: "En equilibri, 500 N × 2 m = 400 N × d; d = 2,5 m. Però cada braç del balancí només mesura 2 m. No és possible amb el primer alumne a l'extrem."
    },
    {
        id: "maquines-003",
        question: "Vols obrir la tapa d'una llauna de pintura utilitzant un tornavís com a palanca. Si la tapa ofereix una resistència de 80 N i el tornavís fa un avantatge mecànic de 8, quina força mínima hauràs de fer?",
        nivell: "basic",
        options: [
            "640 N",
            "80 N",
            "40 N",
            "10 N"
        ],
        correct: 3,
        tags: ["palanca", "avantatge mecànic", "força"],
        explanation: "L'avantatge mecànic de 8 significa que divideixes la força necessària entre 8: 80 N / 8 = 10 N. Per això les palanques ens faciliten tant la feina!"
    },
    {
        id: "maquines-004",
        question: "Utilitzes un martell d'orelles com a palanca per treure un clau. El clau ofereix una resistència de 200 N a 2 cm del suport. Apliques la força a 30 cm del suport. Quina força necessites?",
        nivell: "mitja",
        options: [
            "200 N",
            "100 N",
            "20 N",
            "13,3 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Equilibri de moments: F × 30 cm = 200 N × 2 cm. F = 400/30 ≈ 13,3 N."
    },
    {
        id: "maquines-005",
        question: "Al parc hi ha un balancí desigual: un braç mesura 3 m des del suport i l'altre 2 m. Si al costat llarg seu un nen de 30 kg, quina massa ha de tenir el nen del braç curt per equilibrar-lo?",
        nivell: "mitja",
        options: [
            "20 kg",
            "30 kg",
            "45 kg",
            "60 kg"
        ],
        correct: 2,
        tags: ["palanca", "equilibri"],
        explanation: "Equilibri: 300 N × 3 m = (m × 10 N/kg) × 2 m. m = 45 kg. La massa del nen del braç curt ha de ser més gran."
    },
    {
        id: "maquines-006",
        question: "Estàs obrint una ampolla amb un obrebotelles. Si fas una força de 20 N a 12 cm del punt de suport i la tapa està a 1,5 cm del suport, quina força s'aplica sobre la tapa?",
        nivell: "mitja",
        options: [
            "160 N",
            "120 N",
            "80 N",
            "40 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "Aplicant l'equilibri: 20 N × 12 cm = Força × 1,5 cm. Força = 240 / 1,5 = 160 N. Per això és tan fàcil obrir ampolles amb un obrebotelles!"
    },
    {
        id: "maquines-007",
        question: "Vols aixecar una pedra de 150 kg amb una barra de 3 metres. Si col·loques el suport a 50 cm de la pedra, quina força mínima hauràs de fer? (Considera g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "1500 N",
            "750 N",
            "600 N",
            "300 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Pes de la pedra = 150 kg × 10 m/s² = 1500 N. El teu braç és 250 cm i el de la pedra 50 cm. Avantatge mecànic = 250/50 = 5. Força necessària = 1500 N / 5 = 300 N."
    },
    {
        id: "maquines-008",
        question: "Al taller esteu construint un trencanous. El braç de força mesura 25 cm i el braç de resistència 5 cm. Quin avantatge mecànic ideal té aquesta eina?",
        nivell: "basic",
        options: [
            "20",
            "10",
            "5",
            "2,5"
        ],
        correct: 2,
        tags: ["palanca", "avantatge mecànic"],
        explanation: "L'avantatge mecànic és la relació entre els braços de palanca: 25 cm / 5 cm = 5. Això vol dir que pots aplicar 5 vegades més força a la nou!"
    },
    {
        id: "maquines-009",
        question: "Vols extreure una estaca clavada a terra amb una barra de 1,5 m. La resistència a vèncer és a 10 cm del suport i apliques la força a l'altre extrem. Quina fracció de la resistència has de fer?",
        nivell: "avancat",
        options: [
            "La mateixa força",
            "1/7 de la força",
            "1/14 de la força",
            "1/15 de la força"
        ],
        correct: 2,
        tags: ["palanca", "força"],
        explanation: "El teu braç de palanca és 150 - 10 = 140 cm. El braç de resistència és 10 cm. Avantatge mecànic = 140/10 = 14. Només necessites fer 1/14 de la força!"
    },
    {
        id: "maquines-010",
        question: "En un braç d'unes alicates, la resistència és de 60 N a 1 cm del pivot i apliques la força a 15 cm del pivot. Quina força has de fer?",
        nivell: "basic",
        options: [
            "60 N",
            "30 N",
            "10 N",
            "4 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Equilibri de moments d'un braç: F × 15 cm = 60 N × 1 cm. F = 4 N."
    },
    {
        id: "maquines-011",
        question: "Amb una barra de palanca, el braç de força mesura 80 cm i el de resistència 5 cm. Si apliques 100 N perpendicularment a la barra, quina resistència pots equilibrar?",
        nivell: "mitja",
        options: [
            "1600 N",
            "800 N",
            "400 N",
            "200 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "F × dF = R × dR. R = 100 N × 80 cm / 5 cm = 1600 N. L'avantatge mecànic ideal és 16."
    },
    {
        id: "maquines-012",
        question: "En una romana ideal, la mercaderia està a 10 cm del pivot i una massa d'1 kg es col·loca a 50 cm. Quina massa té la mercaderia quan hi ha equilibri?",
        nivell: "mitja",
        options: [
            "10 kg",
            "5 kg",
            "2 kg",
            "0,5 kg"
        ],
        correct: 1,
        tags: ["palanca", "equilibri"],
        explanation: "Els moments dels pesos s'igualen: (m × g) × 10 cm = (1 kg × g) × 50 cm. Podem cancel·lar g; m = 5 kg."
    },
    // ============================================
    // PLANS INCLINATS
    // ============================================
    {
        id: "maquines-013",
        question: "Has de pujar la teva bici al garatge que està 2 metres per sobre del carrer. Si utilitzes una rampa de 8 metres de llarg, quina proporció de la força necessites comparada amb aixecar-la verticalment? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "El triple de la força",
            "El doble de la força",
            "La meitat de la força",
            "Un quart de la força"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "En un pla inclinat, la força necessària es redueix en proporció a l'altura dividida per la longitud: 2/8 = 1/4. Així que només necessites un quart de la força!"
    },
    {
        id: "maquines-014",
        question: "Estàs ajudant a carregar caixes al camió de la mudança. La plataforma està a 1,5 m d'altura i utilitzes una rampa de 6 m. Si cada caixa pesa 400 N, quina força mínima has de fer per pujar-la? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "400 N",
            "200 N",
            "100 N",
            "50 N"
        ],
        correct: 2,
        tags: ["pla inclinat", "força"],
        explanation: "La força es calcula amb: F = Pes × (altura/longitud) = 400 N × (1,5/6) = 400 N × 0,25 = 100 N. El pla inclinat redueix la força a una quarta part!"
    },
    {
        id: "maquines-015",
        question: "Al skatepark, hi ha una rampa per pujar a una plataforma d'1 metre d'altura. Si vols que la força necessària sigui només la meitat del teu pes, quant hauria de mesurar la rampa? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "mitja",
        options: [
            "1 metre",
            "2 metres",
            "3 metres",
            "4 metres"
        ],
        correct: 1,
        tags: ["pla inclinat", "longitud de la rampa"],
        explanation: "Si vols que la força sigui la meitat, la rampa ha de tenir el doble de longitud que l'altura: 1 m × 2 = 2 m. És la relació directa del pla inclinat!"
    },
    {
        id: "maquines-016",
        question: "Vols pujar un bidó d'aigua de 250 N a la part posterior d'una furgoneta que està a 80 cm d'altura. Si utilitzes una rampa de 3,2 metres, quina força hauràs de fer? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "mitja",
        options: [
            "250 N",
            "125 N",
            "62,5 N",
            "31,25 N"
        ],
        correct: 2,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 250 N × (0,8 m / 3,2 m) = 250 N × 0,25 = 62,5 N. La rampa divideix la força per 4!"
    },
    {
        id: "maquines-017",
        question: "Una caixa de material de 300 N es puja per una rampa recta de 12 m de longitud que salva 3 m d'alçada. Quina força paral·lela a la rampa cal aplicar?",
        nivell: "basic",
        options: [
            "300 N",
            "150 N",
            "100 N",
            "75 N"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "F = R × h / L = 300 N × 3 m / 12 m = 75 N."
    },
    {
        id: "maquines-018",
        question: "Estàs portant la teva maleta (200 N) per una rampa de l'estació que puja 2 metres en una distància de 10 metres. Quina força paral·lela a la rampa has de fer? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "200 N",
            "100 N",
            "50 N",
            "40 N"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 200 N × (2 m / 10 m) = 200 N × 0,2 = 40 N. El pla inclinat divideix la força per 5!"
    },
    {
        id: "maquines-019",
        question: "Al camp de futbol necessiten pujar el cotxe de tall de gespa (600 N) a un remolc d'1 metre d'altura. Volen que la força sigui de només 150 N. Quant ha de mesurar la rampa? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "mitja",
        options: [
            "2 metres",
            "3 metres",
            "4 metres",
            "6 metres"
        ],
        correct: 2,
        tags: ["pla inclinat", "longitud de la rampa"],
        explanation: "Si Força = Pes × (h/L), llavors 150 N = 600 N × (1/L). Resolent: L = 600/150 = 4 metres. Necessiten una rampa de 4 metres!"
    },
    {
        id: "maquines-020",
        question: "Vols pujar un piano de 800 N a 6 m d'altura per una rampa de pendent constant i 24 m de longitud. Quina força paral·lela a la rampa necessites?",
        nivell: "basic",
        options: [
            "400 N",
            "300 N",
            "200 N",
            "100 N"
        ],
        correct: 2,
        tags: ["pla inclinat", "força"],
        explanation: "F = R × h / L = 800 N × 6/24 = 200 N. Suposem un pla ideal de pendent constant."
    },
    {
        id: "maquines-021",
        question: "Al port hi ha una rampa per pujar mercaderies als vaixells. Si la rampa mesura 15 metres i puja 3 metres, quin és l'avantatge mecànic d'aquesta rampa? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "20",
            "10",
            "5",
            "3"
        ],
        correct: 2,
        tags: ["pla inclinat", "avantatge mecànic"],
        explanation: "L'avantatge mecànic d'un pla inclinat és la longitud dividida per l'altura: 15 m / 3 m = 5. Això significa que la força es divideix per 5!"
    },
    {
        id: "maquines-022",
        question: "Portes una nevera portàtil de 120 N per una rampa d'accés a la platja. La rampa baixa 1,5 metres en 9 metres de recorregut. Quina força necessites per frenar-la i que no baixi massa ràpid? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "mitja",
        options: [
            "120 N",
            "60 N",
            "30 N",
            "20 N"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 120 N × (1,5 m / 9 m) = 120 N × 1/6 = 20 N. Aquesta és la component del pes que 'empeny' cap a baix!"
    },
    {
        id: "maquines-023",
        question: "En una muntanya russa, la primera pujada és una rampa de pendent constant que salva 30 m d'altura en 50 m de recorregut. Si el vagó pesa 5000 N, quina força paral·lela al pla cal per pujar-lo?",
        nivell: "mitja",
        options: [
            "5000 N",
            "3000 N",
            "2000 N",
            "1000 N"
        ],
        correct: 1,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 5000 N × (30 m / 50 m) = 5000 N × 0,6 = 3000 N. El pla inclinat redueix la força però no tant com pensàvem!"
    },
    {
        id: "maquines-024",
        question: "Una rampa recta salva 20 cm d'altura i mesura 25 cm al llarg del pendent. Quina fracció del pes cal aplicar paral·lelament a la rampa?",
        nivell: "basic",
        options: [
            "1/2 del pes",
            "4/5 del pes",
            "3/4 del pes",
            "5/4 del pes"
        ],
        correct: 1,
        tags: ["pla inclinat", "força"],
        explanation: "F/R = h/L = 20/25 = 4/5. La força ideal és el 80 % del pes."
    },
    // ============================================
    // POLITGES I POLISPASTS
    // ============================================
    {
        id: "maquines-025",
        question: "Al gimnàs de l'escola vols pujar un sac de boxa de 300 N utilitzant un sistema de politges. Si utilitzes 3 politges mòbils, quina força hauràs de fer? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "mitja",
        options: [
            "300 N",
            "150 N",
            "100 N",
            "50 N"
        ],
        correct: 3,
        tags: ["politja", "força"],
        explanation: "Amb 3 politges mòbils, tens 6 trams de corda suportant el pes (el doble del nombre de politges mòbils). La força es divideix: 300 N / 6 = 50 N."
    },
    {
        id: "maquines-026",
        question: "Estàs muntant l'escenografia d'una obra de teatre i necessites aixecar un teló de 800 N. Utilitzes un polispast amb 2 politges mòbils. Quanta corda hauràs d'estirar per pujar el teló 5 metres? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "mitja",
        options: [
            "5 metres",
            "10 metres",
            "15 metres",
            "20 metres"
        ],
        correct: 3,
        tags: ["politja", "corda"],
        explanation: "Amb 2 politges mòbils tens 4 trams de corda. Has d'estirar 4 vegades més corda que l'altura que vols pujar: 5 m × 4 = 20 m. Redueix la força però augmenta la distància!"
    },
    {
        id: "maquines-027",
        question: "En un polispast amb dos trams de corda sustentadors per cada politja mòbil, vols aixecar una càrrega de 600 N. La força màxima disponible és de 100 N. Quantes politges mòbils necessites com a mínim?",
        nivell: "avancat",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "5 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Cal que 600 N / (2n) ≤ 100 N. Per tant, 2n ≥ 6 i n ≥ 3: tres politges mòbils."
    },
    {
        id: "maquines-028",
        question: "Al taller de tecnologia esteu construint un muntacàrregues amb politges. Si voleu aixecar una càrrega de 1200 N i teniu disponible una força de 200 N, quantes politges mòbils com a mínim necessiteu? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "avancat",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "6 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Necessitem 1200/200 = 6 trams de corda per suportar el pes. Amb 3 politges mòbils tenim 6 trams de corda (el doble del nombre de politges mòbils)."
    },
    {
        id: "maquines-029",
        question: "Utilitzes una politja fixa per pujar un cubell d'aigua de 50 N. Quina força has de fer?",
        nivell: "basic",
        options: [
            "100 N",
            "50 N",
            "25 N",
            "10 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "En el model ideal, una politja fixa no redueix la força, sinó que permet canviar-ne el sentit. Així que has de fer els mateixos 50 N, però cap avall en lloc de cap amunt."
    },
    {
        id: "maquines-030",
        question: "Al port utilitzen un polispast ideal amb quatre trams de corda que sostenen el conjunt mòbil. Si la càrrega pesa 2000 N, quina força cal aplicar?",
        nivell: "basic",
        options: [
            "2000 N",
            "1000 N",
            "500 N",
            "400 N"
        ],
        correct: 2,
        tags: ["politja", "força"],
        explanation: "Cada tram sustentador aporta la mateixa tensió. F = 2000 N / 4 = 500 N."
    },
    {
        id: "maquines-031",
        question: "Vols penjar una planta del sostre amb un polispast de 4 politges mòbils. Si la planta pesa 160 N, quina força has de fer per mantenir-la suspesa? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "mitja",
        options: [
            "160 N",
            "80 N",
            "40 N",
            "20 N"
        ],
        correct: 3,
        tags: ["politja", "força"],
        explanation: "Amb 4 politges mòbils tens 8 trams de corda: 160 N / 8 = 20 N. El sistema multiplica la teva força per 8!"
    },
    {
        id: "maquines-032",
        question: "Al bosc hi ha un sistema de politges per pujar el menjar als esportistes que fan tirolina. Amb 2 politges mòbils, si pugen un paquet de 240 N a 10 metres d'altura, quanta corda s'ha estirat? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "mitja",
        options: [
            "10 metres",
            "20 metres",
            "30 metres",
            "40 metres"
        ],
        correct: 3,
        tags: ["politja", "corda"],
        explanation: "Amb 2 politges mòbils hi ha 4 trams de corda. Cal estirar 4 × 10 m = 40 metres de corda!"
    },
    {
        id: "maquines-033",
        question: "Estàs ajudant a muntar una carpa per a una festa. Utilitzeu un polispast amb 1 politja mòbil per tensar la lona que ofereix una resistència de 400 N. Quina força heu de fer? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "basic",
        options: [
            "400 N",
            "200 N",
            "100 N",
            "50 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "Amb 1 politja mòbil tens 2 trams de corda suportant la càrrega: 400 N / 2 = 200 N. La politja mòbil divideix la força per 2!"
    },
    {
        id: "maquines-034",
        question: "En una màquina de gimnàs aixeques una càrrega de 300 N aplicant 150 N. En un muntatge convencional amb dos trams sustentadors per politja mòbil, quin sistema correspon a aquest avantatge ideal?",
        nivell: "mitja",
        options: [
            "2 politges fixes",
            "1 politja mòbil",
            "2 politges mòbils",
            "Cap politja (directe)"
        ],
        correct: 1,
        tags: ["politja", "avantatge mecànic"],
        explanation: "AM = R/F = 300/150 = 2. En aquest muntatge correspon a una politja mòbil amb dos trams sustentadors."
    },
    {
        id: "maquines-035",
        question: "Vols pujar el teu monopatí elèctric (100 N) a un arbre amb un polispast. Si fas servir 2 politges mòbils i vols pujar-lo 4 metres, quanta corda hauràs d'estirar i quina força faràs? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "avancat",
        options: [
            "16 m de corda i 25 N de força",
            "8 m de corda i 50 N de força",
            "8 m de corda i 25 N de força",
            "16 m de corda i 50 N de força"
        ],
        correct: 0,
        tags: ["politja", "corda", "força"],
        explanation: "Amb 2 politges mòbils tens 4 trams de corda. Força: 100 N / 4 = 25 N. Corda: 4 × 4 m = 16 metres!"
    },
    {
        id: "maquines-036",
        question: "Al parc d'aventura necessiten pujar material (900 N) amb un sistema de politges. Si disposen d'una força màxima de 150 N, com a mínim quantes politges mòbils necessiten? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "avancat",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "5 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Necessiten: 900 N / 150 N = 6 trams de corda. Amb 3 politges mòbils obtenen 6 trams de corda (el doble de 3)."
    },
    {
        id: "maquines-037",
        question: "Al cim d'una muntanya hi ha un refugi. Utilitzen politges per pujar subministraments. Amb 5 politges mòbils poden pujar una càrrega de 2000 N. Quina força fan? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "basic",
        options: [
            "400 N",
            "200 N",
            "100 N",
            "50 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "5 politges mòbils donen 10 trams de corda: 2000 N / 10 = 200 N. Impressionant com es redueix la força!"
    },
    {
        id: "maquines-038",
        question: "En un model ideal de politja mòbil amb dos trams sustentadors, una caixa pesa 500 N. Quina força cal aplicar per mantenir-la en equilibri?",
        nivell: "basic",
        options: [
            "500 N",
            "250 N",
            "125 N",
            "100 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "La càrrega es reparteix entre dos trams de corda de la mateixa tensió. F = 500 N / 2 = 250 N."
    },
    // ============================================
    // COMBINACIONS I CASOS PRÀCTICS
    // ============================================
    {
        id: "maquines-039",
        question: "En un braç d'unes tisores, fas 60 N a 8 cm del pivot. El cartró és a 2 cm del pivot. Quina força transmet aquesta fulla al cartró segons el model ideal?",
        nivell: "mitja",
        options: [
            "240 N",
            "120 N",
            "60 N",
            "30 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "En un braç, F × 8 cm = R × 2 cm. R = 240 N. Les tisores són una doble palanca."
    },
    {
        id: "maquines-040",
        question: "Al gimnàs utilitzes una màquina de politges. Si aixeques una càrrega de 40 kg (400 N) aplicant una força de 200 N, quin avantatge mecànic té aquesta màquina?",
        nivell: "basic",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correct: 0,
        tags: ["politja", "avantatge mecànic"],
        explanation: "Avantatge mecànic = Resistència / Esforç = 400 N / 200 N = 2. Això vol dir que la màquina et facilita la feina dividint la força per 2."
    },
    {
        id: "maquines-041",
        question: "Utilitzes un carro de mà per transportar 60 kg de sorra. La càrrega està a 30 cm de la roda (punt de suport) i tu aguantes les nanses a 1,5 metres de la roda. Quina força fas? (g = 10 m/s²)",
        nivell: "avancat",
        options: [
            "600 N",
            "300 N",
            "120 N",
            "60 N"
        ],
        correct: 2,
        tags: ["palanca", "força"],
        explanation: "Pes = 60 kg × 10 = 600 N. Amb la palanca: F × 1,5 m = 600 N × 0,3 m. F = 180 / 1,5 = 120 N. El carro divideix la força per 5!"
    },
    {
        id: "maquines-042",
        question: "En una balança de braços desiguals, hi ha 2 kg de pomes a 20 cm del suport. Quina massa cal posar a l'altre costat a 40 cm del suport per equilibrar-la?",
        nivell: "mitja",
        options: [
            "4 kg",
            "2 kg",
            "1 kg",
            "0,5 kg"
        ],
        correct: 2,
        tags: ["palanca", "equilibri"],
        explanation: "Igualem moments dels pesos: 20 N × 20 cm = (m × 10 N/kg) × 40 cm. m = 1 kg."
    },
    {
        id: "maquines-043",
        question: "Utilitzes una eina de jardineria amb forma de palanca per treure males herbes. Si la resistència de l'arrel és 120 N a 5 cm del pivot i tu fas força a 40 cm del pivot, quina força necessites?",
        nivell: "basic",
        options: [
            "120 N",
            "60 N",
            "30 N",
            "15 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Equilibri de moments: F × 40 = 120 × 5. F = 600 / 40 = 15 N. L'eina multiplica la teva força per 8!"
    },
    // ============================================
    // PALANQUES (ampliació): graus i càlculs
    // ============================================
    {
        id: "maquines-044",
        question: "En quin tipus de palanca es troba el punt de suport entre la força aplicada i la resistència (la càrrega)?",
        nivell: "basic",
        options: [
            "Palanca de 1r grau",
            "Palanca de 2n grau",
            "Palanca de 3r grau",
            "En totes les palanques"
        ],
        correct: 0,
        tags: ["palanca", "grau", "conceptual"],
        explanation: "En la palanca de 1r grau el suport és entre la força i la càrrega (balancí, tisores, balança). En la de 2n la càrrega és entre el suport i la força, i en la de 3r la força és entre el suport i la càrrega."
    },
    {
        id: "maquines-045",
        question: "El carretó de mà (el de la construcció, amb una roda al davant) és una palanca de...",
        nivell: "basic",
        options: [
            "1r grau",
            "2n grau",
            "3r grau",
            "No és una palanca"
        ],
        correct: 1,
        tags: ["palanca", "grau", "conceptual"],
        explanation: "El suport és l'eix de la roda (a un extrem), la càrrega és al mig i la força s'aplica a les nanses, a l'altre extrem. Això és una palanca de 2n grau."
    },
    {
        id: "maquines-046",
        question: "La canya de pescar és una palanca de...",
        nivell: "basic",
        options: [
            "1r grau",
            "2n grau",
            "3r grau",
            "No és una palanca"
        ],
        correct: 2,
        tags: ["palanca", "grau", "conceptual"],
        explanation: "El suport és la mà de baix (a un extrem), la força s'aplica amb l'altra mà entre el suport i l'extrem, i la càrrega (el peix) és a l'extrem. Això és una palanca de 3r grau."
    },
    {
        id: "maquines-047",
        question: "Quina d'aquestes eines és una palanca de 2n grau?",
        nivell: "basic",
        options: [
            "Les tisores",
            "El trencanous",
            "Les pinces de cuina",
            "El gronxador"
        ],
        correct: 1,
        tags: ["palanca", "grau", "conceptual"],
        explanation: "En el trencanous el suport és a un extrem (frontissa), la nou és al mig i la força s'aplica a l'altre extrem: 2n grau. Les tisores i el balancí són de 1r grau; unes pinces elàstiques amb la força aplicada entre suport i càrrega són de 3r grau."
    },
    {
        id: "maquines-048",
        question: "Una palanca de 3 m té la càrrega de 1200 N a un extrem i el punt de suport a 0,5 m de la càrrega. Quina força cal aplicar a l'altre extrem per equilibrar-la?",
        nivell: "avancat",
        options: [
            "240 N",
            "480 N",
            "600 N",
            "1500 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "El braç de la càrrega és 0,5 m i el de la força, 3 − 0,5 = 2,5 m. Fa · 2,5 = 1200 · 0,5, per tant Fa = 600 / 2,5 = 240 N."
    },
    {
        id: "maquines-049",
        question: "Vols aixecar una càrrega de 900 N amb una força de només 150 N. Si la càrrega és a 0,4 m del punt de suport, a quina distància del suport has d'aplicar la força?",
        nivell: "mitja",
        options: [
            "0,067 m",
            "1,5 m",
            "5,4 m",
            "2,4 m"
        ],
        correct: 3,
        tags: ["palanca", "distància"],
        explanation: "Llei de la palanca: Fa · da = Fr · dr. Per tant da = 900 · 0,4 / 150 = 2,4 m."
    },
    {
        id: "maquines-050",
        question: "Una palanca té un braç de força de 1,8 m i un braç de resistència de 0,3 m. Quin és el seu avantatge mecànic?",
        nivell: "basic",
        options: [
            "0,17",
            "1,5",
            "6",
            "2,1"
        ],
        correct: 2,
        tags: ["palanca", "avantatge mecànic"],
        explanation: "L'avantatge mecànic és la relació entre els braços: AM = da / dr = 1,8 / 0,3 = 6. La força que cal fer és sis vegades menor que la càrrega."
    },
    {
        id: "maquines-051",
        question: "Un balancí de 4 m té el suport al centre. Un nen de 30 kg seu a un extrem. A quina distància del centre s'ha d'asseure un altre nen de 40 kg perquè el balancí quedi en equilibri?",
        nivell: "avancat",
        options: [
            "1,5 m",
            "2 m",
            "2,67 m",
            "1 m"
        ],
        correct: 0,
        tags: ["palanca", "equilibri"],
        explanation: "El primer nen és a 2 m del centre. Equilibri: 300 N · 2 m = 400 N · d. Per tant d = 600 / 400 = 1,5 m."
    },
    // ============================================
    // PLANS INCLINATS (ampliació)
    // ============================================
    {
        id: "maquines-052",
        question: "Una caixa de 400 N es puja per una rampa de 6 m de longitud i 1,5 m d'alçada. Quina força cal fer? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "26,7 N",
            "100 N",
            "300 N",
            "1600 N"
        ],
        correct: 1,
        tags: ["pla inclinat", "força"],
        explanation: "F = P · h / s = 400 · 1,5 / 6 = 100 N."
    },
    {
        id: "maquines-053",
        question: "Cal pujar un moble de 600 N a una furgoneta que té el terra a 90 cm d'altura. L'operari només pot fer una força de 180 N. Quina és la longitud mínima de la rampa? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "avancat",
        options: [
            "0,27 m",
            "1,2 m",
            "6 m",
            "3 m"
        ],
        correct: 3,
        tags: ["pla inclinat", "longitud de la rampa"],
        explanation: "De F = P · h / s s'aïlla s = P · h / F = 600 · 0,9 / 180 = 3 m (recorda passar 90 cm a 0,9 m)."
    },
    {
        id: "maquines-054",
        question: "Una rampa de 8 m de llarg salva un desnivell de 2 m. Quin és el seu avantatge mecànic? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "0,25",
            "4",
            "6",
            "16"
        ],
        correct: 1,
        tags: ["pla inclinat", "avantatge mecànic"],
        explanation: "AM = longitud / alçada = 8 / 2 = 4. La força necessària és quatre vegades menor que el pes."
    },
    {
        id: "maquines-055",
        question: "Si allarguem una rampa mantenint la mateixa alçada, què passa?",
        nivell: "basic",
        options: [
            "La força augmenta i el camí s'escurça",
            "La força no canvia",
            "La força disminueix i el camí s'allarga",
            "La força i el camí disminueixen"
        ],
        correct: 2,
        tags: ["pla inclinat", "conceptual"],
        explanation: "F = P · h / s: si la longitud s augmenta, la força disminueix. Però el camí que cal recórrer és més llarg: la rampa no estalvia treball."
    },
    {
        id: "maquines-056",
        question: "Una persona de 70 kg en una cadira de rodes de 20 kg puja per una rampa de 5 m de llarg i 0,5 m d'alçada. Quina és la força mínima que cal fer? (g = 10 m/s²) Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "avancat",
        options: [
            "900 N",
            "450 N",
            "9 N",
            "90 N"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "La massa total és 90 kg, per tant el pes és 900 N. F = 900 · 0,5 / 5 = 90 N."
    },
    {
        id: "maquines-057",
        question: "Per pujar un bidó de 1500 N s'utilitza una rampa amb un avantatge mecànic de 5. Quina força s'ha d'aplicar? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "7500 N",
            "300 N",
            "1495 N",
            "30 N"
        ],
        correct: 1,
        tags: ["pla inclinat", "força", "avantatge mecànic"],
        explanation: "F = pes / AM = 1500 / 5 = 300 N."
    },
    // ============================================
    // POLITGES I POLISPASTS (ampliació)
    // ============================================
    {
        id: "maquines-058",
        question: "Quina és la funció d'una politja fixa simple?",
        nivell: "basic",
        options: [
            "Multiplicar la força per dos",
            "Canviar el sentit de la força",
            "Reduir el treball necessari",
            "Reduir a la meitat el pes de la càrrega"
        ],
        correct: 1,
        tags: ["politja", "conceptual"],
        explanation: "La politja fixa permet canviar el sentit de la força: estirem cap avall per aixecar la càrrega. En el model ideal, F = R."
    },
    {
        id: "maquines-059",
        question: "Una politja fixa simple aixeca una caixa de 25 kg. Quina força cal fer? (g = 10 m/s²)",
        nivell: "mitja",
        options: [
            "125 N",
            "250 N",
            "25 N",
            "500 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "Amb una politja fixa F = P = 25 · 10 = 250 N."
    },
    {
        id: "maquines-060",
        question: "Un polispast amb una politja fixa i una de mòbil (avantatge mecànic 2) aixeca una càrrega de 800 N. Quina força cal fer?",
        nivell: "basic",
        options: [
            "1600 N",
            "800 N",
            "400 N",
            "200 N"
        ],
        correct: 2,
        tags: ["politja", "força"],
        explanation: "F = P / 2 = 800 / 2 = 400 N."
    },
    {
        id: "maquines-061",
        question: "Un polispast amb 3 politges mòbils (i 3 de fixes) aixeca una càrrega de 1200 N. Quina força cal fer? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "mitja",
        options: [
            "400 N",
            "600 N",
            "200 N",
            "3600 N"
        ],
        correct: 2,
        tags: ["politja", "força"],
        explanation: "Amb 3 politges mòbils l'avantatge mecànic és 2 · 3 = 6. F = 1200 / 6 = 200 N."
    },
    {
        id: "maquines-062",
        question: "Quin és l'avantatge mecànic d'un polispast amb 4 politges mòbils? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "basic",
        options: [
            "4",
            "16",
            "8",
            "2"
        ],
        correct: 2,
        tags: ["politja", "avantatge mecànic"],
        explanation: "Amb n politges mòbils l'avantatge mecànic és 2n = 2 · 4 = 8."
    },
    {
        id: "maquines-063",
        question: "Per pujar una càrrega 3 m amb un polispast d'avantatge mecànic 4, quanta corda s'ha d'estirar?",
        nivell: "basic",
        options: [
            "3 m",
            "12 m",
            "0,75 m",
            "7 m"
        ],
        correct: 1,
        tags: ["politja", "corda"],
        explanation: "La corda que s'estira és l'avantatge mecànic per l'altura: 4 · 3 = 12 m. Es fa menys força, però s'ha d'estirar més corda."
    },
    {
        id: "maquines-064",
        question: "Vols pujar una càrrega de 2400 N fent una força de 300 N. Quantes politges mòbils, com a mínim, ha de tenir el polispast? Considera dos trams sustentadors per cada politja mòbil.",
        nivell: "avancat",
        options: [
            "2",
            "4",
            "8",
            "16"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "AM = 2400 / 300 = 8 = 2n, per tant n = 4 politges mòbils."
    },
    {
        id: "maquines-065",
        question: "Un polispast permet fer la meitat de força. Què passa amb la corda que cal estirar?",
        nivell: "basic",
        options: [
            "Cal estirar la meitat de corda",
            "Cal estirar la mateixa corda",
            "Cal estirar el doble de corda",
            "Cal estirar el triple de corda"
        ],
        correct: 2,
        tags: ["politja", "corda", "conceptual"],
        explanation: "Quan es redueix la força a la meitat, la distància a recórrer es duplica: el treball (força · distància) es manté."
    },
    // ============================================
    // CONCEPTE COMÚ
    // ============================================
    {
        id: "maquines-066",
        question: "Què tenen en comú les màquines simples ideals, siguin palanques, plans inclinats o politges? Suposa un pla ideal de pendent constant, sense fregament.",
        nivell: "basic",
        options: [
            "Sempre redueixen la força necessària",
            "Poden modificar la força, el sentit o el desplaçament, però no estalvien treball",
            "Augmenten l'energia disponible",
            "Sempre tenen avantatge mecànic superior a 1"
        ],
        correct: 1,
        tags: ["palanca", "pla inclinat", "politja", "conceptual"],
        explanation: "En una màquina ideal, el treball d'entrada és igual al treball útil. Una màquina pot reduir força a canvi de més desplaçament, canviar-ne el sentit o augmentar el desplaçament. Amb fregament, el treball d'entrada és més gran."
    }
];

