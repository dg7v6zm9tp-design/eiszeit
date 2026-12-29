# Eiszeit

Eishockey-Sammelkartenspiel im Browser mit erfundener Liga: Karten sammeln, drei Blöcke formen und den eigenen Klub vom Dorfteich durch fünf Ligen bis ganz nach oben führen. Auf Deutsch und Englisch.

## Spielen

**Hier geht es los:** https://dg7v6zm9tp-design.github.io/eiszeit/

Der Spielstand liegt nur im Browser auf deinem Gerät. Unter „Einstellungen“ lässt er sich als Text sichern und an anderer Stelle wieder laden, zum Beispiel beim Wechsel vom Artefakt auf claude.ai zur App.

### Als App aufs iPhone

Die Adresse in Safari öffnen, „Teilen“ und „Zum Home-Bildschirm“ wählen. Danach läuft das Spiel auch ohne Internet. Die App hat einen eigenen Spielstand, getrennt von Safari.

### Live gegen Freunde

Unter „Liga“, „Freunde“ lädt einer ein und zeigt einen Code. Der andere scannt ihn und zeigt eine Antwort, die der Gastgeber zurückscannt. Danach sprechen die beiden Geräte direkt miteinander. Dafür müssen sie im selben WLAN oder am selben Handy-Hotspot sein, denn das Spiel fragt keinen fremden Dienst um Hilfe. Manche Gäste-, Schul- und Firmennetze trennen Geräte voneinander, dort klappt es nicht.

## Was drinsteckt

- **Karten:** Packs aus Eisblöcken, Truhen am Ofen, fünf Seltenheiten, Potenzial und Level für jeden Spieler
- **Spiel:** drei Blöcke mit Chemie, live wechseln und Taktiken ausspielen, Penaltyschießen, Wiederholungen
- **Reise:** Nordpfad mit sechs Gegenden, 48 Stationen mit eigenen Regeln und 144 Sternen, dazu ein Karrierebuch mit zehn Kapiteln. Bis zum letzten Kapitel sind es ungefähr 25 bis 35 Stunden, danach geht es offen weiter
- **Wettbewerbe:** fünf Ligen mit 40 Klubs, Auf- und Abstieg, Pokal, Wochenevents, Polarstern-Cup der besten Klubs, Weltfrostspiele alle drei Saisons, Freiluftspiel auf dem See, private Liga über Teamcodes
- **Live-Duell:** zwei Geräte im selben WLAN spielen gleichzeitig gegeneinander, verbunden über einen QR-Code oder Link, ohne Konto und ohne Server
- **Verein:** Trainer, Stadionausbau, Sponsoren, Rivalen, Erfolge, Trophäenraum, Trikot-Editor, Zeitung
- **Sammeln:** Eispass mit 30 Stufen und Kartenwerkstatt mit Rahmen, Folien und Unterschriften
- **Einstieg:** geführter Rundgang mit Zeugwartin Hilde und eine Liste für die ersten Schritte

Ligen, Klubs, Länder, Spieler, Wappen und Zeichnungen sind erfunden. Packs gibt es nur für im Spiel verdiente Taler, echtes Geld kommt nirgends vor. Das Spiel sammelt keine Daten.

## Starten

Es gibt keinen Build-Schritt. Im Ordner einen kleinen Webserver starten und die Adresse im Browser öffnen:

```
python3 -m http.server 8000
```

Dann `http://localhost:8000` aufrufen.

## Bereitstellen

Jeder Push auf `main` stellt die Seite über GitHub Actions neu bereit. Einmalig nötig: Repository öffentlich, und unter Settings → Pages bei „Source“ die Einstellung „GitHub Actions“.

## Aufbau

| Datei | Inhalt |
|---|---|
| `js/data.js`, `js/game.js`, `js/engine.js` | Daten, Spielregeln, Berechnung der Spiele |
| `js/plus.js`, `js/plusui.js`, `js/plusart.js` | Markt, Trainer, Stadion, Pokal, Events, private Liga |
| `js/club.js`, `js/clubui.js`, `js/clubart.js` | Rivalen, Erfolge, Trikots, Sponsoren |
| `js/world.js`, `js/worldui.js`, `js/worldart.js` | Zweite Liga, Länderturnier, Freiluftspiel, Eispass, Kartenwerkstatt |
| `js/path.js`, `js/pathui.js`, `js/pathart.js` | Nordpfad, Karrierebuch, Polarstern-Cup, Uhr für die Spielzeit |
| `js/match.js`, `js/replay.js`, `js/press.js` | Live-Spiel, Wiederholungen, Zeitung |
| `js/net.js`, `js/scan.js` | Live-Duell: Verbindung, Einladungscode, QR-Codes zeichnen und lesen |
| `js/duel.js`, `js/duelui.js` | Live-Duell: Ablauf auf zwei Geräten, Duellraum, Bilanz |
| `js/tutorial.js` | Rundgang, erste Schritte, Hilfe |
| `js/art.js`, `js/scenes.js`, `js/audio.js` | Zeichnungen, Kopfbilder, Ton |
| `js/ui.js`, `js/main.js`, `js/en.js`, `css/` | Oberfläche, Bedienung, Übersetzung, Aussehen |
| `app/`, `sw.js`, `manifest.webmanifest` | Installation als App, Offline-Betrieb |
| `tools/artifact.py` | Fassung für das claude.ai-Artefakt |
| `tools/symbol.js` | zeichnet das App-Symbol |

Die Skripte teilen sich einen gemeinsamen Namensraum. Die Reihenfolge in `index.html` ist wichtig.

Die Schriften Sofia Sans und Familjen Grotesk stehen unter der SIL Open Font License, siehe `fonts/OFL.txt`.
