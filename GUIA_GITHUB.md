# Manteniment a GitHub i GitHub Pages

El projecte és una web estàtica: GitHub Pages serveix l'HTML, el CSS i el JavaScript sense cap compilació.

## Provar una modificació sense afectar l'alumnat

1. Treballa en una branca diferent de `main`.
2. Clona el repositori o descarrega el ZIP de la branca al teu ordinador.
3. Entra a la carpeta i obre un servidor local:

   ```sh
   python3 -m http.server 8000
   ```

4. Visita http://localhost:8000 i comprova la portada, els set mòduls, els enllaços a la pràctica, el tema fosc les dues modalitats de qüestionari i El meu progrés.
5. Executa les proves descrites al README si tens Node.js i Python instal·lats.
6. Revisa els canvis en un pull request. Quan estiguis satisfet, integra'ls a `main`.

Si GitHub Pages es publica des de `main`, la branca de treball i el pull request no canvien la web pública fins que es fusionen.

## Afegir o editar continguts

- La portada és `index.html`.
- Les lliçons HTML són a `teoria/`.
- La pràctica és `practica.html`; els bancs són `questions-maquines.js` i `questions-energia.js`.
- Els estils compartits són `styles.css` i `learning.css`.

Els enllaços del Classroom poden apuntar directament, per exemple, a:

- `teoria/palanca.html`
- `practica.html?bloc=maquines&tema=palanca`

Conserva els identificadors estables del banc quan editis una pregunta. El quadern d’errors depèn d’aquests identificadors.

Mantén les rutes relatives perquè funcionin tant en local com en GitHub Pages.

## Publicació

A la configuració de GitHub Pages, una web estàtica com aquesta normalment es publica des de `main` i la carpeta arrel. No canviïs la configuració de la publicació durant una prova d'una branca. Després d'integrar els canvis, comprova el desplegament i actualitza la pàgina si tens una còpia anterior a la memòria cau.

## Ús sense connexió

Quan modifiquis el web, actualitza la versió i la llista de fitxers de `sw.js` i regenera `fisica-en-accio-offline.zip` amb `python3 tools/build_offline.py`. Revisa la còpia a `offline.html` i comprova també el ZIP descomprimit abans de fusionar el pull request.
