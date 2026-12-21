# Reel-Vorlagen (Stand KW51, Dez. 2026)

Alle Reels: 1080×1920, HTML mit `window.DURATION`, `window.ready()` und `render(t)`.
Rendern: `node ../werkzeug/rr.js kw51v5/<datei>.html out/<name> full 1` (Server vorher in `instagram/` starten: `python3 -m http.server 8765`).
Danach IMMER stille Tonspur anhängen (sonst postet Instagram über Make nicht):
`ffmpeg -i raw.mp4 -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=44100 -map 0:v -map 1:a -c:v libx264 -b:v 2900k -c:a aac -shortest -movflags +faststart reel.mp4` (unter 20 MB für jsDelivr).

| Datei | Typ | Wofür |
|---|---|---|
| reel-mo.html | KI-Tipp | Problem-Bild → Prompt tippt → Antworten → Lösung (Montag, gut angekommen) |
| reel-do.html | KI-Prompts | 5 Prompts in Kapiteln mit Bildern (Planung 2027) |
| reel-so.html | KI-Ablauf | 5 Schritte mit Karten, Bildern, Prompt (1 Stern) |
| reel-sa.html | Blog-Reel | 5 Hebel: Karten, Checklisten, Handy-Formular, Chat (Blog) |
| reel-di.html / reel-fr.html | Website-Beispiel | Laptop + Handy mit Beispielseite (friseur/, werkstatt/) – alter Look |
| reel-mi5.html | Projekt / Mockup NEU | Schreibtischfoto (img/kw51/desk.png), echte Seite perspektivisch im MacBook, Kamerafahrt, iPhone davor synchron. STANDARD für Projekte und Website-Beispiele |
| *.html (mo, di, …) + cover-so.html | Cover | Typo-System (siehe content-strategie.md) |

Beispielseiten: friseur/ (Atelier Lumen), werkstatt/ (Brenner Kfz). Echte Kundenseiten liegen als Artifact in Atillas Account (list_artifacts), z. B. Main-Sprache.
