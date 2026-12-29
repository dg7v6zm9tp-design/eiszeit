# Eiszeit

- Das Spiel gibt es an zwei Stellen: als App über dieses Repository (GitHub Pages, jeder Push auf `main` stellt sie bereit) und als Artefakt auf claude.ai. Jede Änderung kommt immer in beide, in derselben Sitzung.
- Quelle ist dieses Repository. `python3 tools/artifact.py ZIELORDNER` erzeugt die Dateien für das Artefakt und prüft, ob jede Datei aus `index.html` auch in `sw.js` steht.
- Alles bleibt erfunden: keine echten Ligen, Klubs, Spieler, Länder, Wappen oder Trikots. Kein Echtgeld, kein Server, keine Datensammlung.
- Kein Build-Schritt, keine Bibliotheken. Alle Skripte teilen sich einen Namensraum, neue Dateien gehören in `index.html` und in die Liste in `sw.js`.
- Texte zuerst auf Deutsch, jeder neue Text braucht eine Zeile in `js/en.js`. Feste Begriffe: Taler = thalers, Eisspäne = ice shavings, Zentrale = Home, Stadion = Stadium, Polarkreis-, Tundra-, Taiga-, Fjord-, Teich-Liga = Arctic Circle, Tundra, Taiga, Fjord, Pond League, Fundgrenze = scouting limit, Ligaleiter = league ladder.
- Fünf Ligen mit je acht Plätzen (`LEAGUES`, 0 = oberste). `S.season.my` ist die eigene Liga, `S.tl` die höchste je erreichte. Jeder Weg zu neuen Karten (Packs, Truhen, Markt, Tausch, Album, Belohnungen) muss die Fundgrenze `canFind` einhalten.
- Alte Spielstände (`eiszeit.save.v1`) müssen weiter laufen. Neue Felder in den Prüf- und Umbaufunktionen für Spielstände ergänzen (`upgradeSave`, `validSave`, `worldState`, `pathState`), beschädigte Sicherungen dürfen nie zum Absturz führen.
- Neue Bereiche brauchen auch einen Platz in Tutorial und Hilfe (`TOUR`, `FIRST`, `HELP` in `js/tutorial.js`).
- Ziel für die Spielzeit: 25 bis 35 Stunden bis zum Ende des Karrierebuchs, durch Inhalt und nicht durch Warten. Nach Änderungen an Erfahrung, Belohnungen, Gegnerstärke (`LV`, `LV_DAY`, `LV_TOP`, `REG`, `STN`, `FIND`) neu durchrechnen.
- Zeichnungen entstehen im Code als SVG oder auf der Zeichenfläche. Keine Emojis als Symbole.
- Aussehen auf Handy (390 px), Tablet und Rechner prüfen, dazu quer und mit iPhone-Rändern. Tests mit Neuladen über `http://`, nicht über `file://`.
