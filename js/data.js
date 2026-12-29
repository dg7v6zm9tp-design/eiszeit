// Spielwelt: alles frei erfunden. Klubs, Rollen, Taktiken, Packs, Aufgaben.
"use strict";
const LEAGUES = ["Polarkreis-Liga", "Tundra-Liga"], LEAGUE = LEAGUES[0];

// Nummer 7 ist der Platz des Spielers. 0 bis 6 starten in der ersten Liga, 8 bis 15 in der zweiten.
const CLUBS = [
  { k: "wal", city: "Sturmkap",    nick: "Walrosse",   ab: "STU", a: "#155a73", b: "#f3e7d0", c: "#e8b06a", crest: "walross",    arena: "Brandungshalle" },
  { k: "lat", city: "Grubental",   nick: "Laternen",   ab: "GRU", a: "#2a2c31", b: "#f4bd1a", c: "#fff4cf", crest: "laterne",    arena: "Halle Schacht 9" },
  { k: "nar", city: "Silberfjord", nick: "Narwale",    ab: "SIL", a: "#4a62b8", b: "#e4eafa", c: "#a9c3f2", crest: "narwal",     arena: "Fjordpalast" },
  { k: "irr", city: "Moorbruck",   nick: "Irrlichter", ab: "MOO", a: "#1b4a38", b: "#c3f05a", c: "#eafcc0", crest: "irrlicht",   arena: "Nebelring" },
  { k: "ste", city: "Karlsgrat",   nick: "Steinböcke", ab: "KAR", a: "#8b2b1c", b: "#efdcbc", c: "#d99a5b", crest: "steinbock",  arena: "Gipfelstadion" },
  { k: "sal", city: "Glutberg",    nick: "Salamander", ab: "GLU", a: "#ea5f26", b: "#1d1a1f", c: "#ffc24a", crest: "salamander", arena: "Kesselarena" },
  { k: "amb", city: "Erzbrück",    nick: "Ambosse",    ab: "ERZ", a: "#64264d", b: "#f3bfa9", c: "#ff8f6b", crest: "amboss",     arena: "Hammerwerk" },
];
CLUBS.length = 8; // Lücke für den Spieler
CLUBS.push(
  { k: "doh", city: "Nebelkamm",    nick: "Dohlen",       ab: "NEB", a: "#3d3a5c", b: "#d3daea", c: "#f2b632", crest: "dohle",    arena: "Turmhalle" },
  { k: "ige", city: "Stachelau",    nick: "Igel",         ab: "STA", a: "#7a4f2c", b: "#ffe0a3", c: "#f08a3c", crest: "igel",     arena: "Laubhöhle" },
  { k: "kro", city: "Torfwinkel",   nick: "Kröten",       ab: "TOR", a: "#6c8b2c", b: "#f5f1c6", c: "#d94f2b", crest: "kroete",   arena: "Tümpelring" },
  { k: "her", city: "Pelzhofen",    nick: "Hermeline",    ab: "PEL", a: "#dfe7ea", b: "#22303a", c: "#c8364a", crest: "hermelin", arena: "Schneegrube" },
  { k: "lok", city: "Schienenfeld", nick: "Dampfloks",    ab: "SCH", a: "#50616b", b: "#ffcf5a", c: "#e2574c", crest: "lok",      arena: "Lokschuppen" },
  { k: "hum", city: "Muschelsund",  nick: "Hummer",       ab: "MUS", a: "#d63c55", b: "#ffe9d6", c: "#123b52", crest: "hummer",   arena: "Reusenhalle" },
  { k: "glo", city: "Klangenau",    nick: "Glocken",      ab: "KLA", a: "#c08a22", b: "#3a2408", c: "#fff1c9", crest: "glocke",   arena: "Glockenstuhl" },
  { k: "met", city: "Himmelsrand",  nick: "Meteore",      ab: "HIM", a: "#0f8080", b: "#ffe88a", c: "#ff7a4a", crest: "meteor",   arena: "Sternwarte" },
);
const PROS = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15];
const isPro = i => i >= 0 && i < 16 && i !== 7;
const CREST_CHOICES = [["fuchs", "Fuchs"], ["eule", "Eule"], ["tanne", "Tanne"], ["anker", "Anker"], ["blitz", "Blitz"], ["gipfel", "Gipfel"]];
const COLOR_CHOICES = [
  ["Bullyrot", "#d02a3c", "#fdf6ee"], ["Tiefsee", "#123f6b", "#f7c948"], ["Tannengrün", "#1f6b4a", "#f4efe2"],
  ["Schwarzeis", "#1b2126", "#9fd9e8"], ["Koralle", "#ef6f5e", "#17343f"], ["Fliederfrost", "#7a5aa6", "#f3e9ff"],
  ["Bernstein", "#c97a12", "#fff3dc"], ["Gletscher", "#1a8fa6", "#ffffff"],
];

