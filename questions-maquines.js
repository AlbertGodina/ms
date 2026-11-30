// Base de dades de preguntes: MÀQUINES SIMPLES (palanca, pla inclinat, politja)
// Cada pregunta té "tags": el primer és el tema i la resta indiquen què es treballa.
// Convenció de polispasts: amb n politges mòbils l'avantatge mecànic és 2n.
const questionsMaquines = [
    // ============================================
    // PALANQUES
    // ============================================
    {
        question: "Estàs ajudant a casa a moure un moble molt pesat amb una barra de ferro de 2 metres. Si col·loques el punt de suport a 40 cm del moble, quina és la relació entre la força que has de fer tu i el pes del moble?",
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
        question: "Al pati de l'escola hi ha un balancí de 4 metres. Tu peses 50 kg i et sents a un extrem. El teu amic pesa 40 kg. A quina distància del centre s'ha de situar perquè el balancí quedi equilibrat?",
        options: [
            "A 2,5 metres del centre",
            "A 2 metres del centre",
            "A 1,5 metres del centre",
            "A 1,25 metres del centre"
        ],
        correct: 0,
        tags: ["palanca", "equilibri"],
        explanation: "Per a l'equilibri, els moments han de ser iguals: 50 kg × 2 m = 40 kg × d. Resolent: d = 100/40 = 2,5 m. El teu amic ha d'estar més lluny del centre perquè pesa menys."
    },
    {
        question: "Vols obrir la tapa d'una llauna de pintura utilitzant un tornavís com a palanca. Si la tapa ofereix una resistència de 80 N i el tornavís fa un avantatge mecànic de 8, quina força mínima hauràs de fer?",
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
        question: "Utilitzes un llevaneu per treure un clau d'una taula. El clau ofereix una resistència de 200 N i està a 2 cm del punt de suport. Si agafes el llevaneu a 30 cm del punt de suport, quina força has de fer?",
        options: [
            "200 N",
            "100 N",
            "20 N",
            "13,3 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Aplicant l'equilibri de moments: Força × 30 cm = 200 N × 2 cm. Per tant, Força = 400 / 30 = 13,3 N. El llevaneu multiplica la teva força per 15!"
    },
    {
        question: "Al parc hi ha un balancí desigual: un costat mesura 3 m des del centre i l'altre 2 m. Si al costat llarg s'asseu un nen de 30 kg, quin pes ha de tenir l'altre nen per equilibrar el balancí?",
        options: [
            "20 kg",
            "30 kg",
            "45 kg",
            "60 kg"
        ],
        correct: 2,
        tags: ["palanca", "equilibri"],
        explanation: "Per equilibrar: 30 kg × 3 m = Pes × 2 m. Resolent: Pes = 90/2 = 45 kg. El nen del costat curt ha de pesar més per compensar!"
    },
    {
        question: "Estàs obrint una ampolla amb un obrebotelles. Si fas una força de 20 N a 12 cm del punt de suport i la tapa està a 1,5 cm del suport, quina força s'aplica sobre la tapa?",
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
        question: "Vols aixecar una pedra de 150 kg amb una barra de 3 metres. Si col·loques el suport a 50 cm de la pedra, quina força mínima hauràs de fer? (Considera g = 10 m/s²)",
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
        question: "Al taller de tecnologia esteu construint un trencaaigües. Si la nansa està a 25 cm del pivot i la part que trenca les nous a 5 cm, quin avantatge mecànic té aquesta eina?",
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
        question: "Estàs traient una estaca de 50 cm clavada al terra amb una barra de 1,5 m. Si fas palanca suportant la barra a 10 cm de l'estaca, quina part de la força del pes de l'estaca hauràs de fer?",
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
        question: "Utilitzes unes pinces per agafar un granet que ofereix 60 N de resistència. Les pinces tenen el pivot a 1 cm del granet i tu aguantes a 15 cm del pivot. Quina força fas?",
        options: [
            "60 N",
            "30 N",
            "10 N",
            "4 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Equilibri de moments: Força × 15 cm = 60 N × 1 cm. Força = 60/15 = 4 N. Les pinces multipliquen la teva força per 15!"
    },
    {
        question: "Al bosc fas servir una destral per partir llenya. La destral té l'empunyadura a 80 cm del cap que talla. Si fas 100 N de força i el tall està a 5 cm del punt on rota, quina força rep la llenya?",
        options: [
            "1600 N",
            "800 N",
            "400 N",
            "200 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "Moment: 100 N × 80 cm = Força × 5 cm. Força = 8000 / 5 = 1600 N. La destral multiplica la teva força per 16!"
    },
    {
        question: "Al mercat hi ha una romana antiga (balança de braços desiguals) per pesar productes. Si la mercaderia està a 10 cm del pivot i el pes de 1 kg es posa a 50 cm, quanta mercaderia hi ha quan hi ha equilibri?",
        options: [
            "10 kg",
            "5 kg",
            "2 kg",
            "0,5 kg"
        ],
        correct: 1,
        tags: ["palanca", "equilibri"],
        explanation: "Equilibri: Massa × 10 cm = 1 kg × 50 cm. Massa = 50/10 = 5 kg. Aquestes romanes amplificaven els pesos petits!"
    },
    // ============================================
    // PLANS INCLINATS
    // ============================================
    {
        question: "Has de pujar la teva bici al garatge que està 2 metres per sobre del carrer. Si utilitzes una rampa de 8 metres de llarg, quina proporció de la força necessites comparada amb aixecar-la verticalment?",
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
        question: "Estàs ajudant a carregar caixes al camió de la mudança. La plataforma està a 1,5 m d'altura i utilitzes una rampa de 6 m. Si cada caixa pesa 400 N, quina força mínima has de fer per pujar-la?",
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
        question: "Al skatepark, hi ha una rampa per pujar a una plataforma d'1 metre d'altura. Si vols que la força necessària sigui només la meitat del teu pes, quant hauria de mesurar la rampa?",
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
        question: "Vols pujar un bidó d'aigua de 250 N a la part posterior d'una furgoneta que està a 80 cm d'altura. Si utilitzes una rampa de 3,2 metres, quina força hauràs de fer?",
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
        question: "Al parc d'atraccions hi ha un tobogan amb una rampa d'accés. La plataforma està a 3 metres i la rampa mesura 12 metres. Si puges amb el teu germà petit que pesa 300 N, quina força fas?",
        options: [
            "300 N",
            "150 N",
            "100 N",
            "75 N"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 300 N × (3 m / 12 m) = 300 N × 0,25 = 75 N. Gràcies a la rampa, la força és només la quarta part!"
    },
    {
        question: "Estàs portant la teva maleta (200 N) per una rampa de l'estació que puja 2 metres en una distància de 10 metres. Quina força paral·lela a la rampa has de fer?",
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
        question: "Al camp de futbol necessiten pujar el cotxe de tall de gespa (600 N) a un remolc d'1 metre d'altura. Volen que la força sigui de només 150 N. Quant ha de mesurar la rampa?",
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
        question: "Vols pujar un piano de 800 N al segon pis (6 metres) utilitzant una rampa que va en ziga-zaga. Si la rampa total mesura 24 metres, quina força necessites?",
        options: [
            "400 N",
            "300 N",
            "200 N",
            "100 N"
        ],
        correct: 2,
        tags: ["pla inclinat", "força"],
        explanation: "Força = 800 N × (6 m / 24 m) = 800 N × 0,25 = 200 N. Encara que la rampa faci ziga-zaga, el que compta és la longitud total!"
    },
    {
        question: "Al port hi ha una rampa per pujar mercaderies als vaixells. Si la rampa mesura 15 metres i puja 3 metres, quin és l'avantatge mecànic d'aquesta rampa?",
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
        question: "Portes una nevera portàtil de 120 N per una rampa d'accés a la platja. La rampa baixa 1,5 metres en 9 metres de recorregut. Quina força necessites per frenar-la i que no baixi massa ràpid?",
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
        question: "A la montanya rusa, el primer pujador té una inclinació de 30 metres en vertical i 50 metres de recorregut. Si el vagó pesa 5000 N, quina força mínima fa el motor per pujar-lo?",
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
        question: "Puges les escales del bloc (cada graó 20 cm d'altura, 25 cm de llarg). Quant redueix la força cada graó comparat amb pujar verticalment?",
        options: [
            "A la meitat",
            "A 4/5 parts",
            "A 3/4 parts",
            "Gairebé gens (20/25)"
        ],
        correct: 3,
        tags: ["pla inclinat", "força"],
        explanation: "Relació: 20/25 = 0,8. Cada graó només redueix la força a un 80% (força vertical), així que l'avantatge és mínim. Per això cansar tant!"
    },
    // ============================================
    // POLITGES I POLISPASTS
    // ============================================
    {
        question: "Al gimnàs de l'escola vols pujar un sac de boxa de 300 N utilitzant un sistema de politges. Si utilitzes 3 politges mòbils, quina força hauràs de fer?",
        options: [
            "300 N",
            "150 N",
            "100 N",
            "50 N"
        ],
        correct: 3,
        tags: ["politja", "força"],
        explanation: "Amb 3 politges mòbils, tens 6 cables suportant el pes (el doble del nombre de politges mòbils). La força es divideix: 300 N / 6 = 50 N."
    },
    {
        question: "Estàs muntant l'escenografia d'una obra de teatre i necessites aixecar un teló de 800 N. Utilitzes un polispast amb 2 politges mòbils. Quanta corda hauràs d'estirar per pujar el teló 5 metres?",
        options: [
            "5 metres",
            "10 metres",
            "15 metres",
            "20 metres"
        ],
        correct: 3,
        tags: ["politja", "corda"],
        explanation: "Amb 2 politges mòbils tens 4 cables. Has d'estirar 4 vegades més corda que l'altura que vols pujar: 5 m × 4 = 20 m. Redueix la força però augmenta la distància!"
    },
    {
        question: "Vols instal·lar una canasta de bàsquet a casa i necessites aixecar un pes de 600 N. Només pots fer una força màxima de 100 N. Com a mínim, quantes politges mòbils necessites?",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "5 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Necessites que 600 N / força ≤ 100 N. Amb 3 politges mòbils tens 6 cables: 600/6 = 100 N. Just el que necessites!"
    },
    {
        question: "Al taller de tecnologia esteu construint un muntacàrregues amb politges. Si voleu aixecar una càrrega de 1200 N i teniu disponible una força de 200 N, quantes politges mòbils com a mínim necessiteu?",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "6 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Necessitem 1200/200 = 6 cables per suportar el pes. Amb 3 politges mòbils tenim 6 cables (el doble del nombre de politges mòbils)."
    },
    {
        question: "Utilitzes una politja fixa per pujar un cubell d'aigua de 50 N. Quina força has de fer?",
        options: [
            "100 N",
            "50 N",
            "25 N",
            "10 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "Una politja fixa NO redueix la força, només canvia la direcció. Així que has de fer els mateixos 50 N, però cap avall en lloc de cap amunt."
    },
    {
        question: "Al port utilitzen un sistema amb 1 politja fixa i 2 politges mòbils per carregar contenidors. Si un contenidor pesa 2000 N, quina força necessita fer la grua?",
        options: [
            "2000 N",
            "1000 N",
            "500 N",
            "400 N"
        ],
        correct: 2,
        tags: ["politja", "força"],
        explanation: "Les politges fixes no redueixen força. Només les 2 mòbils donen 4 cables suportant el pes: 2000 N / 4 = 500 N."
    },
    {
        question: "Vols penjar una planta del sostre amb un polispast de 4 politges mòbils. Si la planta pesa 160 N, quina força has de fer per mantenir-la suspesa?",
        options: [
            "160 N",
            "80 N",
            "40 N",
            "20 N"
        ],
        correct: 3,
        tags: ["politja", "força"],
        explanation: "Amb 4 politges mòbils tens 8 cables: 160 N / 8 = 20 N. El sistema multiplica la teva força per 8!"
    },
    {
        question: "Al bosc hi ha un sistema de politges per pujar el menjar als esportistes que fan tirolina. Amb 2 politges mòbils, si pugen un paquet de 240 N a 10 metres d'altura, quanta corda s'ha estirat?",
        options: [
            "10 metres",
            "20 metres",
            "30 metres",
            "40 metres"
        ],
        correct: 3,
        tags: ["politja", "corda"],
        explanation: "Amb 2 politges mòbils hi ha 4 cables. Cal estirar 4 × 10 m = 40 metres de corda!"
    },
    {
        question: "Estàs ajudant a muntar una carpa per a una festa. Utilitzeu un polispast amb 1 politja mòbil per tensar la lona que ofereix una resistència de 400 N. Quina força heu de fer?",
        options: [
            "400 N",
            "200 N",
            "100 N",
            "50 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "Amb 1 politja mòbil tens 2 cables suportant la càrrega: 400 N / 2 = 200 N. La politja mòbil divideix la força per 2!"
    },
    {
        question: "Al gimnàs hi ha una màquina amb politges. Si tires amb 150 N i la resistència que notes és de 300 N, quin sistema de politges deu tenir?",
        options: [
            "2 politges fixes",
            "1 politja mòbil",
            "2 politges mòbils",
            "Cap politja (directe)"
        ],
        correct: 1,
        tags: ["politja", "avantatge mecànic"],
        explanation: "Si la resistència és el doble de la força, vol dir que el sistema té un avantatge mecànic de 2, que és el que dona 1 politja mòbil (2 cables)."
    },
    {
        question: "Vols pujar el teu monopatí elèctric (100 N) a un arbre amb un polispast. Si fas servir 2 politges mòbils i vols pujar-lo 4 metres, quanta corda hauràs d'estirar i quina força faràs?",
        options: [
            "16 m de corda i 25 N de força",
            "8 m de corda i 50 N de força",
            "8 m de corda i 25 N de força",
            "16 m de corda i 50 N de força"
        ],
        correct: 0,
        tags: ["politja", "corda", "força"],
        explanation: "Amb 2 politges mòbils tens 4 cables. Força: 100 N / 4 = 25 N. Corda: 4 × 4 m = 16 metres!"
    },
    {
        question: "Al parc d'aventura necessiten pujar material (900 N) amb un sistema de politges. Si disposen d'una força màxima de 150 N, com a mínim quantes politges mòbils necessiten?",
        options: [
            "2 politges mòbils",
            "3 politges mòbils",
            "4 politges mòbils",
            "5 politges mòbils"
        ],
        correct: 1,
        tags: ["politja", "nombre de politges"],
        explanation: "Necessiten: 900 N / 150 N = 6 cables. Amb 3 politges mòbils obtenen 6 cables (el doble de 3)."
    },
    {
        question: "Al cim d'una muntanya hi ha un refugi. Utilitzen politges per pujar subministraments. Amb 5 politges mòbils poden pujar una càrrega de 2000 N. Quina força fan?",
        options: [
            "400 N",
            "200 N",
            "100 N",
            "50 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "5 politges mòbils donen 10 cables: 2000 N / 10 = 200 N. Impressionant com es redueix la força!"
    },
    {
        question: "Vols baixar el teu amic d'un arbre amb seguretat. Si pesa 500 N i utilitzes 1 politja mòbil, quanta força has de fer per mantenir-lo suspès mentre baixa?",
        options: [
            "500 N",
            "250 N",
            "125 N",
            "100 N"
        ],
        correct: 1,
        tags: ["politja", "força"],
        explanation: "Amb 1 politja mòbil: 500 N / 2 cables = 250 N. La politja et facilita controlar el descens!"
    },
    // ============================================
    // COMBINACIONS I CASOS PRÀCTICS
    // ============================================
    {
        question: "A l'hora de plàstica utilitzes unes tisores per tallar cartró gruixut. Si fas una força de 60 N a les nanses que estan a 8 cm del pivot, i les fulles que tallen estan a 2 cm del pivot, quina força fan les fulles sobre el cartró?",
        options: [
            "240 N",
            "120 N",
            "60 N",
            "30 N"
        ],
        correct: 0,
        tags: ["palanca", "força"],
        explanation: "Les tisores són una doble palanca. Avantatge mecànic = 8 cm / 2 cm = 4. Força de tall = 60 N × 4 = 240 N. Per això les tisores tallen tan bé!"
    },
    {
        question: "Al gimnàs utilitzes una màquina de polees per fer exercici. Si aixeques 40 kg (400 N) fent una força de 200 N, quin avantatge mecànic té aquesta màquina?",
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
        question: "Utilitzes un carro de mà per transportar 60 kg de sorra. La càrrega està a 30 cm de la roda (punt de suport) i tu aguantes les nanses a 1,5 metres de la roda. Quina força fas? (g = 10 m/s²)",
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
        question: "Al mercat pesen fruita amb una balança de dues safates en equilibri. Si a un costat hi ha 2 kg de pomes a 20 cm del centre, quina massa han de posar a l'altre costat situat a 40 cm del centre?",
        options: [
            "4 kg",
            "2 kg",
            "1 kg",
            "0,5 kg"
        ],
        correct: 2,
        tags: ["palanca", "equilibri"],
        explanation: "Equilibri: 2 kg × 20 cm = Massa × 40 cm. Massa = 40 / 40 = 1 kg. Com el braç és el doble, la massa és la meitat!"
    },
    {
        question: "Utilitzes una eina de jardineria amb forma de palanca per treure males herbes. Si la resistència de l'arrel és 120 N a 5 cm del pivot i tu fas força a 40 cm del pivot, quina força necessites?",
        options: [
            "120 N",
            "60 N",
            "30 N",
            "15 N"
        ],
        correct: 3,
        tags: ["palanca", "força"],
        explanation: "Equilibri de moments: F × 40 = 120 × 5. F = 600 / 40 = 15 N. L'eina multiplica la teva força per 8!"
    }
];
