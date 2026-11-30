# Reels „Branchen-Beispiel"

- Beispielseiten liegen unter `instagram/branchen/<name>/` (eigenständiges HTML, Schriften per `npm install`).
- Reel-Bühne: `reels/<name>.html` (1080×1920). Lädt die Seite per iframe in ein Handy- und ein MacBook-Mockup, Ablauf über `render(t)`.
- Rendern: im Ordner über `reels/` und `branchen/` einen Webserver auf Port 8765 starten (`python3 -m http.server 8765`), Pfade in der Bühne anpassen, dann `node render_reel.js <bühne>.html <ausgabe> full 2`.
- Ausgabe: MP4 1080×1920, H.264 4,5 Mbit/s, AAC (stille Tonspur), faststart → passt für Instagram über Make.
- Fotos: Canva-Bildgenerierung. Aktuell nur 600-px-Vorschauen verfügbar, für größere Darstellung Originale aus Canva laden.