const POS = { C: "Center", LF: "Linker Flügel", RF: "Rechter Flügel", V: "Verteidiger", T: "Torhüter" };
const POSI = ["C", "LF", "RF", "V", "T"];
const ATTR = {
  S: [["TEM", "Tempo"], ["SCH", "Schuss"], ["PAS", "Pass"], ["TEC", "Technik"], ["KÖR", "Körper"], ["ABW", "Abwehr"]],
  T: [["REF", "Reflexe"], ["FNG", "Fanghand"], ["STO", "Stockhand"], ["STE", "Stellung"], ["BEW", "Beweglichkeit"], ["NER", "Nerven"]],
};
// Versatz der sechs Werte je Rolle
const ROLES = {
  maker:  { n: "Spielmacher",   d: "Bereitet Chancen vor. Stark neben einem Scharfschützen.", v: [2, -4, 9, 6, -6, -9] },
  sniper: { n: "Scharfschütze", d: "Trifft auch aus schlechten Winkeln. Braucht einen Spielmacher.", v: [2, 10, -2, 4, -5, -12] },
  power:  { n: "Kraftpaket",    d: "Schafft Platz vor dem Tor. Stark neben einem Wirbelwind.", v: [-5, 4, -4, -4, 11, -1] },
  whirl:  { n: "Wirbelwind",    d: "Überläuft Abwehrreihen. Stark neben einem Kraftpaket.", v: [11, 0, 0, 5, -9, -8] },
  worker: { n: "Dauerläufer",   d: "Verliert langsamer Kraft und hilft hinten aus.", v: [4, -4, -1, -5, 3, 6] },
  crush:  { n: "Abräumer",      d: "Hält das eigene Tor frei. Stark neben einem Spielöffner.", v: [-6, -10, -7, -9, 11, 9] },
  opener: { n: "Spielöffner",   d: "Leitet Angriffe von hinten ein. Stark neben einem Abräumer.", v: [4, 1, 8, 5, -7, 0] },
  allr:   { n: "Allrounder",    d: "Ohne Schwäche, passt in jedes Paar.", v: [0, -4, 1, -2, 2, 5] },
  reflex: { n: "Reflexwunder",  d: "Pariert, was eigentlich drin ist.", v: [9, 3, 1, -7, 5, -4] },
  calm:   { n: "Ruhepol",       d: "Steht immer richtig und lässt sich nicht aus der Ruhe bringen.", v: [-4, 0, 1, 8, -6, 8] },
};
const FW_ROLES = ["maker", "sniper", "power", "whirl", "worker"], DF_ROLES = ["crush", "opener", "allr"], GK_ROLES = ["reflex", "calm"];

// Seltenheit nach Stärke
const RAR = {
  stahl:  { n: "Stahl",        min: 0,  chips: 1,  col: "#93a5ae" },
  frost:  { n: "Frost",        min: 70, chips: 3,  col: "#8fd3ea" },
  polar:  { n: "Polar",        min: 80, chips: 8,  col: "#2f6fd0" },
  aurora: { n: "Aurora",       min: 88, chips: 20, col: "#35d6a4" },
  ewig:   { n: "Ewiges Eis",   min: 0,  chips: 40, col: "#f6e3b4" },
};
const RARK = ["stahl", "frost", "polar", "aurora", "ewig"];

