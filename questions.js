// Configuració dels blocs d'exercicis i funcions auxiliars.
// Les preguntes es defineixen a questions-maquines.js i questions-energia.js.
// "temes" són les etiquetes principals de cada bloc; la resta d'etiquetes
// d'una pregunta es mostren al filtre com a "tipus de càlcul".
const BLOCS = {
    maquines: {
        nom: "Màquines simples",
        descripcio: "Palanques, plans inclinats i politges",
        icona: "⚙️",
        preguntes: questionsMaquines,
        temes: ["palanca", "pla inclinat", "politja"]
    },
    energia: {
        nom: "Treball, potència i rendiment",
        descripcio: "Energia, treball, potència i rendiment",
        icona: "⚡",
        preguntes: questionsEnergia,
        temes: ["treball", "potència", "rendiment"]
    }
};

// Funció per barrejar l'array (Fisher-Yates shuffle)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Funció per obtenir preguntes aleatòries d'un conjunt de preguntes
function getRandomQuestions(count, pool) {
    const shuffled = shuffleArray(pool);
    return shuffled.slice(0, count);
}
