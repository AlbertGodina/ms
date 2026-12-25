# Física en acció — Energia i màquines simples

Recurs d'aprenentatge autònom i ampliació de Tecnologia i Digitalització per a 3r d'ESO. Sense registre ni instal·lació.

## Contingut

- `index.html`: portada.
- `teoria/`: set mòduls (energia, treball, potència, rendiment, palanques, pla inclinat i politges).
- `practica.html`: 105 exercicis autocorrectius classificats en tres nivells; pràctica amb pistes i autoavaluació configurable de 5, 10, 15 o 20 preguntes (segons la disponibilitat), navegació lliure i retroacció final.
- `generatius.html`: 21 plantilles (una per tema i nivell), dades variables, respostes numèriques o conceptuals, tres pistes i resolució. S'accepten decimals amb coma o punt i arrodoniment a dues decimals.
- `laboratori.html`: cinc simulacions (palanca, pla inclinat amb fregament, politges, rendiment i comparació de potències).
- `progres.html`: resum per tema, historial de sessions, quadern d’errors i còpies JSON.
- `progress.js`, `progres-ui.js` i `progress.css`: seguiment local i interfície de progrés.
- `offline.html`: ús sense connexió i descàrrega del web complet.
- `questions-*.js`, `questions.js` i `script.js`: banc original i lògica del test.
- `generators.js`, `generatius.js`, `lab-models.js` i `lab.js`: models deterministes a partir de les dades de cada exercici i controls interactius.
- `styles.css`, `learning.css`, `activities.css` i `theme.js`: estils i tema compartit.

Cada mòdul enllaça a la pràctica, als problemes generatius i al laboratori pertinent (quan existeix). Exemples:
- `practica.html?bloc=maquines&tema=palanca&nivell=mitja`
- `generatius.html?tema=palanca&nivell=avancat`
- `laboratori.html?lab=pla-inclinat`

## Ús sense connexió

- **Navegador**: en una adreça HTTPS o localhost, el service worker desa totes les pàgines i fitxers locals. Espera "Preparat per treballar sense connexió". Les visites posteriors a la mateixa adreça funcionen quan no hi ha Internet, sempre que el navegador conservi la memòria cau. Si cal, prepara de nou el web amb connexió.
- **ZIP**: descarrega `fisica-en-accio-offline.zip`, descomprimeix-lo i obre `index.html`. No cal servidor. Tots els càlculs i les simulacions s'executen al navegador. No s'inclou el ZIP dins de si mateix.
- No hi ha dependències externes necessàries. L'estadística GoatCounter original només es carrega a la portada allotjada amb HTTPS i connexió; el ZIP local no l'executa.

**Manteniment**: quan canviï un fitxer del web, actualitza `VERSION` i, si cal, `PRECACHE` a `sw.js`; regenera el ZIP amb `python3 tools/build_offline.py` i publica tots els canvis junts. Això evita barrejar versions de teoria i scripts. No eliminis el ZIP de la publicació perquè forma part del paquet precachejat.

## Convencions científiques

- g = 10 m/s² com a aproximació didàctica; kg per massa, N per força, J per energia i treball, W per potència.
- Màquines ideals en els càlculs si no s'indica fregament. Plans inclinats de pendent constant i moviment uniforme.
- En polispasts ideals AM = nombre de trams sustentadors verticals; AM = 2n només en muntatges amb dos trams per politja mòbil.
- El treball útil d'una màquina ideal és igual al d'entrada. La dissipació no és destrucció d'energia.

## Proves i desenvolupament

```sh
python3 -m http.server 8000
node tests/questions.test.js
node tests/quiz-flow.test.js
node tests/progress.test.js
node tests/activities.test.js
node tests/ui-activities.test.js
node tests/offline.test.js
python3 tests/links_test.py
```

Per comprovar el mode fora de línia en un navegador: obre http://localhost:8000/offline.html, espera la confirmació, activa el mode Offline a les eines de desenvolupador i refresca la portada, un enllaç de teoria que no havies visitat i els problemes i laboratoris; prova també la còpia ZIP descomprimida.

## Autoavaluació, historial i quadern d'errors

L'autoavaluació és formativa: les respostes es troben al codi. No és una eina d'examen qualificable ni de seguiment del professorat. El progrés es desa al navegador, sense comptes ni enviament de respostes al servidor, mitjançant localStorage. No s'hi introdueixen noms. Es conserven els últims 4.000 intents, 200 autoavaluacions i el quadern.

- Els encerts amb pistes (o després d'un error en el mateix problema generatiu) es registren com a resolts amb ajuda.
- Els errors de test es recuperen amb l'identificador estable de cada pregunta. Els generatius es revisen amb una nova variant del mateix tema i nivell. Només un encert sense ajuda tanca l'error.
- Les omissions de l'autoavaluació compten en la nota però no es registren com a errors.
- Les còpies JSON s'importen combinant-les amb el progrés existent. Es poden eliminar les dades locals amb confirmació.
- El progrés és propi del navegador, perfil i origen. Per tenir-lo compartit entre pàgines sense connexió, és preferible fer servir la memòria cau del web publicat o un servidor local. En obrir el ZIP per file://, alguns navegadors aïllen les dades per pàgina; exporta/importa còpies JSON per traslladar-les.

No es modifica ni es reordena l'identificador de les preguntes existents quan s'editen els bancs.

## Llicència

Projecte de lliure ús educatiu, d'acord amb la intenció de l'autor expressada al README original. No s'ha assignat una llicència formal nova.