// Namen aus erfundenen Bausteinen
// Vornamen und Nachnamen für zwei Länder, aus denen niemand in den Ligen spielt
const NAMEX = [
  { f: ["Andris", "Brencis", "Dzintars", "Edvins", "Imants", "Juris", "Maigonis", "Raitis", "Uldis", "Viesturs"], a: ["Berz", "Lank", "Purv", "Siln", "Krast", "Dzelz", "Mezh"], z: ["kalns", "upitis", "marks", "austrums", "ievins", "ozolins"] },
  { f: ["Daichi", "Haruki", "Jiro", "Kenta", "Mamoru", "Naoki", "Ryota", "Shun", "Taiga", "Yuto"], a: ["Yuki", "Kita", "Shira", "Kori", "Fuyu", "Hoshi", "Aoi"], z: ["mori", "numa", "kaze", "zaki", "hashi", "gawara"] },
];
const NAMEPARTS = [
  { f: ["Aksel", "Birk", "Eskil", "Hjalmar", "Ivar", "Jorunn", "Leif", "Magne", "Odd", "Runar", "Sindre", "Torvald", "Ulrik", "Viggo", "Yngve", "Stellan"],
    a: ["Brekk", "Tann", "Vetter", "Hask", "Skarp", "Ulv", "Frost", "Storm", "Ryd", "Kvist"], z: ["voldsen", "enqvist", "erudsen", "anger", "hammarn", "fjellby", "stadius", "lundal"] },
  { f: ["Aapo", "Eero", "Iiro", "Jarkko", "Kauko", "Lauri", "Niilo", "Onni", "Paavo", "Reijo", "Tuure", "Urho", "Veikko", "Ylermi"],
    a: ["Ilma", "Jäke", "Vuore", "Halli", "Sampo", "Tuuli", "Korpi", "Routa"], z: ["saari", "pelto", "kosken", "vaarama", "lahtela", "järvelin", "niemelä"] },
  { f: ["Bohdan", "Ctibor", "Dalibor", "Hynek", "Jaromil", "Kvido", "Lubor", "Mirek", "Oldrich", "Radim", "Svatopluk", "Vojen", "Zbynek"],
    a: ["Drah", "Zelen", "Mirk", "Stor", "Havr", "Kol", "Vrb", "Bezd"], z: ["ovecky", "omirsky", "anicek", "udlak", "enkovic", "adlec", "osvit"] },
  { f: ["Alois", "Benno", "Corbinian", "Diethelm", "Emmeran", "Florian", "Gustl", "Hannes", "Ignaz", "Jodok", "Kilian", "Lenz", "Quirin", "Vinzenz", "Xaver"],
    a: ["Gams", "Wolken", "Rauh", "Kreuz", "Schnee", "Kalten", "Hinter", "Firn"], z: ["egger", "lechner", "hubinger", "thaler", "stadler", "gruber", "reitinger"] },
  { f: ["Alden", "Barnaby", "Clive", "Desmond", "Everett", "Fergus", "Gideon", "Harlan", "Jasper", "Leander", "Mortimer", "Nevin", "Rowan", "Silas", "Wendell"],
    a: ["Hollow", "Thorn", "Marsh", "Quill", "Winter", "Black", "Raven", "Alder"], z: ["wick", "combe", "stead", "gate", "more", "shaw", "thorpe"] },
  { f: ["Anatole", "Bastien", "Cyprien", "Edgar", "Fabrice", "Gaspard", "Lucien", "Marcellin", "Octave", "Rémi", "Sylvain", "Thibault"],
    a: ["Beau", "Mont", "Val", "Clair", "Haute", "Belle", "Font"], z: ["rivage", "serac", "morin", "neige", "courbe", "lacroix", "dumont"] },
];

