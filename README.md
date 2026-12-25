# Física en acció — Energia i màquines simples

Recurs d'aprenentatge autònom i ampliació de Tecnologia i Digitalització per a 3r d'ESO. Sense registre i sense instal·lació.

## Com funciona

- `index.html`: portada amb set mòduls de teoria.
- `teoria/`: energia, treball, potència, rendiment, palanques, pla inclinat i politges. Cada lliçó incorpora teoria breu, fórmules, exemples resolts, una comprovació conceptual i un repte d'ampliació.
- `practica.html`: els 105 exercicis autocorrectius del banc original, revisats. Mode pràctica amb retroacció immediata i autoavaluació de fins a cinc preguntes.
- `questions-energia.js` (39) i `questions-maquines.js` (66): bancs de preguntes.
- `questions.js` i `script.js`: configuració, filtres i lògica dels exercicis.
- `styles.css`, `learning.css` i `theme.js`: estils i tema compartit.

Cada mòdul enllaça a la pràctica filtrada corresponent. Exemple: `practica.html?bloc=maquines&tema=palanca`.

## Convencions científiques

- g = 10 m/s² com a aproximació didàctica.
- Massa en kg, força i pes en N, treball i energia en J, potència en W.
- Màquines simples ideals si no es diu el contrari; plans inclinats de pendent constant, força paral·lela al pla i moviment uniforme.
- En polispasts ideals, AM = nombre de trams sustentadors verticals del conjunt mòbil. AM = 2n només en muntatges amb dos trams per politja mòbil.
- El treball útil d'una màquina ideal és igual al d'entrada; una màquina no estalvia treball.

## Desenvolupament i proves

No cal cap procés de compilació. Per provar localment:

```sh
python3 -m http.server 8000
```

Obre http://localhost:8000. Per verificar el banc de preguntes i els enllaços:

```sh
node tests/questions.test.js
node tests/quiz-flow.test.js
python3 tests/links_test.py
```

L'autoavaluació és formativa: les respostes es troben al codi i no és un examen securitzat.

## Personalització

Afegeix preguntes a un dels bancs amb les propietats `question`, `options` (quatre opcions), `correct` (índex 0–3), `tags` i `explanation`. Els temes principals es defineixen a `questions.js`. Revisa les hipòtesis i els distractors, i executa les proves.

La web manté el tema clar/fosc al navegador i l'estadística de visites GoatCounter de la portada original. No inclou comptes d'alumnat ni enviament de resultats.

## Llicència

Projecte de lliure ús educatiu, d'acord amb la intenció de l'autor expressada al README original. No s'ha assignat una llicència formal nova.
