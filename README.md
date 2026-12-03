# Màquines simple, física en acció 

Aplicació web educativa per generar exercicis aleatoris de Tecnologia i Digitalització per a 3r d'ESO.

## Contingut

L'aplicació té dos blocs d'exercicis independents:
- **Màquines simples** (66 preguntes): palanques (amb els tres graus), plans inclinats, politges i polispasts (`questions-maquines.js`)
- **Treball, potència i rendiment** (39 preguntes): transformacions d'energia, treball, potència i rendiment (`questions-energia.js`)

Cada pregunta porta **etiquetes (tags)** que indiquen de què va (tema i tipus de càlcul). Es mostren sobre la pregunta i es poden usar com a filtre a la pantalla d'inici.
- Tots els conceptes es presenten en **escenaris propers als alumnes de 14-15 anys**

## Aspecte

Disseny minimalista, sense imatges ni emoticones, amb tema clar i fosc. Segueix el tema del dispositiu i es pot canviar amb el botó de dalt a la dreta; l'elecció es recorda al navegador.

## Modes de joc

### Mode Pràctica
- Una pregunta a la vegada
- Feedback immediat després de respondre
- Explicació detallada de la resposta correcta
- Perfecte per aprendre i practicar

### Mode Examen
- 5 preguntes aleatòries
- Sense feedback fins al final
- Resultats i explicacions al finalitzar
- Ideal per avaluar coneixements

## Estructura del projecte

```
fisica-en-accio/
├── index.html # Pàgina principal
├── styles.css # Estils i disseny
├── questions-maquines.js # Preguntes de màquines simples
├── questions-energia.js # Preguntes de treball, potència i rendiment
├── questions.js # Configuració dels blocs i funcions auxiliars
├── script.js # Lògica de l'aplicació
└── README.md # Aquest fitxer
```

## Personalització

### Afegir noves preguntes

Obre `questions-maquines.js` o `questions-energia.js` (segons el bloc) i afegeix noves preguntes seguint aquest format:

```javascript
{
    question: "Text de la pregunta?",
    options: [
        "Opció A",
        "Opció B",
        "Opció C",
        "Opció D"
    ],
    correct: 0, // Índex de la resposta correcta (0-3)
    tags: ["palanca", "força"], // el primer és el tema; la resta, el tipus de càlcul
    explanation: "Explicació de per què aquesta és la resposta correcta."
}
```

Els temes de cada bloc es defineixen a `BLOCS` (`questions.js`); qualsevol altra etiqueta apareix al filtre com a «Tipus de càlcul».

### Modificar el nombre de preguntes del mode examen

Al fitxer `script.js`, a `startExamMode`, canvia el 5 de `getRandomQuestions(5, getPool())` pel número que vulguis (i el text del botó a `updatePoolInfo`).

## Característiques

- Disseny minimalista i modern
- Totalment responsiu (funciona en mòbils i tauletes)
- Preguntes amb escenaris realistes
- Explicacions detallades
- Sense necessitat d'instal·lar res
- Funciona sense connexió a internet (després de la primera càrrega)

## Compatibilitat

- Chrome, Firefox, Safari, Edge (versions recents)
- Dispositius mòbils i tauletes
- No requereix JavaScript extern ni llibreries

## Per a professors

Aquest material és ideal per:
- Reforç de conceptes a classe
- Deures interactius
- Preparació d'exàmens
- Avaluació formativa
- Aprenentatge autònom dels alumnes

## Llicència

Aquest projecte és de lliure ús educatiu. Pots modificar-lo i adaptar-lo a les teves necessitats!

## Contribucions

Si vols afegir més preguntes o millorar l'aplicació:
1. Fes un fork del repositori
2. Crea les teves modificacions
3. Envia un pull request

---

Creat amb per a l'educació en tecnologia i física