const TACTICS = {
  press:   { n: "Hoch pressen",     dur: 260, d: "Der Gegner verliert im Aufbau öfter die Scheibe. Dein Block ermüdet schneller.", start: 1 },
  trap:    { n: "Neutrale Falle",   dur: 300, d: "In der Mitte ist kein Durchkommen. Beide Teams haben weniger Chancen.", start: 1 },
  timeout: { n: "Auszeit",          dur: 0,   d: "Alle Blöcke erhalten sofort 35 Kraft. Das Momentum steht wieder auf null.", start: 1 },
  storm:   { n: "Dauerfeuer",       dur: 260, d: "Dein Team schießt aus jeder Lage und setzt bei Abprallern nach.", start: 1 },
  counter: { n: "Konterfalle",      dur: 320, d: "Nach Scheibengewinnen bist du deutlich gefährlicher.", cost: 700 },
  body:    { n: "Körperspiel",      dur: 260, d: "Mehr gewonnene Zweikämpfe, aber höheres Strafrisiko.", cost: 500 },
  speech:  { n: "Kabinenansprache", dur: 0,   d: "Das Momentum springt sofort auf deine Seite.", cost: 700 },
  wall:    { n: "Eismauer",         dur: 240, d: "Dein Torhüter wächst für kurze Zeit über sich hinaus.", cost: 900 },
  power:   { n: "Überzahltrick",    dur: 200, d: "Ein einstudierter Spielzug. Wirkt nur in Überzahl, dann aber stark.", cost: 600 },
  fresh:   { n: "Fliegender Wechsel", dur: 340, d: "Pausierende Blöcke erholen sich doppelt so schnell.", start: 1 },
};

// Packs gibt es nur gegen erspielte Taler
const PACKS = {
  kabine: { n: "Kabinen-Pack",   cost: 450,  size: 3, tint: "#93a5ae", d: "Solider Nachschub für die hinteren Blöcke.",
            odds: { stahl: 78, frost: 19, polar: 2.7, aurora: .3 }, floor: "frost" },
  klub:   { n: "Klub-Pack",      cost: 1100,  size: 4, tint: "#e8b06a", d: "Vier Karten eines Klubs deiner Wahl. Ideal für mehr Chemie.",
            odds: { stahl: 68, frost: 27, polar: 4.5, aurora: .5 }, floor: "frost", club: 1 },
  flut:   { n: "Flutlicht-Pack", cost: 1600, size: 4, tint: "#2f6fd0", d: "Mehr Karten und bessere Chancen auf Polar. Mindestens eine Frost-Karte ist dabei.",
            odds: { stahl: 52, frost: 39, polar: 8, aurora: .9, ewig: .1 }, floor: "frost" },
  nacht:  { n: "Polarnacht-Pack", cost: 4200, size: 5, tint: "#35d6a4", d: "Kein Stahl, dafür die besten Aussichten auf Aurora.",
            odds: { frost: 76, polar: 20, aurora: 3.4, ewig: .6 }, floor: "polar" },
};

// Truhen findet man nach Spielen. Sie sind eingefroren und tauen am Ofen durch gute Leistungen auf.
// heat = nötige Glut, tp = Trainingspunkte
const CHESTS = {
  holz:       { n: "Kabinentruhe",    a: "Eine Kabinentruhe", heat: 100, size: 2, tint: "#b07a4a", coins: [50, 110],  tp: [40, 70],   chips: [0, 1],   d: "Alte Holzkiste mit zwei Spielerkarten.",
                odds: { stahl: 82, frost: 16.3, polar: 1.6, aurora: .1 } },
  eisen:      { n: "Eisentruhe",      a: "Eine Eisentruhe", heat: 190, size: 3, tint: "#8fa6b1", coins: [110, 210], tp: [90, 140],  chips: [1, 3],   d: "Eine Karte ist mindestens Frost.",
                odds: { stahl: 70, frost: 26, polar: 3.6, aurora: .4 }, floor: "frost" },
  gletscher:  { n: "Gletschertruhe",  a: "Eine Gletschertruhe", heat: 320, size: 4, tint: "#4fb3d9", coins: [240, 400], tp: [190, 280], chips: [4, 7],   d: "Eine Karte ist mindestens Polar.",
                odds: { stahl: 50, frost: 40, polar: 8.8, aurora: 1.1, ewig: .1 }, floor: "polar" },
  polarlicht: { n: "Polarlichttruhe", a: "Eine Polarlichttruhe", heat: 480, size: 5, tint: "#35d6a4", coins: [500, 800], tp: [420, 600], chips: [10, 16], d: "Die seltenste Truhe. Kein Stahl, große Aurora-Chance.",
                odds: { frost: 70, polar: 25, aurora: 4.3, ewig: .7 }, floor: "polar" },
};
const CHEST_DROP = { win: { holz: 66, eisen: 28, gletscher: 5, polarlicht: 1 }, loss: { holz: 80, eisen: 20 } };
const OVEN = 4, HEAT = { play: 35, goal: 8, win: 35 };

