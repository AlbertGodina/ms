"""Regenera el ZIP estàtic sense servidor. Executa des de qualsevol carpeta."""
from pathlib import Path
import json,re,zipfile
root=Path(__file__).resolve().parents[1]
paths=json.loads(re.search(r'const PRECACHE = (\[.*?\]);',(root/'sw.js').read_text(),re.S).group(1))
target=root/'fisica-en-accio-offline.zip'
with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED) as z:
    for path in paths:
        if path!=target.name:
            z.write(root/path,path)
    z.writestr('LLEGEIX-ME.txt',"Descomprimeix tota la carpeta i obre index.html. Conserva tots els fitxers junts. No cal Internet. Per conservar un historial compartit entre pàgines, utilitza la còpia preparada al navegador o, si tens Python, executa python3 -m http.server 8000 dins de la carpeta i obre http://localhost:8000. També pots exportar i importar el progrés en JSON.")
print(target)