// Aufgaben: ev = Zählereignis, n = Ziel
const TASKS = [
  { id: "win2",   ev: "win",      n: 2, t: "Gewinne 2 Spiele", r: { c: 250 } },
  { id: "win4",   ev: "win",      n: 4, t: "Gewinne 4 Spiele", r: { p: "eisen" } },
  { id: "goals8", ev: "goal",     n: 8, t: "Erziele 8 Tore", r: { c: 250 } },
  { id: "sniper", ev: "g_sniper", n: 4, t: "Triff 4-mal mit Scharfschützen", r: { c: 300 } },
  { id: "power",  ev: "g_power",  n: 3, t: "Triff 3-mal mit Kraftpaketen", r: { c: 300 } },
  { id: "maker",  ev: "a_maker",  n: 5, t: "Sammle 5 Vorlagen mit Spielmachern", r: { c: 300 } },
  { id: "defg",   ev: "g_def",    n: 2, t: "Triff 2-mal mit Verteidigern", r: { s: 8 } },
  { id: "b3",     ev: "g_b3",     n: 2, t: "Triff 2-mal, während Block 3 auf dem Eis ist", r: { c: 300 } },
  { id: "saves",  ev: "save",     n: 60, t: "Halte 60 Schüsse", r: { t: 150 } },
  { id: "so",     ev: "shutout",  n: 1, t: "Gewinne ein Spiel ohne Gegentor", r: { p: "kabine" } },
  { id: "pp",     ev: "g_pp",     n: 2, t: "Triff 2-mal in Überzahl", r: { c: 300 } },
  { id: "low2",   ev: "ga2",      n: 2, t: "Kassiere in 2 Spielen höchstens 2 Tore", r: { s: 8 } },
  { id: "tac",    ev: "tactic",   n: 6, t: "Spiele 6 Taktiken aus", r: { s: 6 } },
  { id: "up3",    ev: "sharpen",  n: 3, t: "Schleife 3-mal eine Karte", r: { c: 300 } },
  { id: "lvl",    ev: "level",    n: 4, t: "Steigere deine Spieler um 4 Level", r: { p: "holz" } },
  { id: "chest",  ev: "chest",    n: 2, t: "Öffne 2 Truhen", r: { t: 160 } },
  { id: "market", ev: "market",   n: 2, t: "Mach 2 Geschäfte auf dem Transfermarkt", r: { c: 250 } },
  { id: "trade",  ev: "trade",    n: 1, t: "Erfülle eine Tauschaufgabe", r: { s: 8 } },
  { id: "cup",    ev: "cup",      n: 1, t: "Gewinne ein Pokalspiel", r: { p: "holz" } },
  { id: "event",  ev: "event",    n: 2, t: "Gewinne 2 Spiele im Wochenevent", r: { t: 160 } },
  { id: "packs",  ev: "pack",     n: 3, t: "Öffne 3 Packs", r: { s: 8 } },
  { id: "chem",   ev: "chem80",   n: 1, t: "Bring einen Block auf 80 Chemie und gewinne", r: { p: "klub" } },
];
