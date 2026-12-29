// Englische Version: Der Quelltext bleibt deutsch, die Anzeige wird Text für Text übersetzt.
// Eine Zeile je Eintrag, links Deutsch, rechts Englisch. {0} steht für eingesetzte Werte.
"use strict";
const EN_TEXT = `
Polarkreis-Liga|Arctic Circle League
Walrosse|Walruses
Laternen|Lanterns
Narwale|Narwhals
Irrlichter|Wisps
Steinböcke|Ibexes
Salamander|Salamanders
Ambosse|Anvils
Eulen|Owls
Tannen|Firs
Anker|Anchors
Blitze|Bolts
Gipfel|Peaks
Rotpelze|Redfurs
Käuze|Screechers
Kutter|Cutters
Brandungshalle|Breaker Arena
Halle Schacht 9|Shaft 9 Arena
Fjordpalast|Fjord Palace
Nebelring|Fog Ring
Gipfelstadion|Summit Stadium
Kesselarena|Cauldron Arena
Hammerwerk|Hammer Works
Heimeis|Home Ice
Gast|Guest
Fuchs|Fox
Eule|Owl
Tanne|Fir
Blitz|Bolt
Bullyrot|Face-off red
Tiefsee|Deep sea
Tannengrün|Fir green
Schwarzeis|Black ice
Koralle|Coral
Fliederfrost|Lilac frost
Bernstein|Amber
Gletscher|Glacier
LF|LW
RF|RW
V|D
T|G
Center|Center
Linker Flügel|Left wing
Rechter Flügel|Right wing
Verteidiger|Defender
Torhüter|Goalie
Alle Positionen|All positions
Tempo|Speed
Schuss|Shooting
Pass|Passing
Technik|Skill
Körper|Strength
Abwehr|Defense
Reflexe|Reflexes
Fanghand|Glove
Stockhand|Blocker
Stellung|Positioning
Beweglichkeit|Agility
Nerven|Nerves
Spielmacher|Playmaker
Bereitet Chancen vor. Stark neben einem Scharfschützen.|Sets up chances. Strong next to a sniper.
Scharfschütze|Sniper
Trifft auch aus schlechten Winkeln. Braucht einen Spielmacher.|Scores from bad angles too. Needs a playmaker.
Kraftpaket|Power forward
Schafft Platz vor dem Tor. Stark neben einem Wirbelwind.|Clears space in front of the net. Strong next to a speedster.
Wirbelwind|Speedster
Überläuft Abwehrreihen. Stark neben einem Kraftpaket.|Skates past defenses. Strong next to a power forward.
Dauerläufer|Workhorse
Verliert langsamer Kraft und hilft hinten aus.|Tires more slowly and helps out at the back.
Abräumer|Stopper
Hält das eigene Tor frei. Stark neben einem Spielöffner.|Keeps the crease clear. Strong next to a puck mover.
Spielöffner|Puck mover
Leitet Angriffe von hinten ein. Stark neben einem Abräumer.|Starts attacks from the back. Strong next to a stopper.
Allrounder|All-rounder
Ohne Schwäche, passt in jedes Paar.|No weaknesses, fits into any pair.
Reflexwunder|Reflex ace
Pariert, was eigentlich drin ist.|Saves shots that should have gone in.
Ruhepol|Rock
Steht immer richtig und lässt sich nicht aus der Ruhe bringen.|Always in the right spot and never rattled.
Stahl|Steel
Frost|Frost
Ewiges Eis|Eternal Ice
Hoch pressen|High press
Der Gegner verliert im Aufbau öfter die Scheibe. Dein Block ermüdet schneller.|Your opponent loses the puck more often on the breakout. Your line tires faster.
Neutrale Falle|Neutral trap
In der Mitte ist kein Durchkommen. Beide Teams haben weniger Chancen.|Nobody gets through the middle. Both teams have fewer chances.
Auszeit|Time-out
Alle Blöcke erhalten sofort 35 Kraft. Das Momentum steht wieder auf null.|Every line gets 35 energy right away. Momentum goes back to zero.
Dauerfeuer|Rapid fire
Dein Team schießt aus jeder Lage und setzt bei Abprallern nach.|Your team shoots from anywhere and chases every rebound.
Konterfalle|Counterattack
Nach Scheibengewinnen bist du deutlich gefährlicher.|You are far more dangerous after winning the puck.
Körperspiel|Physical play
Mehr gewonnene Zweikämpfe, aber höheres Strafrisiko.|More battles won, but a higher risk of penalties.
Kabinenansprache|Pep talk
Das Momentum springt sofort auf deine Seite.|Momentum swings to your side at once.
Eismauer|Ice wall
Dein Torhüter wächst für kurze Zeit über sich hinaus.|Your goalie plays out of this world for a short while.
Überzahltrick|Power-play trick
Ein einstudierter Spielzug. Wirkt nur in Überzahl, dann aber stark.|A rehearsed play. Only works on the power play, but then it really works.
Fliegender Wechsel|Change on the fly
Pausierende Blöcke erholen sich doppelt so schnell.|Resting lines recover twice as fast.
Kabinen-Pack|Locker Room Pack
Solider Nachschub für die hinteren Blöcke.|Solid depth for your back lines.
Klub-Pack|Club Pack
Vier Karten eines Klubs deiner Wahl. Ideal für mehr Chemie.|Four cards from a club of your choice. Great for chemistry.
Flutlicht-Pack|Floodlight Pack
Mindestens eine Polar-Karte liegt sicher im Eis.|At least one Polar card is guaranteed to be in the ice.
Polarnacht-Pack|Polar Night Pack
Kein Stahl, dafür die besten Aussichten auf Aurora.|No Steel, and the best odds for Aurora.
Kabinentruhe|Locker Chest
Eine Kabinentruhe|A Locker Chest
Alte Holzkiste mit zwei Spielerkarten.|An old wooden box with two player cards.
Eisentruhe|Iron Chest
Eine Eisentruhe|An Iron Chest
Eine Karte ist mindestens Frost.|One card is Frost or better.
Gletschertruhe|Glacier Chest
Eine Gletschertruhe|A Glacier Chest
Eine Karte ist mindestens Polar.|One card is Polar or better.
Polarlichttruhe|Aurora Chest
Eine Polarlichttruhe|An Aurora Chest
Die seltenste Truhe. Kein Stahl, große Aurora-Chance.|The rarest chest. No Steel, big Aurora odds.
Gewinne {0} Spiele|Win {0} games
Erziele {0} Tore|Score {0} goals
Triff 4-mal mit Scharfschützen|Score 4 goals with snipers
Triff 3-mal mit Kraftpaketen|Score 3 goals with power forwards
Sammle 5 Vorlagen mit Spielmachern|Get 5 assists from playmakers
Triff 2-mal mit Verteidigern|Score 2 goals with defenders
Triff 2-mal, während Block 3 auf dem Eis ist|Score 2 goals while line 3 is on the ice
Halte 60 Schüsse|Make 60 saves
Gewinne ein Spiel ohne Gegentor|Win a game with a shutout
Triff 2-mal in Überzahl|Score 2 power-play goals
Kassiere in 2 Spielen höchstens 2 Tore|Concede 2 goals or fewer in 2 games
Spiele 6 Taktiken aus|Play 6 tactics
Schleife 3-mal eine Karte|Sharpen a card 3 times
Steigere deine Spieler um 4 Level|Raise your players by 4 levels
Öffne 2 Truhen|Open 2 chests
Mach 2 Geschäfte auf dem Transfermarkt|Make 2 deals on the transfer market
Erfülle eine Tauschaufgabe|Complete a trade-in
Gewinne ein Pokalspiel|Win a cup game
Gewinne 2 Spiele im Wochenevent|Win 2 games in the weekly event
Öffne 3 Packs|Open 3 packs
Bring einen Block auf 80 Chemie und gewinne|Get a line to 80 chemistry and win
Legende|Legend
Jahrhunderttalent|Generational talent
Riesentalent|Huge talent
Hat noch viel vor sich|Big future ahead
Fast ausgereift|Almost at the peak
Ausgereift|Fully developed
Zuspiel und Abschluss|Passer and finisher
Platz und Tempo|Space and speed
Dauerläufer hilft aus|Workhorse helps out
Drei verschiedene Stürmer|Three different forwards
Abwehrpaar ergänzt sich|Defense pair clicks
Allrounder in der Abwehr|All-rounder on defense
1 Klubverbindung|1 club link
{0} Klubverbindungen|{0} club links
Legende im Block|Legend on the line
Trainer: Teamgeist|Coach: team spirit
Falsche Position|Out of position
1 Falsche Position|1 out of position
{0} falsche Positionen|{0} out of position
Block unvollständig|Line incomplete
Spieltag {0} von {1}|Matchday {0} of {1}
Spieltag {0}|Matchday {0}
Spieltag {0}: {1}|Matchday {0}: {1}
Achtelfinale|Round of 16
Viertelfinale|Quarterfinal
Halbfinale|Semifinal
Finale|Final
{0}, Spiel {1}|{0}, game {1}
Halbfinale, Spiel {0}|Semifinal, game {0}
Finale, Spiel {0}|Final, game {0}
Taler|Thalers
1 Taler|1 thaler
{0} Taler|{0} thalers
Eisspäne|Ice shavings
{0} Eisspäne|{0} ice shavings
Späne|Shavings
{0} Späne|{0} shavings
{0} Span|{0} shaving
Trainingspunkte|Training points
{0} Trainingspunkte|{0} training points
{0} für {1} Trainingspunkte um ein Level steigern|Raise {0} one level for {1} training points
Hattrick|Hat Trick
Drei Tore in einem Spiel|Three goals in one game
Taktgeber|Conductor
Vier Vorlagen in einem Spiel|Four assists in one game
Eiswand|Brick Wall
Zu null mit mindestens 20 Paraden|A shutout with at least 20 saves
Wochenheld|Weekly Hero
Bester Spieler bei fünf Siegen im Wochenevent|Best player over five weekly event wins
Pokalheld|Cup Hero
Bester Spieler im gewonnenen Pokalfinale|Best player in a cup final you win
Meisterheld|Title Hero
Bester Spieler im Spiel, das den Titel bringt|Best player in the game that wins the title
Angriffswelle|All-out Attack
Angriff +{0}, Abwehr -1|Offense +{0}, defense -1
Betonabwehr|Concrete Defense
Abwehr +{0}, Angriff -1|Defense +{0}, offense -1
Lange Lunge|Deep Lungs
Blöcke ermüden {0} % langsamer|Lines tire {0}% more slowly
Teamgeist|Team Spirit
+{0} Chemie in jedem Block|+{0} chemistry on every line
Torwartschule|Goalie School
Alle Werte deines Torhüters +{0}|All of your goalie's ratings +{0}
Talentschmiede|Talent Forge
{0} % mehr Erfahrung aus Spielen|{0}% more experience from games
Taktiktüftler|Tactics Nerd
Taktiken wirken {0} % länger|Tactics last {0}% longer
Überzahlplan|Power-play Plan
In Überzahl sitzt jeder Schuss {0} % öfter|Every power-play shot goes in {0}% more often
Einheizer|Fire Starter
Momentum zum Start und {0} % mehr Glut|Momentum at puck drop and {0}% more heat
Kassenwartin|Treasurer
{0} % mehr Taler nach Spielen|{0}% more thalers after games
Mit dem nächsten Stern: {0}.|With the next star: {0}.
Tribüne|Grandstand
Mehr Zuschauer lassen bei Heimspielen die Kasse klingeln.|More fans mean more money at home games.
+{0} Taler je Heimspiel|+{0} thalers per home game
Ofenhaus|Stove House
Ein größerer Ofen taut deine Truhen schneller auf.|A bigger stove thaws your chests faster.
+{0} % Glut|+{0}% heat
Trainingshalle|Training Hall
Bessere Übungen, schnellere Fortschritte.|Better drills, faster progress.
+{0} % Erfahrung|+{0}% experience
Jugendakademie|Youth Academy
Zu jeder neuen Saison rückt Nachwuchs in deinen Kader.|Young players join your squad at the start of every season.
{0} Talente mit Potenzial ab {1}|{0} prospects with potential {1} or higher
{0} Talent mit Potenzial ab {1}|{0} prospect with potential {1} or higher
Scoutbüro|Scouting Office
Mehr Angebote auf dem Transfermarkt, und Wunschspieler tauchen eher auf.|More offers on the transfer market, and wanted players turn up sooner.
{0} Angebote mehr|{0} more offers
{0} Angebot mehr|{0} more offer
Frisch gefroren|Freshly Frozen
Ab nach Norden|Heading North
Lichterjagd|Chasing Lights
Klubtreue|Club Loyalty
Stabwechsel|Passing the Baton
Quer durch die Liga|Across the League
5 Stahl-Karten|5 Steel cards
5 Frost-Karten|5 Frost cards
4 Polar-Karten|4 Polar cards
3 Aurora-Karten|3 Aurora cards
Eine Frost-Karte|A Frost card
Eine Polar-Karte|A Polar card
Eine Aurora-Karte|An Aurora card
Eine Legende|A legend
Ein Klub-Pack|A Club Pack
4 Karten eines Klubs, mindestens Frost|4 cards from one club, Frost or better
3 Spieler ab 31 Jahren, mindestens Frost|3 players aged 31 or older, Frost or better
Ein Talent bis 22 mit Potenzial ab 85|A prospect up to 22 with potential 85 or higher
Je eine Karte aus allen 7 Klubs|One card from each of the 7 clubs
{0}. {1} wartet auf dich.|{0}. {1} is waiting for you.
Nordlicht-Pokal|Northern Lights Cup
Jugend forsch|Young Guns
Nur Spieler unter 23 Jahren.|Only players under 23.
Dünne Luft|Thin Air
Alle Blöcke ermüden fast doppelt so schnell.|All lines tire almost twice as fast.
Eiserne Reserve|Iron Reserve
Nur Stahl- und Frost-Karten.|Only Steel and Frost cards.
Offener Schlagabtausch|Shootout Show
Beide Teams schießen aus allen Lagen.|Both teams shoot from anywhere.
Alte Hasen|Old Hands
Nur Spieler ab 29 Jahren.|Only players aged 29 or older.
Volle Strafbank|Packed Penalty Box
Dreimal so viele Strafzeiten wie sonst.|Three times as many penalties as usual.
Die zweite Garde|The Second String
Niemand aus deiner Stammaufstellung.|Nobody from your regular lineup.
Blitzturnier|Blitz Tournament
Jedes Drittel dauert nur zehn Minuten.|Every period lasts only ten minutes.
Private Liga|Private league
Leihe|On loan
Letzte Saison|Last season
fehlt noch|missing
Potenzial {0}|Potential {0}
Stärke {0}|Rating {0}
Zentrale|Home
Team|Team
Markt|Market
Album|Album
Liga|League
Bereiche|Sections
Einstellungen|Settings
Schließen|Close
Ihr seid Meister!|You are champions!
Titel geht an {0}|{0} take the title
Erst noch Pokal spielen|Play the cup first
Saison {0} ist vorbei|Season {0} is over
Saison {0}|Season {0}
Platz {0} in der Hauptrunde.|Place {0} in the regular season.
Dafür gibt es {0} Taler und ein {1}.|That earns you {0} thalers and a {1}.
Danach werden alle Spieler ein Jahr älter.|After that, every player turns a year older.
Neue Saison beginnen|Start new season
{0} · Heimspiel|{0} · Home game
{0} · auswärts, {1}|{0} · Away at {1}
Heimspiel|Home game
auswärts, {0}|Away at {0}
Gegen {0}|Against {0}
Bei {0}|At {0}
Aufs Eis|Hit the ice
Nur Ergebnis|Result only
gewonnen|won
verloren|lost
Abholen|Claim
So läuft es|How it works
Drei Fünferblöcke, ein Torhüter. Auf dem Eis verliert jeder Block Kraft. Wechsle rechtzeitig, spiele deine vier Taktiken im richtigen Moment und sammle mit Siegen Truhen, Taler und Erfahrung für deine Spieler.|Three lines of five, one goalie. Every line loses energy on the ice. Change in time, play your four tactics at the right moment, and win chests, thalers and experience for your players.
Aufgaben|Tasks
Ganze Liga|Full league
S|W
SV|OTW
NV|OTL
N|L
Klub|Club
Sp|GP
Tore|Goals
Pkt|Pts
{0} Pkt|{0} pts
Karte wählen|Choose a card
Eigentlich {0}|Really {0}
Block {0}|Line {0}
, Block {0}|, line {0}
Chemie {0}|Chemistry {0}
Chemie in Block {0}|Chemistry on line {0}
Wählen|Choose
Teamstärke {0}|Team rating {0}
Teamstärke jetzt {0}|Team rating now {0}
Beste Aufstellung|Best lineup
Verändert jeden Wert im Block um {0}.|Changes every rating on this line by {0}.
Taktikbrett|Tactics board
{0} von {1}|{0} of {1}
von {0}|of {0}
Vier Taktiken nimmst du mit, jede wirkt einmal pro Spiel. Neue gibt es im Markt bei den Packs.|You take four tactics with you, each works once per game. Find new ones in the market next to the packs.
Spielt gerade, Details|Playing now, details
Spielt gerade,|Playing now,
Du hast keine weitere passende Karte. Öffne ein Pack!|You have no other matching card. Open a pack!
Sortiert danach, was deinem Team am meisten hilft. Steht die Karte schon im Team, tauschen beide den Platz.|Sorted by what helps your team most. If a card is already in the lineup, the two swap places.
Aufgetaut|Thawed
Öffnen|Open
Sofort auftauen für {0} Taler|Thaw now for {0} thalers
Sofort|Now
Sofort {0}|Now {0}
Sofort kaufen für {0} Taler|Buy now for {0} thalers
An den Ofen|To the stove
{0} von {1} Glut|{0} of {1} heat
Am Ofen|At the stove
Freier Platz.|Free spot.
Noch keine Truhe da. Für jeden Sieg bekommst du eine, manchmal auch nach Niederlagen.|No chest yet. You get one for every win, and sometimes after a loss too.
Zu den Truhen|To the chests
{0} ist aufgetaut|{0} has thawed
{0} am Ofen|{0} at the stove
Truhe öffnen|Open chest
Spiele, Tore und Siege heizen ein.|Games, goals and wins add heat.
{0} von {1} Glut.|{0} of {1} heat.
Alle Truhen|All chests
Außerdem wartet eine Belohnung.|There is also a reward waiting.
Außerdem warten {0} Belohnungen.|There are also {0} rewards waiting.
{0} öffnen|Open {0}
{0} von {1} möglich|{0} of {1} possible
Alle Spieler in deiner Aufstellung sind ausgereift.|Every player in your lineup is fully developed.
Einsätze, Tore und Siege bringen von allein Erfahrung. Trainingspunkte aus Truhen beschleunigen das.|Games, goals and wins bring experience on their own. Training points from chests speed things up.
Deine Belohnungen|Your rewards
Truhen gibt es nach Siegen, ab und zu auch nach Niederlagen.|You get chests after wins, and now and then after losses.
{0} bis {1}|{0} to {1}
{0} je Karte|{0} per card
{0} % je Karte|{0}% per card
Karten|Cards
Karte|Card
Fund nach Sieg|Found after a win
Truhen am Ofen|Chests at the stove
Jedes Ligaspiel gibt {0} Glut, jedes Tor {1}, ein Sieg {2} dazu.|Every league game gives {0} heat, every goal {1}, a win adds {2}.
Was steckt in welcher Truhe?|What is in each chest?
{0} Karten.|{0} cards.
Ziehungsquoten|Drop rates
Je Karte. Mindestens eine Karte ist {0} oder besser.|Per card. At least one card is {0} or better.
Je Karte.|Per card.
Mindestens eine Karte ist {0} oder besser.|At least one card is {0} or better.
Neue Taktiken|New tactics
Packs kaufen|Buy packs
Nur für erspielte Taler, niemals für echtes Geld.|Only with thalers you earned, never with real money.
Tippe auf die Truhe.|Tap the chest.
Das Schloss gibt nach. Noch einmal!|The lock is giving way. Once more!
Tippe auf den Block, um das Eis zu brechen.|Tap the block to break the ice.
Es knackt schon!|It is cracking!
Noch ein Schlag!|One more hit!
Eis aufschlagen|Break the ice
doppelt, 600 Taler|duplicate, 600 thalers
Trainer mit neuem Stern|Coach with a new star
Neuer Trainer|New coach
Neu, Potenzial {0}|New, potential {0}
Doppelt, {0}-mal da|Duplicate, you have {0}
Karte {0} aufdecken|Reveal card {0}
Deck deine Karten auf|Reveal your cards
Alle aufdecken|Reveal all
Eine neue Karte|One new card
{0} neue Karten|{0} new cards
Alles schon im Album|All in your album already
Doppelte schleifen|Grind duplicate
{0} Doppelte schleifen|Grind {0} duplicates
Nächste Truhe öffnen|Open next chest
Einsortieren|Add to album
Alle eigenen|All of mine
Alle deine Karten|All your cards
Sonderkarten|Special cards
Sonderkarte|Special card
Legende {0}|Legend {0}
{0} Karten|{0} cards
1 Karte|1 card
{0}, abgeholt|{0}, claimed
{0} abholen|Claim {0}
Nach Stärke|By rating
Nach Potenzial|By potential
Nach Alter|By age
Nach Name|By name
Nur eigene|Owned only
Hier ist noch nichts.|Nothing here yet.
Öffne dein erstes Pack.|Open your first pack.
Ändere die Filter.|Change the filters.
Name suchen|Search by name
Position|Position
Sortierung|Sort order
{0} von {1} Karten im Album|{0} of {1} cards in the album
Legenden altern nicht|Legends do not age
Letzte Saison vor dem Abschied|Last season before retirement
Baut im Alter langsam ab|Slowly declining with age
Lernt im Sommer von allein dazu|Still improves over the summer
In den besten Jahren|In their prime
{0} von {1} Erfahrung bis zum nächsten Level|{0} of {1} experience to the next level
So weit wie möglich|As far as possible
+1 Schliff|+1 sharpness
Schliff {0}|Sharpness {0}
Zählt über das Potenzial hinaus|Counts beyond potential
Volles Potenzial erreicht. Weitere Erfahrung wird zur Hälfte zu Trainingspunkten für andere.|Full potential reached. Half of any further experience turns into training points for others.
Schärfer geht es nicht.|It cannot get any sharper.
Jahre|Age
Spiele|Games
Vorlagen|Assists
1 Tor|1 goal
{0} Tore|{0} goals
1 Vorlage|1 assist
{0} Vorlagen|{0} assists
{0} Paraden|{0} saves
{0}-Karte. {1}.|{0} card. {1}.
Leihspieler helfen nur im Wochenevent aus.|Loan players only help out in the weekly event.
Diese Karte fehlt dir noch.|You do not have this card yet.
Du bekommst sie für eine volle Albumseite der {0} oder mit viel Glück aus einem Pack.|You get it for a full {0} album page, or with a lot of luck from a pack.
Am ehesten steckt sie in einem Klub-Pack der {0}.|Your best bet is a {0} Club Pack.
{0} · {1} · Nr. {2}|{0} · {1} · No. {2}
Tabelle|Standings
Playoffs|Playoffs
Pokal|Cup
Wochenevent|Weekly event
Freunde|Friends
Scorer|Scorers
Ruhmeshalle|Hall of Fame
Nächster Spieltag|Next matchday
Hauptrunde beendet|Regular season over
Du hast sie auf Platz {0} abgeschlossen.|You came in at number {0}.
Meister|Champions
Platz {0}|Place {0}
Frühere Saisons|Earlier seasons
{0}, Saison {1}|{0}, season {1}
Die ersten vier ziehen in die Playoffs ein. Drei Punkte für einen Sieg, zwei nach Verlängerung.|The top four make the playoffs. Three points for a win, two after overtime.
Wenn heute Schluss wäre|If the season ended today
Gespielt wird auf zwei Siege.|First to two wins.
Meister: {0}|Champions: {0}
Spieler|Player
Vorl.|Assists
Noch ist kein Tor gefallen.|No goals yet.
Beste Scorer|Top scorers
{0} Spiele, bis Saison {1}|{0} games, until season {1}
Noch ist die Halle leer. Spieler ab 35 kündigen irgendwann ihre letzte Saison an.|The hall is still empty. Players aged 35 and up will announce their last season at some point.
Wer bei dir die Schlittschuhe an den Nagel hängt, bekommt hier seinen Platz.|Everyone who hangs up their skates at your club gets a place here.
Dein Team-Code|Your team code
Code deines Gegners|Your opponent's code
Schick ihn Freunden. Er enthält nur Klubname, Wappen und deine 16 Karten.|Send it to friends. It only contains your club name, crest and your 16 cards.
Code kopieren|Copy code
Freunde herausfordern|Challenge friends
Füge einen Code ein und spiele gegen dieses Team, ganz ohne Server oder Konto.|Paste a code and play against that team, no server or account needed.
Duell starten|Start duel
Karriereende:|Retired:
{0} steht jetzt in deiner Ruhmeshalle.|{0} is now in your Hall of Fame.
{0} stehen jetzt in deiner Ruhmeshalle.|{0} are now in your Hall of Fame.
Aus deiner Jugendakademie:|From your youth academy:
Neue Talente in den Packs:|New prospects in packs:
Ein Jahr später|One year later
{0} Taler Prämie sind auf dem Konto, das {1} liegt bei deinen Belohnungen.|{0} thalers in prize money are in your account, and the {1} is with your rewards.
Die Konkurrenz hat aufgerüstet.|The competition has upgraded.
Stärker geworden|Improved
Nachgelassen|Declined
Niemand|Nobody
Weiter geht's|Carry on
An|On
Aus|Off
Sicherung|Backup
Sicherung hier einfügen|Paste backup here
Sicherung einfügen|Paste backup
Sprache|Language
Ton|Sound
Spielstand sichern|Back up your save
Dein Stand liegt nur in diesem Browser. Kopiere den Text und bewahre ihn auf, zum Beispiel vor einem Gerätewechsel.|Your save only lives in this browser. Copy the text and keep it safe, for example before you switch devices.
Sicherung kopieren|Copy backup
Spielstand laden|Load a save
Laden|Load
Neu anfangen|Start over
Löscht Klub, Karten und Saison auf diesem Gerät.|Deletes your club, cards and season on this device.
Spielstand löschen|Delete save
Alle Klubs, Spieler, Wappen und Bilder sind frei erfunden. Ähnlichkeiten mit echten Personen oder Vereinen sind nicht beabsichtigt. Kein Konto, keine Werbung, kein Tracking. Schriften: Sofia Sans und Familjen Grotesk, Open Font License.|All clubs, players, crests and images are made up. Any resemblance to real people or clubs is unintended. No account, no ads, no tracking. Fonts: Sofia Sans and Familjen Grotesk, Open Font License.
Sammle Spielerkarten, forme drei Blöcke und führe deinen Klub aus der Tundra-Liga bis ganz nach oben.|Collect player cards, build three lines and lead your club from the Tundra League all the way to the top.
Ort|Town
Name|Name
Wappen|Crest
Wappen {0}|Crest: {0}
Farben|Colors
Klub gründen|Found your club
Sicherung laden|Load backup
Willkommen, {0}!|Welcome, {0}!
16 Karten stehen schon für dich im Kader, das sind die fünf besten.|16 cards are already on your roster. These are the best five.
{0} ist dein erster Star.|{0} is your first star.
Dazu bekommst du ein Kabinen-Pack, und am Ofen taut schon deine erste Truhe.|You also get a Locker Room Pack, and your first chest is already thawing at the stove.
Erstes Pack öffnen|Open first pack
Zur Zentrale|Go to home
{0} gewinnt das Bully.|{0} wins the face-off.
Bully geht an {0}.|Face-off goes to {0}.
{0} findet den freien Mann.|{0} finds the open man.
Schöner Pass, {0} hat die Scheibe.|Nice pass, {0} has the puck.
{0} übernimmt.|{0} takes over.
Quer gelegt auf {0}.|Cross-ice to {0}.
{0} zieht mit Tempo durch.|{0} drives through at full speed.
{0} hält die Scheibe eng am Schläger.|{0} keeps the puck tight on the stick.
{0} sucht die Lücke.|{0} looks for a gap.
{0} fängt den Pass ab!|{0} intercepts the pass!
{0} klaut {1} die Scheibe.|{0} steals the puck from {1}.
Ballverlust, {0} hat sie.|Turnover, {0} has it.
Scheibenverlust, {0} hat sie.|Turnover, {0} has it.
Rums! {0} räumt {1} ab.|Boom! {0} flattens {1}.
Harter Check von {0} gegen {1}.|Hard check by {0} on {1}.
{0} setzt den Körper ein, {1} liegt.|{0} uses the body, {1} is down.
{0} schießt knapp vorbei.|{0} shoots just wide.
{0} jagt die Scheibe an die Bande.|{0} fires the puck into the boards.
Der Schuss von {0} wird geblockt.|The shot by {0} is blocked.
{0} zieht ab, da ist ein Schoner im Weg.|{0} lets it rip, a pad is in the way.
{0} hält gegen {1}.|{0} stops {1}.
{0} zieht ab, {1} ist da.|{0} lets it rip, {1} is there.
{0} begräbt den Schuss von {1}.|{0} smothers the shot by {1}.
Was für eine Parade von {0} gegen {1}!|What a save by {0} on {1}!
{0} allein vor dem Tor, aber {1} macht zu!|{0} alone in front, but {1} shuts the door!
{0} lässt abprallen, die Scheibe ist noch heiß!|{0} gives up a rebound, the puck is still loose!
{0} scheitert, Nachschuss möglich!|{0} is denied, rebound chance!
Live-Spiel|Live game
Der Trainer wechselt die Blöcke für dich|The coach changes lines for you
Geschwindigkeit|Speed
Pause|Pause
Spiel verlassen|Leave game
1. Drittel|1st period
2. Drittel|2nd period
3. Drittel|3rd period
2. Drittel starten|Start 2nd period
3. Drittel starten|Start 3rd period
Verlängerung|Overtime
Torhüter raus|Pull goalie
Torhüter zurück|Goalie back in
Gleich fällt die Scheibe. Wechsle deine Blöcke, bevor ihre Kraft nachlässt.|The puck is about to drop. Change your lines before they run out of energy.
Autowechsel|Auto lines
Dein erstes Spiel|Your first game
Wechsle deine Blöcke.|Change your lines.
Wer auf dem Eis ist, verliert Kraft und wird schwächer. Auf der Bank erholen sich alle.|Whoever is on the ice loses energy and gets weaker. Everyone recovers on the bench.
Spiele Taktiken aus.|Play your tactics.
Jede wirkt einmal pro Spiel, also warte auf den richtigen Moment.|Each works once per game, so wait for the right moment.
Bestimme das Tempo.|Set the pace.
Pausiere oder beschleunige jederzeit. Mit „Autowechsel“ übernimmt dein Trainer.|Pause or speed up whenever you like. With “Auto lines” your coach takes over.
Los geht's|Let's go
Pfosten! {0} hat Pech.|Off the post! Bad luck for {0}.
Tor für {0}!|Goal for the {0}!
{0} trifft in Überzahl.|{0} scores on the power play.
{0} trifft.|{0} scores.
Überzahl für euch!|Power play for you!
Ihr seid in Unterzahl.|You are shorthanded.
Zwei Minuten für {0}: {1}.|Two minutes for {0}: {1}.
Haken|Hooking
Beinstellen|Tripping
Hoher Stock|High-sticking
Behinderung|Interference
Stockschlag|Slashing
Halten|Holding
{0} setzen auf „{1}“.|The {0} go with “{1}”.
{0} nehmen den Torhüter vom Eis!|The {0} pull their goalie!
Vorlage: {0}|Assist: {0}
Tor!|Goal!
{0}, {1}. Minute|{0}, minute {1}
{0} gegen {1}|{0} vs. {1}
Wechsel! Block {0} kommt aufs Eis.|Line change! Line {0} hits the ice.
Der Überzahltrick geht nur, wenn ihr einen Mann mehr auf dem Eis habt.|The power-play trick only works when you have an extra skater.
Weiter|Continue
Dein Trainer wechselt jetzt selbst.|Your coach is changing lines now.
Du wechselst die Blöcke wieder selbst.|You are changing lines yourself again.
Volles Risiko! Ein sechster Feldspieler kommt.|All in! A sixth skater comes on.
Der Torhüter ist zurück.|The goalie is back.
Spiel verlassen?|Leave the game?
Dieses Spiel zählt dann nicht. Du kannst es später von vorn beginnen.|This game will not count. You can start it again later.
Weiterspielen|Keep playing
Verlassen|Leave
Schüsse|Shots
Paraden|Saves
Checks|Hits
Strafminuten|Penalty minutes
Unentschieden, es gibt Verlängerung|All tied up, we go to overtime
Erste Pause|First intermission
Zweite Pause|Second intermission
Fünf Minuten, das nächste Tor entscheidet.|Five minutes, next goal wins.
Ihr führt. Achte auf frische Beine, dann bringt ihr das nach Hause.|You are ahead. Keep fresh legs out there and bring it home.
Ihr führt.|You are ahead.
Achte auf frische Beine, dann bringt ihr das nach Hause.|Keep fresh legs out there and bring it home.
Noch ist genug Zeit.|There is still plenty of time.
Hoch pressen oder Dauerfeuer kann das Spiel drehen.|High press or rapid fire can turn this around.
Alles offen.|Wide open.
Wer jetzt klüger wechselt, gewinnt.|Whoever changes lines smarter now will win.
In die Verlängerung|On to overtime
Block {0} ist am müdesten.|Line {0} is the most tired.
Links oben|Top left
Rechts oben|Top right
Links unten|Bottom left
Rechts unten|Bottom right
Durch die Schoner|Five-hole
Penaltyschießen|Shootout
Drei Schützen je Team. Schießt ihr, wähle die Ecke und achte darauf, wohin der Torhüter sich neigt. Schießt der Gegner, bestimmst du, welche Ecke dein Torhüter zumacht.|Three shooters per team. When you shoot, pick a corner and watch which way the goalie leans. When your opponent shoots, you decide which corner your goalie covers.
Ende|End
Los|Go
{0} läuft an|{0} skates in
{0} schießt, {1} hält|{0} shooting, {1} in goal
Wohin soll der Schuss?|Where do you shoot?
Die Scheibe liegt links, das deutet auf einen Schuss nach rechts hin.|The puck is on the left, which hints at a shot to the right.
Die Scheibe liegt rechts, das deutet auf einen Schuss nach links hin.|The puck is on the right, which hints at a shot to the left.
Welche Ecke machst du zu?|Which corner do you cover?
Drin!|It's in!
{0} verlädt den Torhüter.|{0} fools the goalie.
{0} verzieht!|{0} misses the net!
Gehalten von {0}.|Stopped by {0}.
{0} hält!|{0} makes the save!
Pokalsieger!|Cup winners!
Eine Runde weiter!|Through to the next round!
Drei Punkte!|Three points!
Sieg!|Win!
Knapp verloren|A narrow loss
Verloren|Lost
Tor|Goal
Vorlage|Assist
nach Penaltyschießen|after a shootout
nach Verlängerung|after overtime
{0} n. V.|{0} OT
Überzahl|power play
Alle Tore und Werte|All goals and stats
{0} fürs Ergebnis|{0} for the result
{0} für Tore|{0} for goals
{0} fürs Zu-null|{0} for the shutout
{0} Playoff-Bonus|{0} playoff bonus
{0} Zuschauer|{0} from ticket sales
Duelle sind Ehrensache und zählen nicht für die Liga.|Duels are for bragging rights and do not count in the league.
Die drei Besten|Three stars
Der Pokal gehört euch!|The cup is yours!
{0} gewonnen!|{0} won!
Aus im {0}.|Out in the {0}.
Aus im {0}|Out in the {0}
{0} Taler Prämie.|{0} thalers in prize money.
Dazu eine Gletschertruhe und ein Trainer.|Plus a Glacier Chest and a coach.
Sieg {0} von 5 im Wochenevent.|Win {0} of 5 in the weekly event.
Zwei Niederlagen, dieser Versuch ist vorbei.|Two losses, this run is over.
Die erste Niederlage. Noch eine ist zu viel.|Your first loss. One more is too many.
Belohnung: {0}.|Reward: {0}.
{0} wiederholt „{1}“, dafür gibt es 6 Späne.|{0} earns “{1}” again, that gives you 6 shavings.
Am Ofen ist kein Platz, dafür gibt es {0} Taler.|There is no room at the stove, so you get {0} thalers instead.
{0} gefunden!|{0} found!
+{0} Glut für den Ofen|+{0} heat for the stove
+{0} Glut für den Ofen.|+{0} heat for the stove.
{0} Truhen sind aufgetaut|{0} chests have thawed
eine Truhe ist aufgetaut|a chest has thawed
{0} und {1} weitere|{0} and {1} more
{0} (jetzt {1})|{0} (now {1})
Level-Aufstieg:|Level up:
Transfermarkt:|Transfer market:
Aufstellung|Lineup
Trainer|Coaches
Stadion|Stadium
Steht an deiner Bande|Behind your bench
Noch kein Trainer|No coach yet
Dein erster Trainer kostet nichts. Er gibt deinem Team einen eigenen Stil.|Your first coach is free and gives your team its own style.
Kostenlos anwerben|Hire for free
Anwerben|Hire
Trainer anwerben|Hire a coach
Du weißt vorher nicht, wer kommt: Alle zehn sind gleich wahrscheinlich. Kommt jemand doppelt, gibt es einen Stern mehr, höchstens drei.|You do not know who will come: all ten are equally likely. A duplicate adds a star, up to three.
Trainer stecken auch in Gletscher- und Polarlichttruhen. Der Pokalsieg bringt immer einen.|Coaches also turn up in Glacier and Aurora Chests. Winning the cup always brings one.
{0} von 10 Trainern|{0} of 10 coaches
Schon in Bestform|Already at their best
Ein Stern mehr!|One more star!
Willkommen an der Bande!|Welcome to the bench!
Mehr als drei Sterne gibt es nicht, dafür bekommst du {0} Taler.|Three stars is the maximum, so you get {0} thalers instead.
An die Bande holen|Put behind the bench
Jetzt|Now
Danach|Next
Bringt|Gives
Ausbauen|Upgrade
Bauen|Build
Voll ausgebaut|Fully upgraded
Stufe {0} von 5|Level {0} of 5
Dein Zuhause|Your home
Dein Stadiongelände|Your stadium grounds
Umbenennen|Rename
Truhen|Chests
Packs|Packs
Transfermarkt|Transfer market
Tauschen|Trade in
Hast du schon|You have this one
Fehlt dir noch|New for you
Dein Gebot|Your bid
Höchstgebot|Top bid
Du führst.|You are leading.
{0} führen.|{0} lead.
Endet nach 1 Spiel|Ends after 1 game
Endet nach {0} Spielen|Ends after {0} games
Bieten|Bid
Kaufen|Buy
{0}, Potenzial {1}|{0}, potential {1}
Marktwert|Market value
Noch 1 Spiel im Angebot|On offer for 1 more game
Noch {0} Spiele im Angebot|On offer for {0} more games
Zurückholen|Take back
Du bietest gerade nichts an.|You are not selling anything right now.
Bis zu {0} Karten passen gleichzeitig ins Schaufenster.|Up to {0} cards fit in the window at a time.
1 doppelte Karte im Regal.|1 duplicate on the shelf.
{0} doppelte Karten im Regal.|{0} duplicates on the shelf.
Verkaufe sie, schleife sie zu Spänen oder nutze sie für Tauschaufgaben.|Sell them, grind them into shavings or use them for trade-ins.
Alle verkaufen|Sell all
Alle schleifen|Grind all
Deine Scouts suchen|Your scouts are looking for
. Nach jedem Spiel kann ein Angebot auftauchen.|. An offer can turn up after any game.
Suche beenden|Stop searching
Tippe im Album auf eine fehlende Karte und schick deine Scouts los.|Tap a missing card in the album and send out your scouts.
Zum Album|To the album
Zuletzt|Recently
Der Markt bewegt sich nach jedem deiner Spiele.|The market moves after each of your games.
Deine Verkäufe|Your sales
Karte verkaufen|Sell a card
Wunschspieler|Wanted player
{0} für {1} Taler ersteigert|Won {0} for {1} thalers
Bei {0} überboten, dein Gebot ist zurück|Outbid on {0}, your bid was returned
{0} für {1} Taler verkauft|Sold {0} for {1} thalers
Niemand wollte {0}, die Karte ist zurück|Nobody wanted {0}, the card is back
Gebot für {0}|Bid for {0}
Je näher du am Marktwert von {0} Talern liegst, desto seltener wirst du überboten.|The closer you are to the market value of {0} thalers, the less often you get outbid.
Dann bekommst du dein Geld zurück.|If you do, you get your money back.
mindestens {0}|at least {0}
Sofortkauf {0}|Buy now {0}
Gebot abgeben|Place bid
{0}-mal doppelt|{0} spare
Wert {0}|Value {0}
Du hast gerade keine Karte übrig.|You have no card to spare right now.
Welche Karte willst du verkaufen?|Which card do you want to sell?
Doppelte stehen vorn. Karten aus deiner Aufstellung fehlen hier.|Duplicates come first. Cards in your lineup are not shown.
Günstig|Bargain
Hoch pokern|Aim high
Du verkaufst eine doppelte Karte.|You are selling a duplicate.
Das ist deine einzige Karte dieses Spielers. Level und Schliff gehen mit.|This is your only card of this player. Its level and sharpness go with it.
Chance je Spiel {0} %|{0}% chance per game
Dein Schaufenster ist gerade voll.|Your window is full right now.
Marktwert {0} Taler|Market value {0} thalers
Ein Angebot läuft {0} Spiele.|An offer runs for {0} games.
Findet sich niemand, kommt die Karte zurück.|If nobody buys, the card comes back.
Sofort verkaufen|Sell now
Karten wählen|Choose cards
{0} von {1} passenden|{0} of {1} matching
Nächste Saison wieder|Back next season
Einmal pro Saison|Once per season
Du gibst|You give
Du bekommst|You get
Tauschaufgaben|Trade-ins
Gib Karten ab und hol dir etwas Besseres. Deine Aufstellung bleibt unangetastet.|Hand in cards and get something better. Your lineup stays untouched.
Doppelt|Duplicate
Trainiert|Trained
Einzelstück|Only copy
{0} von {1} gewählt|{0} of {1} chosen
Automatisch wählen|Choose for me
{0}: {1} gegen {2}, Saison {3}|{0}: {1} against {2}, season {3}
+{0} auf alle Werte|+{0} to all ratings
Verkaufen|Sell
Als Wunschspieler suchen|Search for this player
Steht gerade auf dem Transfermarkt.|On the transfer market right now.
Große Abende|Big nights
Diese Karten kannst du nicht kaufen, nur erspielen. Deine Spieler verdienen sie mit großen Abenden und werden dadurch dauerhaft stärker.|You cannot buy these cards, only earn them. Your players get them for big nights and become stronger for good.
So verdienst du sie|How to earn them
Neue Sonderkarte|New special card
{0} bekommt dafür dauerhaft +{1} auf alle Werte.|{0} gets a permanent +{1} to all ratings.
Ihr habt den Pokal!|You won the cup!
Ausgeschieden|Knocked out
{0} ist bereit|{0} is ready
{0} nach Spieltag {1}|{0} after matchday {1}
Nächste Saison gibt es eine neue Chance.|You get another chance next season.
Der Pokal steht in deiner Vitrine.|The cup is in your trophy case.
Vier Runden, ein Pokal.|Four rounds, one cup.
Wochenevent, noch 1 Tag|Weekly event, 1 day left
Wochenevent, noch {0} Tage|Weekly event, {0} days left
Alle Belohnungen geholt|All rewards claimed
offen|open
{0} gegen {1}, Saison {2}|{0} vs. {1}, season {2}
Weiter nach Spieltag {0}|Continues after matchday {0}
16 Teams sind angetreten, ihr habt alle geschlagen.|16 teams entered and you beat them all.
Den Pokal holen {0}.|The cup goes to {0}.
Ihr geht mit Stärke {0} ins Spiel, der Gegner mit {1}.|You go in with a rating of {0}, your opponent with {1}.
Im {0} wartet {1}.|{1} are waiting in the {0}.
Wer verliert, ist raus.|Lose and you are out.
Extra für den Sieger|Bonus for the winner
Gletschertruhe und Trainer|Glacier Chest and coach
Zurück zum Event|Back to the event
Regel: {0}|Rule: {0}
Besiegt|Beaten
Geholt|Claimed
Fünf Siege, das Event ist geschafft!|Five wins, you completed the event!
Zwei Niederlagen, nach einem Sieg ist Schluss.|Two losses, it is over after one win.
Zwei Niederlagen, nach {0} Siegen ist Schluss.|Two losses, it is over after {0} wins.
Neuer Versuch|Try again
Noch eine Niederlage, dann ist Schluss.|One more loss and it is over.
Eine Niederlage ist erlaubt, bei der zweiten ist Schluss.|You may lose once, the second loss ends the run.
Gegen {0}: Stärke {1} gegen {2}.|Against {0}: rating {1} vs. {2}.
Aufstellung ändern|Change lineup
Ein Leihspieler füllt die Lücken, weil dir passende Karten fehlen.|One loan player fills the gap because you are short on matching cards.
{0} Leihspieler füllen die Lücken, weil dir passende Karten fehlen.|{0} loan players fill the gaps because you are short on matching cards.
Alle Plätze sind mit deinen eigenen Karten besetzt.|Every spot is filled with your own cards.
Dein Event-Team|Your event team
So funktioniert es|How it works
Jede Woche gelten andere Regeln.|The rules change every week.
Fünf Gegner, jeder ist stärker als der letzte.|Five opponents, each stronger than the last.
Belohnungen gibt es einmal pro Woche, Versuche so oft du willst.|Rewards once a week, as many tries as you like.
Mit dem fünften Sieg wird dein bester Spieler zum Wochenhelden und bekommt eine Sonderkarte.|With the fifth win your best player becomes the Weekly Hero and gets a special card.
{0} Teams, beendet|{0} teams, finished
{0} Teams, Spieltag {1} von {2}|{0} teams, matchday {1} of {2}
Noch keine Liga. Gründe eine oder füge einen Liga-Code ein.|No league yet. Start one or paste a league code.
Zum Beispiel Bürorunde|For example Office League
Liga-Code|League code
Private Liga gründen|Start a private league
Sammle die Team-Codes deiner Freunde, drei bis acht Teams passen hinein. Dein eigener Code steht schon drin.|Collect team codes from your friends, three to eight teams fit in. Your own code is already there.
Name der Liga|League name
Team-Codes, einer pro Zeile|Team codes, one per line
Liga gründen|Start league
Deine Ligen|Your leagues
Liga-Code einfügen|Paste a league code
Mit demselben Code sehen alle dieselben Ergebnisse, ganz ohne Server.|With the same code everyone sees the same results, no server needed.
Beitreten|Join
Ersten Spieltag starten|Start first matchday
Bis zum Ende|Play to the end
Meister der Liga|League champions
Gleich geht es los|About to start
Jeder spielt gegen jeden, einmal zu Hause und einmal auswärts.|Everyone plays everyone, once at home and once away.
Beste Torschützen|Top goal scorers
Alle Ligen|All leagues
Tabelle nach Spieltag {0}|Standings after matchday {0}
Freunde einladen|Invite friends
Schick diesen Liga-Code herum. Wer ihn einfügt, sieht dieselbe Tabelle und dieselben Ergebnisse. Mit neuen Aufstellungen gründet ihr einfach die nächste Runde.|Share this league code. Anyone who pastes it sees the same standings and the same results. With new lineups you simply start the next round.
Liga-Code kopieren|Copy league code
Neue Runde vorbereiten|Prepare next round
Liga löschen|Delete league
Biete auf Spieler, die dir fehlen, und verkaufe deine doppelten Karten.|Bid on players you are missing and sell your duplicates.
Mach aus fünf Frost-Karten eine Polar-Karte oder hol dir sogar eine Legende.|Turn five Frost cards into a Polar card, or even get a legend.
Hattrick, Eiswand, Pokalheld: Große Abende machen deine Spieler dauerhaft stärker.|Hat Trick, Brick Wall, Cup Hero: big nights make your players stronger for good.
Zehn Trainer mit eigenem Stil. Der erste kostet nichts.|Ten coaches, each with their own style. The first is free.
Baue fünf Gebäude aus und sieh deiner Arena beim Wachsen zu.|Upgrade five buildings and watch your arena grow.
Pokal und Wochenevent|Cup and weekly event
Ein Turnier pro Saison und jede Woche andere Regeln.|One tournament per season and new rules every week.
Spiele mit den Team-Codes deiner Freunde eine eigene Tabelle aus.|Play your own league table with your friends' team codes.
Neu in Eiszeit|New in Eiszeit
Doppelte Karten bleiben ab jetzt im Regal, bis du sie verkaufst, tauschst oder zu Spänen schleifst.|Duplicates now stay on the shelf until you sell them, trade them in or grind them into shavings.
Trainer aussuchen|Get a coach
{0} übernimmt|{0} takes over
{0} ist jetzt auf Stufe {1}|{0} is now level {1}
Name des Stadions|Stadium name
Wie soll dein Stadion heißen?|What should your stadium be called?
Speichern|Save
Dein Gebot über {0} Taler steht|Your bid of {0} thalers is in
Die Karte steht im Schaufenster|The card is in the window
Verkauft für {0} Taler|Sold for {0} thalers
{0} Späne dazu|{0} shavings added
Deine Scouts sind unterwegs|Your scouts are on their way
Die Suche ist beendet|The search is over
Drei bis acht gültige Team-Codes braucht eine Liga|A league needs three to eight valid team codes
Dieser Liga-Code passt nicht. Prüfe, ob er vollständig ist.|This league code does not work. Check that it is complete.
Tausche die Codes aus und gründe die neue Runde|Swap in the new codes and start the next round
Liga löschen?|Delete league?
Sie verschwindet nur bei dir. Mit dem Liga-Code kannst du sie jederzeit zurückholen.|It only disappears for you. You can bring it back with the league code at any time.
Löschen|Delete
Behalten|Keep
Deine Aufstellung hat noch Lücken|Your lineup still has gaps
Kopiert|Copied
Text ist markiert, bitte selbst kopieren|Text selected, please copy it yourself
{0} ist jetzt eine Aurora-Karte!|{0} is now an Aurora card!
{0} ist jetzt eine {1}-Karte!|{0} is now a {1} card!
{0} hat jetzt Stärke {1}|{0} is now rated {1}
{0} erhalten|{0} received
Besser geht es mit diesen Karten nicht|It does not get better with these cards
{0} liegt auf dem Taktikbrett|{0} is on your tactics board
Dieser Code passt nicht. Prüfe, ob er vollständig ist.|This code does not work. Check that it is complete.
Diese Sicherung lässt sich nicht lesen|This backup cannot be read
Spielstand geladen|Save loaded
Dein Spielstand ist wieder da|Your save is back
Wirklich alles löschen?|Really delete everything?
{0} mit {1} Karten ist dann weg.|{0} and its {1} cards will be gone.
Ohne Sicherung lässt sich das nicht rückgängig machen.|Without a backup this cannot be undone.
Endgültig löschen|Delete for good
Dieser Browser speichert nichts. Sichere deinen Stand in den Einstellungen.|This browser does not save anything. Back up your save in the settings.
Das Eis wird aufbereitet …|Resurfacing the ice …
{0} – {1}|{0} – {1}
Klubverbindungen|Club links
falsche Positionen|wrong positions
Das Derbyschild gehört euch!|The Derby Shield is yours!
300 Taler für den gewonnenen Vergleich mit den Nachbarn.|300 thalers for winning the series against your neighbors.
Ziel erreicht, die Treue wächst.|Goal reached, loyalty grows.
Ziel verfehlt, die Treue beginnt von vorn.|Goal missed, loyalty starts over.
Sponsor wählen|Choose sponsor
Wiederholung nach Toren|Replay after goals
Eure Halle bebt|Your arena is shaking
Feindliches Eis|Hostile ice
Derbysieg!|Derby win!
Highlights|Highlights
1 Tor als Wiederholung|1 goal as a replay
{0} Tore als Wiederholung|{0} goals as replays
{0} Derbysieg|{0} derby win
{0} Sponsor|{0} sponsor
{0} Taler Derbyprämie.|{0} thalers derby bonus.
Das Derby gehört euch!|The derby is yours!
Aufholjagd!|Comeback!
Nach zwei Dritteln lagt ihr noch hinten.|You were still trailing after two periods.
Sponsorenziel erreicht!|Sponsor goal reached!
Vereinsrekord:|Club record:
Vereinsrekord|Club record
Erfolg erreicht|Achievement unlocked
Erfolg erreicht, {0} weitere|Achievement unlocked, {0} more
Küstenderby|Coast Derby
Stollenderby|Mineshaft Derby
Fjordderby|Fjord Derby
Nebelderby|Fog Derby
Gipfelderby|Summit Derby
Glutderby|Ember Derby
Hammerderby|Hammer Derby
Duell der Erzrivalen|Archrival Showdown
Erzrivale|Archrival
Nachbar|Neighbor
Rivale|Rival
Konkurrent|Competitor
Ihr kennt euch noch nicht|You haven't met yet
Neuer Klub? Schön. Drei Punkte mehr, die wir sicher einplanen.|New club? Lovely. Three more points we can count on.
Wir haben von euch gehört. Leider nichts Beeindruckendes.|We've heard of you. Nothing impressive, sadly.
Willkommen in der Liga. Die Schonzeit ist hiermit vorbei.|Welcome to the league. The grace period ends now.
Brennt auf Revanche, tritt stärker auf|Burning for revenge, will play stronger
Das letzte Spiel vergessen wir nicht. Heute zahlen wir es zurück.|We haven't forgotten the last game. Today we pay you back.
Unsere Kabine hat seitdem kein Wort gelacht. Das ändert sich heute.|Nobody has laughed in our locker room since. That changes today.
So etwas passiert uns genau einmal.|That kind of thing happens to us exactly once.
Fühlt sich sicher, ihr startet mit Wut im Bauch|Feeling safe, you start with fire in your belly
Beim letzten Mal hätten wir auch mit dem Hausmeister im Tor gewonnen.|Last time we would have won with the janitor in goal.
Bringt diesmal wenigstens einen Block mit, der mithalten kann.|This time, bring at least one line that can keep up.
Wir haben das Video vom letzten Spiel als Komödie abgelegt.|We filed the tape of the last game under comedy.
Hat Respekt vor eurer Serie|Respects your streak
Ja, sie haben uns ein paarmal geschlagen. Jede Serie endet.|Yes, they beat us a few times. Every streak ends.
Wir haben Kerzen aufgestellt. Sicher ist sicher.|We lit some candles. Better safe than sorry.
Irgendwann müssen die doch einen schlechten Tag haben.|They have to have a bad day at some point.
Tanzt euch auf der Nase herum|Running circles around you
Gegen euch spielen wir am liebsten.|You're our favorite opponent.
Wir haben schon mal ein Siegerfoto vorbereitet.|We already set up the victory photo.
Drei Punkte sind drei Punkte, auch wenn sie leicht verdient sind.|Three points are three points, even the easy ones.
Hat das letzte Spiel verloren|Lost the last game
Das war knapp. Heute kippt es auf unsere Seite.|That was close. Today it tips our way.
Ein Pfostentreffer weniger und wir reden heute anders.|One goalpost less and we'd be having a different talk.
Wir haben daraus gelernt. Ihr auch?|We learned from it. Did you?
Hat das letzte Spiel gewonnen|Won the last game
Warum sollten wir etwas ändern? Es hat doch funktioniert.|Why change anything? It worked.
Einmal schlagen reicht uns nicht.|Beating you once is not enough.
Wir freuen uns immer, euch zu sehen.|We're always happy to see you.
Klubfarbe 1|Club color 1
Klubfarbe 2|Club color 2
Schnee|Snow
Creme|Cream
Silber|Silver
Nachtblau|Midnight
Himmel|Sky
Limette|Lime
Sonnengold|Sun gold
Rost|Rust
Pflaume|Plum
Flieder|Lilac
Rosa|Pink
Heim|Home
Auswärts|Away
Derby|Derby
Schlicht|Plain
Brustring|Chest band
Querstreifen|Hoops
Nadelstreifen|Pinstripes
Schärpe|Sash
Halb und halb|Halves
Eiszapfen|Icicles
Bergkette|Mountain range
Rauten|Diamonds
Nordlicht|Northern lights
Schneefall|Snowfall
Gewitter|Thunderstorm
Eisbruch|Ice break
Gewinne eine Meisterschaft|Win a championship
Gewinne den Pokal|Win the cup
Gewinne 5 Derbys|Win 5 derbies
Erfülle 3 Sponsorenziele|Complete 3 sponsor goals
Kufenklang|Blade & Chime
Schleiferei|Skate sharpening
Schärfer wird es nicht.|It doesn't get sharper.
Deine Blöcke ermüden 4 % langsamer|Your lines tire 4% slower
Moosbart|Mossbeard
Teehaus|Tea house
Abwarten, dann gewinnen.|Steep first, then win.
8 % mehr Erfahrung aus Spielen|8% more experience from games
Ofenhold|Stovehold
Kachelöfen|Tiled stoves
Wir halten zu dir. Und warm.|We keep faith. And we keep you warm.
12 % mehr Glut nach jedem Spiel|12% more embers after every game
Strickbock|Knitbuck
Wollwaren|Woolens
Masche für Masche zum Titel.|Stitch by stitch to the title.
120 Taler mehr für jeden Derbysieg|120 extra thalers for every derby win
Kesselgunde|Kettle Gunda
Suppenküche|Soup kitchen
Löffeln statt jammern.|Less whining, more dining.
50 Taler mehr je Heimspiel|50 extra thalers per home game
Firnfunkel|Firnfizz
Limonade|Lemonade
Prickelt bis zur Schlusssirene.|Sparkles until the final horn.
8 Taler mehr für jedes Tor|8 extra thalers for every goal
Zapfenzier|Conequeen
Eiscreme|Ice cream
Kalt erwischt.|Caught cold.
1 Eisspan mehr je Sieg|1 extra ice shaving per win
Rumpelbahn|Rumble Rail
Schlittenlinie|Sled line
Kommt an. Meistens.|Gets there. Mostly.
80 Taler mehr für jeden Auswärtssieg|80 extra thalers for every away win
Sicher|Safe
Viel festes Geld, leichtes Ziel|Plenty of fixed pay, easy goal
Ausgewogen|Balanced
Von allem etwas|A bit of everything
Mutig|Bold
Hohe Prämie, schweres Ziel|Big bonus, tough goal
Gewinne {0} Ligaspiele|Win {0} league games
Erziele {0} Tore in der Liga|Score {0} league goals
Gewinne die Hauptrunde|Win the regular season
Beende die Hauptrunde mindestens auf Platz {0}|Finish the regular season in place {0} or better
Gewinne ein Ligaspiel ohne Gegentor|Win a league game with a shutout
Gewinne {0} Ligaspiele ohne Gegentor|Win {0} league games with a shutout
Gewinne {0} Heimspiele|Win {0} home games
Gewinne ein Heimspiele|Win a home game
Triff {0}-mal in Überzahl|Score {0} power-play goals
Lass Spieler bis 23 Jahre {0} Tore schießen|Get {0} goals from players aged 23 or under
Gewinne {0} Pokalspiele|Win {0} cup games
Gewinne ein Derby|Win a derby
Gewinne {0} Derbys|Win {0} derbies
Auf dem Eis|On the ice
Titel und Derbys|Titles and derbies
Sammlung|Collection
Verein|Club
Bronze|Bronze
Gold|Gold
Bronze: {0}|Bronze: {0}
Silber: {0}|Silver: {0}
Gold: {0}|Gold: {0}
Siegertyp|Born winner
Torfabrik|Goal factory
Dicht gemacht|Shut tight
Gewinne {0}-mal ohne Gegentor|Win {0} games with a shutout
Nie aufgeben|Never give up
Gewinne ein Spiel trotz Rückstand nach zwei Dritteln|Win a game after trailing through two periods
Gewinne {0} Spiele trotz Rückstand nach zwei Dritteln|Win {0} games after trailing through two periods
Dreierpack|Triple treat
Ein Hattrick deiner Spieler|One hat trick by your players
{0} Hattricks deiner Spieler|{0} hat tricks by your players
Nervenstark|Nerves of steel
Gewinne ein Penaltyschießen|Win a shootout
Gewinne {0} Penaltyschießen|Win {0} shootouts
Bollwerk|Bulwark
Halte {0} Schüsse|Save {0} shots
Ein Mann mehr|One man up
Lauf|On a roll
Gewinne {0} Spiele in Folge|Win {0} games in a row
Meisterschaft|Championship
Gewinne {0} Meisterschaften|Win {0} championships
Pokalnacht|Cup night
Gewinne den Pokal {0}-mal|Win the cup {0} times
Wochenkönig|King of the week
Schaffe fünf Siege in einem Wochenevent|Get five wins in a weekly event
Schaffe fünf Siege in {0} Wochenevents|Get five wins in {0} weekly events
Derbysieger|Derby winner
Unser Revier|Our turf
Hol das Derbyschild|Win the Derby Shield
Hol das Derbyschild {0}-mal|Win the Derby Shield {0} times
Dauerbrenner|Evergreen
Spiele eine Saison zu Ende|Finish a season
Spiele {0} Saisons zu Ende|Finish {0} seasons
Sammelfieber|Collector's fever
Besitze {0} verschiedene Karten|Own {0} different cards
Nordlichter|Auroras
Besitze eine Aurora-Karte|Own an Aurora card
Besitze {0} Aurora-Karten|Own {0} Aurora cards
Ahnengalerie|Hall of ancestors
Besitze eine Legende|Own a legend
Besitze {0} Legenden|Own {0} legends
Verdiene {0} Sonderkarten|Earn {0} special cards
Schatzmeister|Treasurer
Öffne {0} Truhen|Open {0} chests
Eisbrecher|Icebreaker
Öffne {0} Packs|Open {0} packs
Tauschbörse|Swap meet
Erfülle {0} Tauschaufgaben|Complete {0} trade tasks
Kaufmannsblut|Merchant's blood
Mach {0} Geschäfte auf dem Transfermarkt|Make {0} deals on the transfer market
Fleißarbeit|Hard work
Steigere deine Spieler um {0} Level|Raise your players by {0} levels
Alles gegeben|All in
Bring einen Spieler auf volles Potenzial|Bring a player to full potential
Bring {0} Spieler auf volles Potenzial|Bring {0} players to full potential
Glanzstücke|Showpieces
Schleife eine Karte auf 5|Sharpen a card to 5
Schleife {0} Karten auf 5|Sharpen {0} cards to 5
Volle Bank|Full bench
Verpflichte {0} Trainer|Hire {0} coaches
Großbaustelle|Major build
Erreiche zusammen {0} Stadionstufen|Reach {0} arena levels in total
Werbegesicht|Poster face
Erfülle ein Sponsorenziel|Complete a sponsor goal
Erfülle {0} Sponsorenziele|Complete {0} sponsor goals
Eigene Naht|Own stitching
Entwirf ein eigenes Trikot|Design your own jersey
Höchster Sieg|Biggest win
Meiste Tore in einem Spiel|Most goals in a game
Meiste Tore eines Spielers|Most goals by one player
1 Parade|1 save
Meiste Paraden|Most saves
Längste Siegesserie|Longest winning streak
Beste Hauptrunde|Best regular season
Schnellstes Tor|Fastest goal
Teuerster Verkauf|Priciest sale
Die Krone der Polarkreis-Liga.|The crown of the Arctic Circle League.
Vier Runden, kein Ausrutscher.|Four rounds, no slip-ups.
Hauptrundensieg|Regular season title
Nach 14 Spielen ganz oben.|On top after 14 games.
Derbyschild|Derby Shield
Für den direkten Vergleich mit dem Nachbarn.|For the head-to-head with your neighbor.
Wochenmedaille|Weekly medal
Fünf Siege unter fremden Regeln.|Five wins under strange rules.
Der Eiskurier|The Ice Courier
{0} ist Meister!|{0} are champions!
Die Krone gehört uns!|The crown is ours!
Der Pokal kommt nach {0}!|The cup comes to {0}!
Nordlicht über {0}!|Northern lights over {0}!
Das Derby gehört uns!|The derby is ours!
{0} feiert den Derbysieg|{0} celebrates derby win
Nachbarn, das war deutlich!|Neighbors, that was clear!
Derbyfrust in {0}|Derby blues in {0}
Die Nachbarn lachen zuletzt|The neighbors laugh last
Totgesagt und doch gewonnen|Written off, still won
Was für eine Aufholjagd!|What a comeback!
Das Wunder im letzten Drittel|Miracle in the final period
{0} schlägt dreimal zu|{0} strikes three times
Drei Tore, ein Name: {0}|Three goals, one name: {0}
Nerven aus Eis|Nerves of ice
Vom Punkt eiskalt|Ice-cold from the spot
Vom Punkt verlässt sie das Glück|Out of luck in the shootout
Ein Penalty zu wenig|One penalty shot short
{0} macht den Laden dicht|{0} shuts the door
Kein Durchkommen an {0}|No way past {0}
Null Gegentore, volle Freude|Zero against, pure joy
Ein Abend zum Einrahmen|A night to frame
Torflut in {0}|Goal flood in {0}
{0} und Co. im Rausch|{0} and Co. on fire
Ein Abend zum Vergessen|A night to forget
Unter die Eismaschine geraten|Run over by the ice machine
Nachsitzen mit glücklichem Ende|Extra time, happy end
Erlösung in der Verlängerung|Relief in overtime
Ein Fehler zu viel|One mistake too many
Bitteres Ende in der Verlängerung|Bitter end in overtime
Zittersieg in {0}|Nail-biter in {0}
Hauchdünn, aber gewonnen|By a hair, but a win
{0} rettet den Sieg|{0} saves the win
Ein Tor fehlt am Ende|One goal short
So nah dran in {0}|So close in {0}
{0} führt {1} zum Sieg|{0} leads {1} to victory
Verdienter Sieg in {0}|Deserved win in {0}
{0} macht Ernst|{0} mean business
Nichts zu holen in {0}|Nothing to gain in {0}
{0} verdirbt den Abend|{0} spoils the evening
Wir haben einfach mehr Lust auf die Scheibe gehabt.|We simply wanted the puck more.
So stelle ich mir einen Eishockeyabend vor.|That's how I picture a hockey night.
Ich habe dem Team gesagt: Schießt aufs Tor, der Rest ergibt sich.|I told the team: shoot at the net, the rest follows.
Heute gibt es Kakao für alle.|Hot chocolate for everyone tonight.
Schöner wäre es nur mit weniger Herzklopfen gewesen.|Only fewer heart palpitations could have made it nicer.
Jeder Block hat gearbeitet. Das ist unser Eishockey.|Every line worked. That's our hockey.
Darüber reden wir in der Kabine, und zwar lange.|We'll talk about it in the locker room, at length.
Wir haben geschossen, als hätten wir Fäustlinge an.|We shot as if we were wearing mittens.
Morgen um sieben ist Training. Freiwillig ist das nicht.|Practice is at seven tomorrow. It is not optional.
Der Gegner war wacher, das müssen wir anerkennen.|They were sharper, we have to admit that.
Ich möchte das Spiel nicht noch einmal sehen, muss aber leider.|I don't want to see that game again, but I have to.
Aus solchen Abenden wird man besser oder grau.|Nights like this make you better or gray.
Morgen Schneefall, minus 14 Grad.|Snow tomorrow, minus 14 degrees.
Sternenklar, minus 22 Grad.|Clear skies, minus 22 degrees.
Nebel bis zum Mittag, dann Nebel.|Fog until noon, then fog.
Tauwetter abgesagt.|Thaw canceled.
Nordlicht wahrscheinlich, Mütze Pflicht.|Aurora likely, hat required.
Leichter Ostwind, schwere Stiefel.|Light easterly, heavy boots.
Finale der Playoffs|Playoff final
Halbfinale der Playoffs|Playoff semifinal
In {0} sahen {1} Zuschauer ein {2} gegen die {3}.|In {0}, {1} fans saw it end {2} against the {3}.
Danach flogen Mützen, Schals und mindestens ein Schlitten aufs Eis.|Hats, scarves and at least one sled landed on the ice afterwards.
Der Pokal reist jetzt im Mannschaftsbus nach Hause, natürlich angeschnallt.|The cup now rides home on the team bus, buckled up of course.
Im Derby zählt nur der Sieg, und den gab es.|Only winning counts in a derby, and win they did.
Im Derby zählt nur der Sieg, und den hatten die anderen.|Only winning counts in a derby, and that went to the others.
Auf den Rängen wurde früh gesungen.|The stands were singing early.
Schon beim Warmlaufen war die Halle voll.|The arena was packed by warm-up.
Selbst die Eismaschine bekam Applaus.|Even the ice machine got applause.
Auf den Rängen wurde es mit jeder Minute stiller.|The stands grew quieter by the minute.
Am Ende gingen viele früh zum Schlitten.|Many headed for their sleds early.
Trost gab es nur am Teestand.|The only comfort was at the tea stand.
{0} traf in Minute {1} zur Führung.|{0} opened the scoring in minute {1}.
Die {0} legten vor, {1} traf in Minute {2}.|The {0} struck first, {1} scored in minute {2}.
Nach zwei Dritteln stand es noch {0}:{1}, dann drehte sich alles.|After two periods it was still {0}:{1}, then everything turned.
Nach zwei Dritteln führte {0} noch {1}:{2}, doch das hielt nicht.|After two periods {0} led {1}:{2}, but it didn't hold.
Entscheidend war das 1. Drittel mit {0}:{1}.|The 1st period decided it at {0}:{1}.
Entscheidend war das 2. Drittel mit {0}:{1}.|The 2nd period decided it at {0}:{1}.
Entscheidend war das 3. Drittel mit {0}:{1}.|The 3rd period decided it at {0}:{1}.
Im Penaltyschießen behielten die Schützen aus {0} die Nerven.|The shooters from {0} kept their nerve in the shootout.
Im Penaltyschießen war dann der Gegner sicherer.|The opponent was steadier in the shootout.
Erst in der Verlängerung erlöste {0} die Fans.|It took overtime for {0} to relieve the fans.
Erst in der Verlängerung ärgerte {0} die Fans.|It took overtime for {0} to upset the fans.
Das entscheidende Tor schoss {0} in Minute {1}.|{0} scored the winner in minute {1}.
Das entscheidende Tor schoss {0} in Minute {1}, und zwar in Überzahl.|{0} scored the winner in minute {1}, on the power play.
Spieler des Abends war {0} mit {1} Paraden.|Player of the night was {0} with {1} saves.
Spieler des Abends war {0} mit {1}.|Player of the night was {0} with {1}.
Spieler des Abends war {0} mit {1} und {2}.|Player of the night was {0} with {1} and {2}.
einem Tor|one goal
{0} Toren|{0} goals
einer Vorlage|one assist
Stimme aus der Kabine der {0}|A voice from the {0} locker room
So geht es weiter:|What's next:
Als Nächstes warten die {0}.|Next up are the {0}.
Von den anderen Plätzen|Around the league
Anzeige|Advertisement
Hier ist noch Platz|This space is free
Für alles, was wärmt.|For anything that keeps you warm.
Preis: ein warmer Tee|Price: one hot tea
Das Sportblatt vom Polarkreis|The Arctic Circle sports paper
{0}, Spieler des Abends|{0}, player of the night
Der Abend in Zahlen|The night in numbers
Drittel|Periods
Zuschauer|Attendance
Zurück zum Ergebnis|Back to the result
Spielbericht lesen|Read the report
Spielbericht|Match report
Rivalen|Rivals
Erfolge|Achievements
Trophäen|Trophies
Trikots|Jerseys
Sponsor|Sponsor
Fankurve|Fan stand
Noch kein Spiel|No games yet
Siege in dieser Saison|Wins this season
{0}:{1} Tore|{0}:{1} goals
zu Hause|at home
auswärts|away
Nächstes Treffen am {0}. Spieltag, zu Hause|Next meeting on matchday {0}, at home
Nächstes Treffen am {0}. Spieltag, auswärts|Next meeting on matchday {0}, away
Für diese Hauptrunde ist das Duell entschieden|The duel is settled for this regular season
1 Sieg|1 win
{0} Siege|{0} wins
1 Niederlage|1 loss
{0} Niederlagen|{0} losses
Nächster Gegner|Next opponent
Dein Nachbarschaftsduell|Your neighborhood duel
Das Derbyschild|The Derby Shield
Wer in der Hauptrunde den direkten Vergleich mit dem Nachbarn gewinnt, bekommt am Saisonende das Schild und 300 Taler. Jeder Derbysieg bringt {0} Taler extra, die Halle ist voller und lauter, und ihr tragt eure Derbytrikots.|Win the regular-season series against your neighbor and you get the shield and 300 thalers at season's end. Every derby win pays {0} extra thalers, the arena is fuller and louder, and you wear your derby jerseys.
Alle Gegner|All opponents
Jedes Spiel heizt die Rivalität an, besonders enge Spiele, Playoffs und Pokal. Ab drei Flammen wird der heißeste Gegner zum Erzrivalen, dann ist jedes Treffen ein Derby.|Every game fuels the rivalry, especially close games, playoffs and the cup. From three flames up, your fiercest opponent becomes your archrival, and every meeting is a derby.
{0} von {1} Stufen|{0} of {1} tiers
Rivalität {0} von 100|Rivalry {0} of 100
Geschafft|Done
Alle Stufen geschafft|All tiers done
Alle abholen|Claim all
Alle {0} abholen|Claim all {0}
{0}. Minute, {1}|Minute {0}, {1}
Noch offen|Still open
{0} Punkte|{0} points
{0}. Minute|Minute {0}
gegen {0}|vs. {0}
Chronik|Timeline
Vereinsrekorde|Club records
Pokale zum Anfassen|Cups to hold
Aus dem Zeitungsarchiv|From the newspaper archive
Deine letzten {0} Spiele|Your last {0} games
Nach deinem nächsten Spiel erscheint hier die erste Ausgabe von „Der Eiskurier“.|The first issue of “The Ice Courier” appears here after your next game.
Grundfarbe|Base
Muster|Pattern
Akzent|Accent
Schultern|Shoulders
Streifen|Stripes
Beides|Both
Liga und Pokal|League and cup
In fremden Hallen|On the road
Derbys und Finale|Derbies and finals
Grundfarbe und Muster sind kaum zu unterscheiden.|Base and pattern are hard to tell apart.
Vorn|Front
Hinten|Back
Schnitt|Cut
Wer trägt es auf der Karte?|Who wears it on their card?
Überrasch mich|Surprise me
Zurücksetzen|Reset
Nach der Hauptrunde|After the regular season
Prämie, schon ausgezahlt|Bonus, already paid
Prämie fürs Ziel|Bonus for the goal
{0}, dein Partner in Saison {1}|{0}, your partner in season {1}
Festgeld je Ligaspiel|Fixed pay per league game
Vorteil|Perk
Handgeld sofort|Signing bonus now
Ihr kennt euch: {0} % mehr Geld.|You know each other: {0}% more money.
Je Ligaspiel|Per league game
Unterschreiben|Sign
Drei Angebote|Three offers
Du wählst einen Partner für die ganze Saison. Sein Logo kommt auf eure Trikots.|You pick one partner for the whole season. Their logo goes on your jerseys.
Kein Sponsor in dieser Saison|No sponsor this season
Kurz vor Schluss unterschreibt niemand mehr. Zur neuen Saison liegen wieder drei Angebote auf dem Tisch.|Nobody signs this late. Three new offers will be on the table next season.
Partner in der Region|Partners in the region
Erfüllst du ein Ziel, wächst die Treue. Jeder Stern bringt beim nächsten Vertrag 10 % mehr Geld.|Complete a goal and loyalty grows. Each star brings 10% more money on the next contract.
Treue {0} von 3|Loyalty {0} of 3
Effekte|Effects
Schüsse, Pfiffe, Karten|Shots, whistles, cards
Halle|Arena
Fans, Trommeln, Tormusik|Fans, drums, goal songs
Musik|Music
Ruhige Klänge zwischen den Spielen|Calm sounds between games
Lautstärke {0}|Volume {0}
Läuft bei Toren|Plays on goals
{0} anhören|Listen to {0}
Klubname rufen|Chant club name
Schunkeln|Sway along
Trommeln|Drums
Klatschen|Claps
Hallenorgel|Arena organ
Deine Tormusik|Your goal song
Sie läuft bei jedem Heimtor. Alle Melodien sind eigens für dieses Spiel komponiert.|It plays on every home goal. All tunes were composed just for this game.
Fangesänge|Fan chants
Die Kurve ruft euren Klubnamen, trommelt und klatscht. Im Derby legt sie noch eine Schippe drauf.|The fans chant your club name, drum and clap. In a derby they turn it up a notch.
Mischpult|Mixer
Sponsor {0}|Sponsor {0}
Sponsorensuche|Sponsor search
Ziel erreicht!|Goal reached!
Ziel läuft|Goal running
Wähle einen Partner für diese Saison.|Pick a partner for this season.
Rivalen und Derbys|Rivals and derbies
Gegner merken sich jedes Ergebnis. Dein Nachbar wartet schon.|Opponents remember every result. Your neighbor is waiting.
Erfolge und Trophäenraum|Achievements and trophy room
{0} Abzeichen, Vereinsrekorde und eine Hütte voller Pokale.|{0} badges, club records and a cabin full of cups.
Trikot-Editor|Jersey editor
Entwirf Heim-, Auswärts- und Derbytrikots. Deine Karten tragen sie.|Design home, away and derby jerseys. Your cards wear them.
Sponsoren|Sponsors
Jede Saison drei Angebote mit eigenem Ziel.|Three offers every season, each with its own goal.
Highlights und Zeitung|Highlights and newspaper
Tore als Wiederholung, danach ein Spielbericht.|Goals as replays, then a match report.
Musik und Fankurve|Music and fan stand
Tormusik, Gesänge, Trommeln. Die Lautstärke regelst du selbst.|Goal songs, chants, drums. You set the volume.
Was du schon geschafft hast, zählt: 1 Belohnung liegt für dich bereit.|What you've already done counts: 1 reward is waiting for you.
Was du schon geschafft hast, zählt: {0} Belohnungen liegen für dich bereit.|What you've already done counts: {0} rewards are waiting for you.
Verein ansehen|Visit the club
{0} ist euer neuer Partner|{0} is your new partner
Dein Trophäenraum|Your trophy room
Wiederholung|Replay
Überspringen|Skip
Tor {0}: {1}, {2}|Goal {0}: {1}, {2}
Kufenpolka|Skate Polka
Quetschkommode und Hopser|Squeezebox and hops
Nordlicht-Fanfare|Aurora Fanfare
Blech, Pauken, Gänsehaut|Brass, timpani, goosebumps
Bandenstampfer|Board Stomper
Stampfen, klatschen, brüllen|Stomp, clap, roar
Eisdisco|Ice Disco
Glitzer auf dem Glatteis|Glitter on the ice
Fjord-Shanty|Fjord Shanty
Die ganze Kurve schunkelt|The whole stand sways along
Tundra-Liga|Tundra League
Dohlen|Jackdaws
Igel|Hedgehogs
Kröten|Toads
Hermeline|Stoats
Dampfloks|Steamers
Hummer|Lobsters
Glocken|Bells
Meteore|Meteors
Turmhalle|Tower Arena
Laubhöhle|Leaf Den
Tümpelring|Pond Ring
Schneegrube|Snow Pit
Lokschuppen|Engine Shed
Reusenhalle|Lobster Pot Arena
Glockenstuhl|Belfry
Sternwarte|Observatory
Turmderby|Tower derby
Laubderby|Leaf derby
Sumpfderby|Swamp derby
Pelzderby|Fur derby
Schienenderby|Railway derby
Muschelderby|Seashell derby
Glockenderby|Bell derby
Sternenderby|Star derby
Derbygegner|derby rivals
Aufstieg!|Promoted!
Abstieg|Relegated
Als Sieger der {0} spielt ihr nächste Saison in der {1}.|As winners of the {0} you play in the {1} next season.
Als Finalist der {0} spielt ihr nächste Saison in der {1}.|As finalists of the {0} you play in the {1} next season.
Nächste Saison geht es in der {0} weiter.|Next season continues in the {0}.
Wer dort das Finale erreicht, kommt sofort zurück.|Reach the final there and you come straight back.
Erst noch zu den Weltfrostspielen|World Frost Games first
Freiluftspiel|Outdoor game
am {0}|at {0}
Einmal im Jahr spielt ihr auf dem zugefrorenen See.|Once a year you play on the frozen lake.
{0} Menschen kommen, und es schneit.|{0} people come, and it's snowing.
{0}, Freiluftspiel|{0}, outdoor game
Außerdem wartet eine Belohnung|One more reward is waiting
Außerdem warten {0} Belohnungen|{0} more rewards are waiting
In die Kartenwerkstatt|To the card workshop
Länder|Nations
Wer das Finale erreicht, steigt in die {0} auf.|Reach the final to be promoted to the {0}.
Die letzten beiden steigen in die {0} ab.|The bottom two are relegated to the {0}.
In dieser Saison bist du davor noch geschützt.|You are still safe from that this season.
Aus dem alten Eispass liegt noch 1 Belohnung für dich bereit.|1 reward from the old Ice Pass is still waiting for you.
Aus dem alten Eispass liegen noch {0} Belohnungen für dich bereit.|{0} rewards from the old Ice Pass are still waiting for you.
Später|Later
Hilfe|Help
Hilde zeigt dir alles noch einmal, oder du schlägst kurz nach.|Hilde can show you around again, or you can look things up.
Rundgang mit Hilde|Tour with Hilde
Nachschlagen|Look it up
Freiluftspiel unter offenem Himmel|Outdoor game under the open sky
So viel Schnee liegt auf dem Eis|How much snow is on the ice
Schnee räumen|Clear snow
Freiluftspiel am {0}|Outdoor game at {0}
Es schneit.|It's snowing.
Mit jeder Minute liegt mehr Schnee.|Every minute brings more snow.
Dann zählen Kraft und Schuss mehr als Technik und Pass, und es gibt mehr Abpraller.|Then strength and shooting count for more than skill and passing, and there are more rebounds.
Schnee räumen.|Clear the snow.
Einmal pro Drittel darfst du die Fläche freischieben lassen.|Once per period you can have the ice cleared.
Mit technisch starken Blöcken früh, mit Kraftpaketen lieber gar nicht.|Early with skilled lines, with powerhouses better not at all.
{0} Taler extra|{0} extra thalers
gibt es für den Sieg, dazu eine Schneekugel für die Vitrine.|for a win, plus a snow globe for your cabinet.
Mützen auf und los|Hats on, let's go
{0} lassen den Schnee räumen.|The {0} have the snow cleared.
{0} lässt den Schnee räumen.|{0} have the snow cleared.
Dein Trainer lässt den Schnee räumen.|Your coach has the snow cleared.
Freie Bahn! Die Scheibe läuft wieder.|All clear! The puck is moving again.
Der Schnee ist geräumt.|The snow has been cleared.
Weltfrost-Sieger!|World Frost champions!
Ab ins Finale!|Into the final!
Sieg für die Fahne!|A win for the flag!
Sieg am See!|Victory at the lake!
Silber für eure Auswahl!|Silver for your team!
Bronze für eure Auswahl!|Bronze for your team!
Für euch ist das Turnier vorbei.|The tournament is over for you.
Ihr steht im Halbfinale!|You're in the semifinal!
Wichtiger Sieg in der Gruppe.|An important win in the group.
Noch ist alles möglich.|Everything is still possible.
Dazu ein {0}.|Plus a {0}.
Eine Schneekugel für die Vitrine!|A snow globe for the cabinet!
Der See gehört euch.|The lake is yours.
Trotzdem ein Erlebnis.|Still an experience.
Nächstes Jahr schneit es wieder.|It will snow again next year.
Neu in der Werkstatt:|New in the workshop:
Folie „{0}“.|Foil “{0}”.
Rahmen „{0}“.|Frame “{0}”.
Unterschrift „{0}“.|Signature “{0}”.
Tinte „{0}“.|Ink “{0}”.
Fahrstuhl nach oben|Going up
Steige in die Polarkreis-Liga auf|Get promoted to the Arctic Circle League
Steige {0}-mal in die Polarkreis-Liga auf|Get promoted to the Arctic Circle League {0} times
Fahnenträger|Flag bearer
Gewinne eine Medaille bei den Weltfrostspielen|Win a medal at the World Frost Games
Gewinne {0} Medaillen bei den Weltfrostspielen|Win {0} medals at the World Frost Games
Kältefest|Cold-proof
Gewinne ein Freiluftspiel|Win an outdoor game
Gewinne {0} Freiluftspiele|Win {0} outdoor games
Dauergast|Regular
Hol {0} Belohnungen aus dem Eispass|Collect {0} rewards from the Ice Pass
Kartenkünstler|Card artist
Verziere eine Karte|Decorate a card
Verziere {0} Karten|Decorate {0} cards
Sammle {0} Verzierungen|Collect {0} decorations
Tundra-Meister|Tundra Champion
Die beste Mannschaft der zweiten Liga.|The best team in the second league.
Weltfrost-Krone|World Frost Crown
Gold bei den Weltfrostspielen.|Gold at the World Frost Games.
Schneekugel|Snow globe
Ein Sieg unter freiem Himmel.|A win under the open sky.
{0} holt die Weltfrost-Krone!|{0} win the World Frost Crown!
Ganz {0} steht kopf!|All of {0} goes wild!
{0} jubelt in Polarstadt|{0} celebrates in Polarstadt
Ein ganzes Land taut auf|A whole country thaws
{0} trägt die Fahne voran|{0} carries the flag
Kalte Dusche für {0}|Cold shower for {0}
Polarstadt lässt {0} frieren|Polarstadt leaves {0} freezing
Der See hat gebebt|The lake trembled
Kalte Finger, warme Herzen|Cold fingers, warm hearts
Sieg unter freiem Himmel|Victory under the open sky
Vom Winde verweht|Blown away
Der Schnee schluckt alle Hoffnung|The snow swallows all hope
Die Krone wiegt vier Kilo, getragen haben sie alle.|The crown weighs four kilos, and everyone had a turn.
Die Fahnen flatterten noch lange nach der Schlusssirene.|The flags kept waving long after the final horn.
Die Fahnen wurden still zusammengerollt.|The flags were rolled up in silence.
Der Schnee fiel dicht, die Stimmung stieg trotzdem.|The snow fell thick, yet spirits kept rising.
Am Ende half auch der heiße Tee nicht mehr.|In the end not even hot tea could help.
Eispass|Ice Pass
Kartenwerkstatt|Card workshop
Dein Derby in dieser Saison|Your derby this season
Spielt gerade in der {0}.|Currently plays in the {0}.
Spiegelsee|Mirror Lake
Weltfrostspiele|World Frost Games
Weltfrostspiele, Saison {0}|World Frost Games, season {0}
Weltfrostspiele, {0}|World Frost Games, {0}
Gruppenspiel 1|Group game 1
Gruppenspiel 2|Group game 2
Gruppenspiel 3|Group game 3
Wo der Fjord zufriert, beginnt der Bolzplatz.|Where the fjord freezes, the playground begins.
Erst die Sauna, dann die Scheibe.|First the sauna, then the puck.
Technik ist hier Schulfach.|Here, skill is a school subject.
Dünne Luft, dicke Handschuhe.|Thin air, thick gloves.
Nebel ist auch nur Wetter.|Fog is just weather.
Eleganz auf zwei Kufen.|Elegance on two blades.
Kleines Land, lange Winter.|Small country, long winters.
Geduld ist der schnellste Weg zum Tor.|Patience is the fastest way to the net.
Hafenwinter|Harbor Winter
Glutnacht|Ember Night
Wacholder|Juniper
Kirschfrost|Cherry Frost
Mitternachtsblau|Midnight Blue
Neuer Bestwert im Wochenevent|New best in the weekly event
Gespielt|Played
Sieg|Win
Derbysieg|Derby win
Turniersieg|Tournament win
Rahmen|Frame
Folie|Foil
Tinte|Ink
Unterschrift|Signature
Keine|None
Frostrand|Frost edge
Tauwerk|Rope
Schnitzwerk|Wood carving
Eisblumen|Frost flowers
Lichterkette|String lights
Strickmuster|Knitted
Glutrand|Ember edge
Kufenstahl|Blade steel
Länderband|Nations ribbon
Meisterkranz|Champion's wreath
Gipfelsturm|Summit storm
Steige auf oder gewinne eine Hauptrunde|Get promoted or win a regular season
Gewinne eine Medaille bei den Weltfrostspielen.|Win a medal at the World Frost Games.
Regenbogen|Rainbow
Sternenstaub|Stardust
Wellenspiel|Waves
Kristall|Crystal
Pokalglanz|Cup shine
Polarlicht|Polar lights
Glutfluss|Lava flow
Schneegestöber|Snow flurry
Spiele ein Freiluftspiel|Play an outdoor game
Gewinne den Nordlicht-Pokal|Win the Northern Lights Cup
Tintenblau|Ink blue
Tusche|India ink
deine Liga|your league
Ihr seid aufgestiegen!|You've been promoted!
Ihr seid abgestiegen|You've been relegated
Willkommen in der {0}.|Welcome to the {0}.
Hier sind die Gegner stärker und die Prämien höher.|Opponents are stronger here and the prizes bigger.
In der {0} warten andere Gegner.|Different opponents await in the {0}.
Erreicht ihr das Finale, seid ihr sofort wieder oben.|Reach the final and you're straight back up.
Steigen auf|Going up
Steigen ab|Going down
Zurück in Saison {0}|Back in season {0}
Alle drei Jahre treffen sich acht Länder in {0}.|Every three years, eight nations meet in {0}.
Dann führst du eine Auswahl aufs Eis: deine eigenen Karten aus dem Land, dazu die besten Spieler der Liga.|Then you lead a national team: your own cards from that country plus the best players in the league.
{0} im Album|{0} in your album
Die acht Länder|The eight nations
{0} holt Gold|{0} win gold
Diesmal warst du nicht dabei.|You weren't there this time.
In drei Jahren geht es wieder los.|It starts again in three years.
Für wen spielst du?|Who will you play for?
nach Spieltag {0}|after matchday {0}
Acht Länder, zwei Gruppen, ein Finale.|Eight nations, two groups, one final.
Du trainierst eine Auswahl, zusammengestellt aus deinen Karten und den besten Spielern des Landes.|You coach a national team made up of your cards and the country's best players.
Die Spiele liegen zwischen deinen Ligaspielen, los geht es {0}.|The games fall between your league games, starting {0}.
Favorit|Favorite
Außenseiter: 50 % mehr Prämie|Underdog: 50% more prize money
Stärke|Rating
Eigene Karten|Your cards
Auswahl übernehmen|Take charge
Gold für {0}!|Gold for {0}!
Silber für {0}!|Silver for {0}!
Bronze für {0}!|Bronze for {0}!
Gold für {0}|Gold for {0}
Silber für {0}|Silver for {0}
Bronze für {0}|Bronze for {0}
Aus nach der Gruppe|Out after the group stage
Ganz oben auf dem Treppchen.|Top of the podium.
Die Weltfrost-Krone steht in deiner Vitrine.|The World Frost Crown is in your cabinet.
Gold holt {0}.|{0} take gold.
In drei Jahren greift ihr wieder an.|In three years you'll be back.
Die ersten beiden jeder Gruppe kommen weiter.|The top two of each group advance.
Deine Auswahl hat Stärke {0}, der Gegner {1}.|Your team is rated {0}, the opponent {1}.
Deine|Yours
Deine Auswahl für {0}|Your team for {0}
Jede Karte aus {0}, die du neu bekommst oder trainierst, macht die Auswahl stärker.|Every card from {0} that you gain or train makes the team stronger.
Gruppe {0}|Group {0}
Land|Nation
Prämien|Prizes
Gruppensieg je Spiel|Each group win
Endrunde|Knockout stage
Jedes Spiel|Every game
Jeder Sieg|Every win
Jedes Tor, höchstens fünf je Spiel|Every goal, up to five per game
Aufgabe abholen|Claim a task
Playoffspiel|Playoff game
Sieg im Pokal oder bei den Weltfrostspielen|Win in the cup or at the World Frost Games
Training|Training
1 Punkt|1 point
1 Belohnung|1 reward
{0} Belohnungen|{0} rewards
1 Belohnung abholen|Claim 1 reward
{0} Belohnungen abholen|Claim {0} rewards
Eispass, Saison {0}|Ice Pass, season {0}
Noch {0} Punkte bis Stufe {1}|{0} points to tier {1}
Noch 1 Punkt bis Stufe {0}|1 point to tier {0}
Alle 30 Stufen geschafft!|All 30 tiers done!
So sammelst du Punkte|How to earn points
Fair gespielt|Fair play
Der Eispass kostet nichts und lässt sich auch nicht kaufen.|The Ice Pass is free and can't be bought.
Jede Saison kommt ein neuer mit fünf Verzierungen für deine Karten.|A new one arrives every season with five decorations for your cards.
Vergessene Belohnungen landen am Saisonende von allein bei dir.|Forgotten rewards come to you on their own at the end of the season.
Verzierungen, die du verpasst hast, gibt es in der Kartenwerkstatt für Eisspäne.|Decorations you missed can be had in the card workshop for ice shavings.
Zur Kartenwerkstatt|To the card workshop
Stufe {0} erreicht, deine Belohnung liegt im Verein.|Tier {0} reached, your reward is in the Club area.
{0} Stufen geschafft, deine Belohnung liegt im Verein.|{0} tiers done, your reward is in the Club area.
+{0} Eisspäne aus dem fertigen Eispass.|+{0} ice shavings from the finished Ice Pass.
Rahmen, Folien und Unterschriften ändern nur das Aussehen.|Frames, foils and signatures only change the look.
{0} von {1} gesammelt.|{0} of {1} collected.
Noch ohne Verzierung|No decorations yet
{0} unterschreibt nach {1} Spielen für dich.|{0} signs after {1} games for you.
Bisher war es 1 Spiel.|1 game so far.
Bisher waren es {0} Spiele.|{0} games so far.
Bisher {0}.|So far {0}.
Für die ganze Aufstellung übernehmen|Use for the whole lineup
Welche Karte?|Which card?
Andere Karte wählen|Pick another card
Welche Karte willst du verzieren?|Which card would you like to decorate?
1 Belohnung wartet|1 reward is waiting
{0} Belohnungen warten|{0} rewards are waiting
Als Nächstes: {0}|Up next: {0}
Alles geschafft!|All done!
Eispass „{0}“|Ice Pass “{0}”
Für welches Land trittst du an?|Which nation will you lead?
Zum Spiel|To the game
Land wählen|Pick a nation
Zweite Liga|Second league
Acht neue Karten-Klubs, Auf- und Abstieg.|Eight new card clubs, promotion and relegation.
Alle drei Jahre führst du eine Länderauswahl aufs Eis.|Every three years you lead a national team.
Einmal im Jahr spielst du auf dem {0}, mitten im Schneefall.|Once a year you play on {0} in the middle of a snowfall.
30 Stufen voller Belohnungen, nur durch Spielen.|30 tiers full of rewards, just by playing.
Rahmen, Folien und echte Unterschriften für deine Karten.|Frames, foils and real signatures for your cards.
Rundgang|Tour
Ich zeige dir auf Wunsch alles Schritt für Schritt.|I'll show you everything step by step if you like.
Hej!|Hej!
Ich bin Hilde, eure neue Zeugwartin.|I'm Hilde, your new equipment manager.
Dein Klub, deine Karten und deine Saison sind alle noch da, und das hier ist dazugekommen:|Your club, your cards and your season are all still here, and this is new:
Eispass ansehen|See the Ice Pass
Du führst {0} zu den Weltfrostspielen|You're leading {0} to the World Frost Games
Packs und Truhen liegen im Markt bei deinen Belohnungen.|Packs and chests are in the Market with your rewards.
Aus dem Eispass|From the Ice Pass
{0} gehört jetzt dir|{0} is now yours
„{0}“ gehört jetzt dir|“{0}” is now yours
{0} Karten tragen jetzt {1}|{0} cards now wear {1}
{0} Karten tragen jetzt „{1}“|{0} cards now wear “{1}”
Schön, dass du fragst!|Glad you asked!
Ich bin Hilde, eure Zeugwartin.|I'm Hilde, your equipment manager.
Seit vierzig Jahren schleife ich hier die Kufen, und ich kenne jede Ecke.|I've been sharpening skates here for forty years, and I know every corner.
Komm mit, in ein paar Minuten kennst du sie auch.|Come along, in a few minutes you'll know them too.
Dann drehen wir eine Runde, von der Umkleide bis aufs Eis.|Then let's take a lap, from the locker room to the ice.
Dein Spielstand bleibt dabei, wie er ist.|Your save stays exactly as it is.
Dein erstes Pack|Your first pack
16 Spieler sitzen schon in der Kabine.|16 players are already in the locker room.
Damit es enger wird, habe ich dir ein Kabinen-Pack hingestellt.|To make it a bit more crowded, I've put out a Locker Room Pack for you.
Drin sind neue Karten, eingefroren in einem Eisblock.|Inside are new cards, frozen in a block of ice.
Pack aufmachen|Open the pack
Klopf aufs Eis|Knock on the ice
Dreimal kräftig drauf, dann bricht der Block.|Three good knocks and the block breaks.
Dreh sie um|Flip them over
Die Zahl im Kreis ist die Stärke.|The number in the circle is the rating.
Das Potenzial verrät, wie gut jemand noch werden kann.|Potential shows how good a player can still become.
Je seltener die Karte, desto bunter ihr Rahmen.|The rarer the card, the more colorful its border.
Ab ins Album|Into the album
Die sehen gut aus!|They look good!
Sortier sie ein, sie gehören jetzt für immer dir.|File them away, they're yours for good now.
In die Umkleide|To the locker room
Hier stellst du deine Mannschaft auf.|This is where you set your lineup.
Das ist ein Block|This is a line
Drei Stürmer, zwei Verteidiger.|Three forwards, two defenders.
Du hast drei Blöcke und wechselst im Spiel zwischen ihnen.|You have three lines and switch between them during the game.
Tippst du später auf eine Karte, kannst du sie austauschen.|Later you can tap a card to swap it.
Verstanden|Got it
Die Chemie|Chemistry
Gleicher Klub, gleiches Land, passende Rollen: Wer sich versteht, spielt besser.|Same club, same nation, matching roles: players who click play better.
Die Chemie hebt oder senkt jeden Wert im Block.|Chemistry raises or lowers every stat in the line.
Mein Lieblingsknopf|My favorite button
Keine Lust zu tüfteln?|Not in the mood to tinker?
Hier findest du sofort die beste Aufstellung.|This finds the best lineup right away.
Drück mal.|Go on, press it.
Zeit für ein Übungsspiel|Time for a practice game
Ein Drittel gegen die Eulen aus Dorfteich.|One period against the Owls from Dorfteich.
Es zählt nicht für die Tabelle, aber ich stehe an der Bande und sage dir, worauf es ankommt.|It doesn't count for the table, but I'll be at the boards telling you what matters.
Du bist der Trainer|You're the coach
Deine Spieler laufen von allein und greifen nach oben an.|Your players skate on their own and attack upwards.
Deine Spieler laufen von allein und greifen nach rechts an.|Your players skate on their own and attack to the right.
Du entscheidest, wer auf dem Eis steht und was gespielt wird.|You decide who is on the ice and what gets played.
Bully!|Face-off!
Block 1 wird müde|Line 1 is getting tired
Siehst du den Balken schrumpfen?|See the bar shrinking?
Müde Beine sind langsame Beine.|Tired legs are slow legs.
Schick einen frischen Block aufs Eis.|Send a fresh line onto the ice.
Jetzt eine Taktik|Now a tactic
Vier hast du dabei, jede wirkt einmal pro Spiel.|You have four, each works once per game.
Such dir eine aus.|Pick one.
Tempo und Pause|Speed and pause
Hier spulst du vor, hältst an oder lässt den Trainer die Blöcke wechseln.|Fast-forward, pause or let the coach change lines here.
Den Rest schaffst du allein, ich feuere dich an!|You can handle the rest, I'll cheer you on!
Riechst du das?|Smell that?
Jedes Spiel heizt meinen Ofen an, und davor taut gerade eine Truhe auf.|Every game heats my stove, and a chest is thawing in front of it.
Komm mit auf den Markt.|Come along to the market.
Die ist so weit|This one's ready
Truhen bekommst du nach Siegen, manchmal auch nach Niederlagen.|You get chests after wins, sometimes after losses too.
Drin sind Karten, Taler und Trainingspunkte.|Inside are cards, thalers and training points.
Mach auf!|Open it!
Zurück in die Zentrale|Back home
Von hier aus siehst du alles auf einen Blick.|From here you see everything at a glance.
Hier geht es zum Ligaspiel|This is where league games start
„Aufs Eis“ spielt live.|“Hit the ice” plays it live.
Hast du es eilig, rechnet „Nur Ergebnis“ die Partie in einer Sekunde aus.|In a hurry? “Result only” works out the game in a second.
Alles klar|All clear
Der Eispass|The Ice Pass
Jedes Spiel, jeder Sieg und jede Aufgabe bringt Punkte.|Every game, every win and every task earns points.
30 Stufen, 30 Belohnungen, und kein Cent echtes Geld.|30 tiers, 30 rewards, and not a cent of real money.
Darauf bestehe ich.|I insist on that.
Gefällt mir|I like it
Deine ersten Schritte|Your first steps
Diese Liste führt dich durch die erste Zeit.|This list guides you through the early days.
Jeder Haken bringt eine Belohnung.|Every check mark earns a reward.
Jetzt gehört die Bande dir|The bench is yours now
Hier, 200 Taler für den Anfang!|Here, 200 thalers to get you started!
Brauchst du mich, findest du mich in den Einstellungen unter „Hilfe“.|If you need me, you'll find me in the settings under “Help”.
Und jetzt raus mit dir, ich muss Kufen schleifen.|Now off you go, I have skates to sharpen.
Danke, Hilde!|Thanks, Hilde!
Soll ich gehen?|Shall I go?
Kein Problem.|No problem.
Du findest mich jederzeit in den Einstellungen unter „Hilfe“.|You can always find me in the settings under “Help”.
Weitermachen|Keep going
Rundgang beenden|End tour
Du bist dran|Your turn
So wird das gemacht!|That's how it's done!
Unentschieden|A tie
Halb so wild|No big deal
Hilde strahlt: „Wechseln im richtigen Moment, dazu eine Taktik, mehr braucht es nicht.“|Hilde beams: “Changing lines at the right moment plus one tactic, that's all it takes.”
Hilde zwinkert: „Dafür ist ein Übungsspiel da. In der Liga geht es über drei Drittel, da bleibt mehr Zeit.“|Hilde winks: “That's what practice games are for. League games last three periods, so there's more time.”
Erste Schritte|First steps
Hilde hat dir eine Liste an die Kabinentür gehängt.|Hilde has pinned a list to the locker room door.
{0} von {1} sind abgehakt.|{0} of {1} are done.
Spiele dein erstes Ligaspiel|Play your first league game
Hol dir einen Trainer, der erste ist kostenlos|Get a coach, the first one is free
Unterschreibe bei einem Sponsor|Sign with a sponsor
Steigere einen Spieler um ein Level|Raise a player by one level
Verziere eine Karte in der Werkstatt|Decorate a card in the workshop
Kaufe oder verkaufe eine Karte auf dem Transfermarkt|Buy or sell a card on the transfer market
Sammle sechs Karten desselben Klubs|Collect six cards from the same club
Gewinne drei Ligaspiele|Win three league games
Liste ausblenden|Hide list
Alles Wichtige auf einen Blick.|Everything important at a glance.
Sie setzt sich aus sechs Werten zusammen, die Eisblume dahinter zeigt sie.|It is made up of six stats, shown by the ice flower behind it.
Das Potenzial ist die Obergrenze fürs Training.|Potential is the cap for training.
Einsätze, Tore und Trainingspunkte bringen Level.|Games, goals and training points earn levels.
Mit Eisspänen schleifst du eine Karte bis zu fünfmal, auch über das Potenzial hinaus.|With ice shavings you can sharpen a card up to five times, even beyond its potential.
Seltenheiten: Stahl, Frost, Polar, Aurora, Ewiges Eis.|Rarities: Steel, Frost, Polar, Aurora, Eternal Ice.
Steigt die Stärke, steigt auch die Seltenheit.|As the rating rises, so does the rarity.
Drei Blöcke mit je fünf Feldspielern und ein Torhüter.|Three lines of five skaters each and one goalie.
Ein Spieler auf fremder Position verliert Stärke.|A player out of position loses rating.
Ein Trainer und dein Stadion geben dauerhafte Vorteile.|A coach and your stadium give permanent bonuses.
Wer spielt, verliert Kraft.|Players lose energy as they play.
Wechsle, bevor der Balken rot wird.|Change lines before the bar turns red.
Liegst du am Ende knapp zurück, kannst du den Torhüter für einen sechsten Feldspieler herausnehmen.|If you're just behind near the end, you can pull the goalie for a sixth skater.
Tasten: 1, 2, 3 für die Blöcke, Q, W, E, R für die Taktiken, P für Pause.|Keys: 1, 2, 3 for lines, Q, W, E, R for tactics, P for pause.
14 Spieltage, danach Playoffs der besten vier.|14 matchdays, then playoffs for the top four.
Drei Punkte für einen Sieg, zwei nach Verlängerung, einer für eine Niederlage nach Verlängerung.|Three points for a win, two after overtime, one for an overtime loss.
Die letzten beiden der Polarkreis-Liga steigen ab, beide Finalisten der Tundra-Liga steigen auf.|The bottom two of the Arctic Circle League go down, both finalists of the Tundra League go up.
Zwischen den Saisons werden alle ein Jahr älter: Junge lernen dazu, Alte bauen ab.|Between seasons everyone gets a year older: the young improve, the old decline.
Turniere|Tournaments
Pokal: vier Runden, wer verliert, ist raus.|Cup: four rounds, lose and you're out.
Wochenevent: jede Woche andere Regeln, fünf Gegner, eine Niederlage ist erlaubt.|Weekly event: new rules every week, five opponents, one loss allowed.
Weltfrostspiele: alle drei Jahre mit einer Länderauswahl.|World Frost Games: every three years with a national team.
Freiluftspiel: ein Heimspiel im Jahr auf dem See.|Outdoor game: one home game a year on the lake.
Im Schnee zählt Kraft mehr als Technik, und du kannst einmal pro Drittel räumen lassen.|In the snow, strength counts for more than skill, and once per period you can have it cleared.
Truhen, Packs und Markt|Chests, packs and market
Truhen tauen durch Spiele, Tore und Siege auf.|Chests thaw through games, goals and wins.
Packs kaufst du mit Talern.|You buy packs with thalers.
Doppelte Karten kannst du verkaufen, tauschen oder zu Eisspänen schleifen.|You can sell or trade duplicate cards, or grind them into ice shavings.
Echtes Geld gibt es in diesem Spiel nirgends.|There is no real money anywhere in this game.
Eispass und Werkstatt|Ice Pass and workshop
Punkte gibt es für Spiele, Siege, Tore und Aufgaben.|You earn points for games, wins, goals and tasks.
12 Punkte sind eine Stufe.|12 points make one tier.
Ein Spieler unterschreibt nach fünf Spielen für dich.|A player signs after five games for you.
Rundgang mit Hilde starten|Start the tour with Hilde
Hilde wartet in den Einstellungen unter „Hilfe“|Hilde is waiting in the settings under “Help”
Alles abgehakt!|All done!
Hilde ist stolz auf dich.|Hilde is proud of you.
Liste abhängen?|Take the list down?
Offene Belohnungen aus der Liste gibt es dann nicht mehr.|Unclaimed rewards from the list will be gone.
Abhängen|Take it down
Stufe|Tier
Punkte|Points
Stufe {0} erreicht|Tier {0} reached
{0} Stufen geschafft|{0} tiers done
Gespielt {0}|Played {0}
Sieg {0}|Win {0}
Tore {0}|Goals {0}
Derbysieg {0}|Derby win {0}
Turniersieg {0}|Tournament win {0}
Playoffs {0}|Playoffs {0}
Freiluftspiel {0}|Outdoor game {0}
Weltfrostspiele in {0}|World Frost Games in {0}
Sieger: {0}|Winners: {0}
Je eine Karte aus {0} verschiedenen Klubs|One card each from {0} different clubs
im Album|in your album
{0} setzt auf „{1}“.|{0} go with “{1}”.
{0} nimmt den Torhüter vom Eis!|{0} pull their goalie!
{0} holt den Torhüter vom Eis!|{0} pull their goalie!
Kurze Drittel|Short Periods
Offenes Visier|Open Season
Schneetreiben|Snow Squall
Schnee bremst die Scheibe. Einmal pro Drittel darfst du räumen lassen.|Snow slows the puck. Once per period you can have the ice cleared.
Dichter Nebel|Thick Fog
Pässe kommen schlechter an, und Torhüter sehen Schüsse spät.|Passes connect less often, and goalies see shots late.
Spiegelglatt|Mirror Ice
Die Scheibe ist schwer zu halten. Fast jeder Scheibengewinn wird zum Konter.|The puck is hard to hold. Almost every steal turns into a counterattack.
Stille Bande|Silent Bench
Taktiken sind für beide Teams verboten.|Tactics are off limits for both teams.
Kalter Start|Cold Start
Ihr beginnt mit einem Rückstand von 0:1.|You start the game trailing 0:1.
Eiskalter Start|Ice-Cold Start
Ihr beginnt mit einem Rückstand von 0:2.|You start the game trailing 0:2.
Wer zuerst drei hat|First to Three
Das dritte Tor eines Teams beendet das Spiel.|The first team to score three goals ends the game.
Nur ein Drittel|One Period Only
Nach zwanzig Minuten ist Schluss. Bei Gleichstand gibt es Verlängerung.|It's all over after twenty minutes. A tie goes to overtime.
Penaltykönig|Shootout King
Es gibt nur das Penaltyschießen.|There is only the shootout.
Tobende Ränge|Roaring Stands
Der Gegner startet mit vollem Momentum.|Your opponent starts with full momentum.
Riese im Tor|Giant in Goal
Der Torhüter des Gegners ist deutlich stärker als sein Team.|The opposing goalie is far stronger than the rest of the team.
Beton angerührt|Concrete Defense
Der Gegner verteidigt mit allem, was er hat.|Your opponent defends with everything they have.
Der Gegner stürmt und lässt hinten Lücken.|Your opponent attacks hard and leaves gaps at the back.
Junges Gemüse|Young Blood
Alte Haudegen|Old Hands
Ohne Glanz|No Shine
Zweite Reihe|Second Row
Tundra-Trikots|Tundra Jerseys
Nur Karten aus Klubs der Tundra-Seite.|Only cards from clubs on the tundra side.
Nordlandtreue|Northern Loyalty
Nur Spieler aus Skarland, Routavia und Firnland.|Only players from Skarland, Routavia and Firnland.
Frische Gesichter|Fresh Faces
Nur Karten mit höchstens zehn Einsätzen.|Only cards with ten games or fewer.
Gewinne mit mindestens {0} Toren Vorsprung|Win by at least {0} goals
Erziele mindestens {0} Tore|Score at least {0} goals
Kassiere höchstens ein Gegentor|Concede no more than one goal
Kassiere höchstens {0} Gegentore|Concede no more than {0} goals
Kassiere kein Gegentor|Don't concede a goal
Fahre {0} Checks|Land {0} hits
Schieße {0}-mal aufs Tor|Take {0} shots on goal
Sammle höchstens {0} Strafminuten|Take no more than {0} penalty minutes
Bleib ohne Strafe|Take no penalties
Triff in Überzahl|Score a power-play goal
Triff, während Block 3 auf dem Eis ist|Score while line 3 is on the ice
Lass einen Verteidiger treffen|Get a goal from a defender
Lass {0} verschiedene Spieler treffen|Get goals from {0} different players
Schieß das erste Tor des Spiels|Score the first goal of the game
Führe nach dem ersten Drittel|Lead after the first period
Gewinne ohne Verlängerung|Win without overtime
Gewinne ohne eine einzige Taktik|Win without using a single tactic
Lass einen Spieler zweimal treffen|Have one player score twice
Lass einen Spieler dreimal treffen|Have one player score three times
Triff im letzten Drittel|Score in the final period
Gewinne das Penaltyschießen mit zwei Treffern Vorsprung|Win the shootout by two goals
Lass höchstens einen Penalty rein|Let in no more than one shootout attempt
Birkenbucht|Birch Bay
Kleine Häfen, dünnes Eis und viel Herz|Small harbors, thin ice and plenty of heart
Hier hat alles angefangen. Früher zog eine Mannschaft von Bucht zu Bucht und spielte um die Krone des Nordens. Als sie zerbrach, nahm jede Gegend einen Splitter mit.|This is where it all began. Long ago, a team traveled from bay to bay and played for the Crown of the North. When it shattered, every region took a shard home.
Den Splitter? Den hatten schon meine Großeltern im Netz. Hol ihn dir, wenn du kannst.|The shard? My grandparents already had it in their nets. Come and get it, if you can.
Sauber gespielt. Nimm ihn mit, bei uns hat er lange genug nach Fisch gerochen.|Nicely played. Take it with you, it has smelled of fish here for long enough.
Nebelwald|Mistwood
Wo man die Scheibe erst hört und dann sieht|Where you hear the puck before you see it
Im Nebelwald brennen die Laternen auch am Mittag. Verlass dich auf deine Blöcke, nicht auf deine Augen.|In Mistwood the lanterns burn even at noon. Trust your lines, not your eyes.
Wir haben euch schon gehört, da wart ihr noch zwei Täler entfernt.|We heard you coming when you were still two valleys away.
Der Wald hat zugesehen und nickt. Der zweite Splitter gehört euch.|The forest was watching, and it nods. The second shard is yours.
Kupfertal|Copper Valley
Funken, Dampf und Schultern wie Schränke|Sparks, steam and shoulders like wardrobes
Unter Tage wird jede Schicht mit einem Spiel beendet. Die Leute hier sind freundlich, ihre Checks sind es nicht.|Down in the mines, every shift ends with a game. The people here are friendly. Their hits are not.
Wer hier gewinnt, hat sich den Helm verdient. Setz schon mal einen auf.|Win here and you have earned your helmet. Better put one on already.
Das war ehrliche Arbeit. Der Splitter liegt in der Werkzeugkiste, ganz unten.|That was honest work. The shard is in the toolbox, right at the bottom.
Gletscherpass|Glacier Pass
Dünne Luft und blankes Blau|Thin air and bare blue
Über den Pass kommt nur, wer sich seine Kraft einteilt. Wechsle früh, atme tief und schau nicht nach unten.|Only those who pace themselves make it over the pass. Change lines early, breathe deep and don't look down.
Man sagt, uns gibt es gar nicht. Frag nach dem Spiel noch einmal.|They say we don't even exist. Ask again after the game.
Ihr dürft allen erzählen, dass es uns gibt. Und dass ihr gewonnen habt.|You may tell everyone that we exist. And that you won.
Donnerküste|Thunder Coast
Jede Welle klatscht Beifall, nur nicht für euch|Every wave applauds, just not for you
Draußen an den Klippen spielen sie, bis die Gischt gefriert. Fünf Splitter klirren schon in meiner Tasche, wenn wir hier fertig sind.|Out on the cliffs they play until the spray freezes. Once we are done here, five shards will be clinking in my bag.
Der Sturm steht auf unserer Seite. Wir haben ihn gefragt.|The storm is on our side. We asked it.
Sogar der Donner ist kurz still. Hier ist euer Splitter, haltet ihn gut fest.|Even the thunder is quiet for a moment. Here is your shard, hold on to it tightly.
Lichterfeld|Field of Lights
Am Ende der Karte beginnt das Nordlicht|Where the map ends, the northern lights begin
Hinter dem letzten Zaun liegt das älteste Eis der Welt. Hier wartet das Team, das die Krone zuletzt getragen hat.|Beyond the last fence lies the oldest ice in the world. The team that last wore the crown is waiting there.
Wir haben sehr lange auf jemanden gewartet, der so spielt wie ihr. Zeigt es uns.|We have waited a very long time for someone who plays like you. Show us.
Dann ist die Krone wieder ganz. Tragt sie nicht im Schrank, sondern aufs Eis.|Then the crown is whole again. Don't keep it in a cabinet, wear it on the ice.
Birkensteg|Birch Jetty
Netzflicker|Netmenders
Zum Warmwerden ein Freundschaftsspiel zwischen zwei Fischkuttern.|A friendly between two fishing boats, just to warm up.
Kräuteracker|Herb Acre
Stachler|Pricklers
Die haben noch Heu im Stall, also geht es schnell.|They still have hay to bring in, so this will be quick.
Mühlbach|Mill Brook
Nachtwächter|Night Watch
Sie sind immer wach, aber selten schnell.|Always awake, rarely fast.
Fischerkai|Fisher's Quay
Scherenhände|Pincers
Hier zählt der Fang vom Vortag als Führung. Frag nicht.|Yesterday's catch counts as a lead here. Don't ask.
Weidengrund|Willow Hollow
Quakfrösche|Croakers
Laut, fröhlich und aus jeder Lage gefährlich.|Loud, cheerful and dangerous from anywhere.
Föhrenhag|Pinegrove
Waldschrate|Wood Sprites
Drei Tore, dann ruft die Suppe.|Three goals, then the soup is calling.
Postbrücke|Post Bridge
Schlepper|Haulers
Bei Schnee fährt hier kein Zug, aber gespielt wird immer.|No trains run here when it snows, but there is always a game.
Treibholzer|Driftwooders
Der ganze Hafen steht am Rand und singt.|The whole harbor is standing around the rink, singing.
Käuzchenried|Owlet Marsh
Nachtrufer|Night Callers
Sie rufen sich die Scheibe zu, statt hinzusehen.|They call for the puck instead of looking for it.
Fuchsgraben|Fox Hollow
Rotschwänze|Redtails
Hier spielen nur die Jungen, die Alten kochen Punsch.|Only the young ones play here, the old ones make punch.
Sumpfkate|Swamp Cabin
Moorgeister|Bog Spirits
Wer an der Bande ruft, weckt den Sumpf. Also bleibt es still.|Shout from the bench and you wake the swamp. So it stays quiet.
Pechhütte|Pitch Hut
Köhler|Charburners
Rauch in der Lunge, Kohle unter den Kufen.|Smoke in their lungs, coal under their blades.
Igelloh|Hedgehog Glade
Borstenvieh|Bristlebacks
Sie halten, haken und entschuldigen sich danach.|They hold, they hook, and then they apologize.
Krähenhorst|Crow's Nest
Rabauken|Rowdies
Die lassen nur Leute von der Tundra-Seite aufs Eis.|They only let people from the tundra side onto the ice.
Farnkuhle|Fern Dell
Unken|Fire Toads
Eine Unke hat das Ergebnis schon vorhergesagt.|A toad has already predicted the score.
Geweihwächter|Antler Guard
Zwölf Laternen, elf Schatten und ein sehr großer Hirsch.|Twelve lanterns, eleven shadows and one very large stag.
Schachtende|Shaft's End
Grubenlampen|Mine Lamps
Die Pause zwischen zwei Schichten dauert genau ein Drittel.|The break between two shifts lasts exactly one period.
Schlackenhof|Cinder Yard
Feuermolche|Fire Newts
Hier wird geschossen, bis das Eis glüht.|They shoot here until the ice glows.
Erzwaage|Ore Scales
Schmiedegesellen|Smith's Mates
Sie schlagen nur auf Metall. Meistens.|They only hit metal. Mostly.
Lorengleis|Minecart Track
Stellwärter|Signalmen
Glänzende Karten kommen hier nicht durch die Schranke.|Shiny cards don't make it past the gate here.
Gussheim|Castington
Klöppler|Clappers
Im Tor steht ein Kerl, der sonst Glocken trägt.|The guy in goal usually carries bells.
Funkenschlucht|Spark Gorge
Zündler|Firestarters
Kurze Lunte, kurzes Spiel.|Short fuse, short game.
Haldenkopf|Tailings Top
Steiger|Foremen
Unter dreißig gilt man hier noch als Lehrling.|Under thirty, you still count as an apprentice here.
Wühlmäuse|Burrowers
Sie graben sich vor dem Tor ein. Wortwörtlich.|They dig in around their net. Literally.
Firnsattel|Firn Saddle
Seilschaft|Rope Team
Oben ist die Luft dünn, und die Beine werden schwer.|The air is thin up here, and legs grow heavy.
Steilkamm|Steep Ridge
Kraxler|Scramblers
Hier fällt sogar der Schiedsrichter um.|Even the referee falls over here.
Schneeloch|Snow Hole
Wiesel|Weasels
Eure Stars tragen heute das Gepäck. Andere sind dran.|Your stars are carrying the bags today. It's someone else's turn.
Eisgrotte|Ice Grotto
Blaulichter|Blue Lights
In der Grotte ist nur Platz für einen Schützen und ein Tor.|There is only room for one shooter and one net in the grotto.
Lawinenhang|Avalanche Slope
Donnerer|Thunderers
Bis ihr oben seid, haben die schon zweimal getroffen.|By the time you reach the top, they have already scored twice.
Dohlenjoch|Jackdaw Pass
Segler|Gliders
Nur wer Schnee in der Stimme hat, darf hier spielen.|Only those with snow in their voice may play here.
Himmelssteig|Sky Trail
Sterngucker|Stargazers
Sie sehen den Schnee kommen. Ihr spürt ihn nur.|They see the snow coming. You only feel it.
Zottelbrüder|Shaggy Brothers
Große Fußspuren führen aufs Eis. Keine führt wieder herunter.|Large footprints lead onto the ice. None lead back off.
Klippenrand|Cliff Edge
Brandungsreiter|Surf Riders
Die Wellen brüllen für sie. Brüllt zurück.|The waves roar for them. Roar back.
Krabbenriff|Crab Reef
Zwicker|Nippers
Einmal gezwickt, zwei Minuten draußen.|One nip, two minutes out.
Leuchtfeuer|Beacon Light
Strandwächter|Beach Guards
Sie wollen neue Gesichter sehen, die alten kennen sie schon.|They want to see new faces, they already know the old ones.
Hornbucht|Horn Cove
Stoßzähne|Tusks
Wenig Zeit, ein Tor zurück und Gischt im Gesicht.|Little time, one goal down and spray in your face.
Wrackmole|Wreck Pier
Klabauter|Bilge Goblins
Man hört sie kichern, lange bevor man sie sieht.|You hear them giggling long before you see them.
Glockenboje|Bell Buoy
Heuler|Howlers
Der Wind heult so laut, dass jede Ansage verweht.|The wind howls so loudly that every call is blown away.
Blitzklippe|Lightning Cliff
Wetterleuchten|Sheet Lightning
Schießen, umfallen, aufstehen, schießen.|Shoot, fall over, get up, shoot.
Kraken|Krakens
Acht Arme, und in jedem ein Schläger.|Eight arms, and a stick in each of them.
Polarhof|Polar Court
Silberfüchse|Silver Foxes
Kein Trick, keine Ausrede. Einfach verdammt gut.|No tricks, no excuses. Just really, really good.
Weißkuppe|White Knoll
Schneekäuze|Snow Owls
Ihre Jüngsten fliegen schon wie die Großen.|Their youngest already fly like the grown-ups.
Kraterrand|Crater Rim
Einschläger|Impacts
Drei Einschläge, dann ist es wieder dunkel.|Three impacts, then it goes dark again.
Kronsaal|Crown Hall
Hofgarde|Court Guard
Sie bewachen einen leeren Thron und ein volles Tor.|They guard an empty throne and a very full net.
Ewigtann|Everfir
Baumriesen|Tree Giants
Älter als jede Tabelle und auch so stur.|Older than any league table, and just as stubborn.
Glutkessel|Ember Kettle
Ascheläufer|Ash Runners
Unter dem Eis brodelt es. Bleibt nicht stehen.|Something is bubbling under the ice. Keep moving.
Spiegeltor|Mirror Gate
Eisritter|Ice Knights
Ein Tor aus Eis, davor ein Ritter. Mehr braucht es nicht.|A gate of ice with a knight in front of it. Nothing more is needed.
Kronenbären|Crown Bears
Sie haben die Krone zuletzt getragen. Heute tragen sie ihre alten Trikots.|They were the last to wear the crown. Today they are wearing their old jerseys.
Polarstern-Cup|North Star Cup
Drachenboote|Dragonboats
Luchse|Lynxes
Greife|Griffins
Murmeltiere|Marmots
Dachse|Badgers
Schwäne|Swans
Kraniche|Cranes
Bring dein Team auf Stärke {0}|Bring your team to a rating of {0}
Bring einen Trainer auf zwei Sterne|Bring a coach to two stars
Gewinne {0} Stationen am Nordpfad|Win {0} stops on the North Trail
Sammle {0} Sterne am Nordpfad|Collect {0} stars on the North Trail
Hol dir den Splitter aus: {0}|Win the shard from: {0}
Gewinne ein Spiel im Nordlicht-Pokal|Win a game in the Northern Lights Cup
Erreiche das Halbfinale im Nordlicht-Pokal|Reach the semifinals of the Northern Lights Cup
Erreiche das Finale im Nordlicht-Pokal|Reach the final of the Northern Lights Cup
Erreiche die Playoffs|Reach the playoffs
Erreiche die Playoffs der Polarkreis-Liga|Reach the playoffs of the Arctic Circle League
Spiele in der Polarkreis-Liga|Play in the Arctic Circle League
Gewinne {0} Spiele in der Polarkreis-Liga|Win {0} games in the Arctic Circle League
Schaffe {0} Siege in einem Wochenevent|Get {0} wins in one weekly event
Lass einen Spieler {0} Tore für dich schießen|Have one player score {0} goals for you
Gewinne zusammen {0} große Titel in Liga, Pokal und Polarstern-Cup|Win a total of {0} major titles across the league, the cup and the North Star Cup
Werde Meister der Polarkreis-Liga|Become champions of the Arctic Circle League
Werde {0}-mal Meister der Polarkreis-Liga|Become Arctic Circle League champions {0} times
Gewinne ein Spiel im Polarstern-Cup|Win a game in the North Star Cup
Gewinne {0} Spiele im Polarstern-Cup|Win {0} games in the North Star Cup
Gewinne den Polarstern-Cup|Win the North Star Cup
Erreiche das Finale im Polarstern-Cup|Reach the final of the North Star Cup
Erreiche das Halbfinale im Polarstern-Cup|Reach the semifinals of the North Star Cup
Hol dir {0} Abzeichen in Gold|Earn {0} gold badges
Verpflichte einen Trainer|Hire a coach
Ein Teich, ein Traum|A Pond, a Dream
Jeder große Klub hat einmal auf einem Teich angefangen. Ich schreibe ab jetzt mit, was wir erleben.|Every great club once started out on a pond. From now on, I am writing down everything we go through.
Die Halle wird voll|A Full House
Letzte Woche musste ich Stühle aus der Schule holen. So viele wollten euch sehen.|Last week I had to borrow chairs from the school. That is how many people came to see you.
Nach oben|Moving Up
Oben in der Polarkreis-Liga kennt uns noch niemand. Das ist der beste Moment, um anzukommen.|Nobody up in the Arctic Circle League knows us yet. That is the best time to arrive.
Neue Nachbarn|New Neighbors
Die Hallen sind größer, die Checks härter und der Kakao ist teurer. Willkommen in der ersten Liga.|The arenas are bigger, the hits are harder and the cocoa costs more. Welcome to the top league.
Ein Name, den man kennt|A Household Name
Heute hat mich am Markt jemand gefragt, ob ich die Zeugwartin von diesem Klub bin. Ich bin sehr gewachsen.|Today someone at the market asked me if I'm the equipment manager of that club. I have never stood taller.
Silber im Schrank|Silver on the Shelf
Der Schrank im Vereinsheim ist noch ziemlich leer. Ich habe trotzdem schon Staub gewischt.|The cabinet in the clubhouse is still pretty empty. I have dusted it anyway.
Alle reden von der Krone der Liga. Ich rede nur noch davon, wer nach der Feier aufräumt.|Everyone is talking about the league crown. All I talk about is who will clean up after the party.
Über alle Grenzen|Across All Borders
Ein Brief mit acht Briefmarken aus acht Ländern. Der Polarstern-Cup ruft, und wir packen Mützen ein.|A letter with eight stamps from eight countries. The North Star Cup is calling, and we are packing our beanies.
Unter dem Polarstern|Under the North Star
Nachts leuchtet er genau über der Halle. Ich glaube nicht an Zeichen, aber ich habe ein Foto gemacht.|At night it shines right above the arena. I don't believe in signs, but I did take a photo.
Die Krone des Nordens|The Crown of the North
Sechs Splitter, ein Klub und eine Zeugwartin mit nassen Augen. Bringt es zu Ende.|Six shards, one club and an equipment manager with wet eyes. See it through.
Reise|Journey
1 Stern|1 star
{0} Sterne|{0} stars
Sterne|Stars
{0} Min.|{0} min
{0} Std. {1} Min.|{0} h {1} min
Nordpfad|North Trail
Karrierebuch|Career Book
Die Krone des Nordens ist wieder ganz|The Crown of the North is whole again
Alle sechs Splitter liegen an ihrem Platz.|All six shards are back in place.
1 von 6 Splittern habt ihr schon gefunden.|You have found 1 of 6 shards so far.
{0} von 6 Splittern habt ihr schon gefunden.|You have found {0} of 6 shards so far.
Vor langer Zeit zerbrach sie in sechs Splitter. In jeder Gegend liegt einer, und jeder wird bewacht.|Long ago it broke into six shards. There is one in every region, and each of them is guarded.
noch verschlossen|still locked
Ihr|You
Gegner|Opponent
Gewinne das Spiel|Win the game
Gewinne zuerst bei der Station {0}.|First win at the stop {0}.
Für das Spiel um den Splitter braucht ihr {0} Sterne aus dieser Gegend. Bis jetzt sind es {1}. Spielt Stationen noch einmal und holt die fehlenden Sterne.|You need {0} stars from this region to play for the shard. So far you have {1}. Replay some stops and pick up the missing stars.
Für das Spiel um den Splitter braucht ihr {0} Sterne aus dieser Gegend.|You need {0} stars from this region to play for the shard.
Bis jetzt sind es {0}.|So far you have {0}.
Spielt Stationen noch einmal und holt die fehlenden Sterne.|Replay some stops and pick up the missing stars.
Spiel um den Splitter|Game for the shard
Station {0} von 8|Stop {0} of 8
Station {0}|Stop {0}
Zwei besondere Regeln|Two special rules
Besondere Regel|Special rule
Regeln|Rules
Hier gelten die normalen Regeln.|The normal rules apply here.
Beim ersten Sieg:|For the first win:
Jeder weitere Sieg bringt {0} Taler, jeder neue Stern Eisspäne.|Every further win earns {0} thalers, every new star earns ice shavings.
Auf einem Platz hilft ein Leihspieler aus, weil dir passende Karten fehlen.|A loan player fills one spot because you are short on matching cards.
Auf {0} Plätzen helfen Leihspieler aus, weil dir passende Karten fehlen.|Loan players fill {0} spots because you are short on matching cards.
Drei Sterne|Three stars
Sterne in dieser Gegend|Stars in this region
Für den Splitter|For the shard
Zurück zur Station|Back to the stop
1 Eisspan|1 ice shaving
Splitter {0} von 6 gehört euch!|Shard {0} of 6 is yours!
Splitter {0} von 6|Shard {0} of 6
Sieg bei: {0}.|Win at: {0}.
Diesmal nicht.|Not this time.
Am Nordpfad kostet eine Niederlage nichts. Du kannst es sofort noch einmal versuchen.|Losing on the North Trail costs nothing. You can try again right away.
Eine Sternen-Belohnung|A star reward
wartet auf der Karte.|is waiting on the map.
Der Polarstern gehört euch!|The North Star is yours!
Silber im Polarstern-Cup!|Silver in the North Star Cup!
Bronze im Polarstern-Cup!|Bronze in the North Star Cup!
Für euch ist der Cup vorbei.|The cup is over for you.
Ein Sieg gegen die Besten.|A win against the best.
Die Krone ist wieder ganz!|The crown is whole again!
Als Nächstes|Up next
Als Nächstes:|Up next:
Alle sechs Gegenden sind bereist. Auf der Karte warten noch Sterne, und das Karrierebuch hat auch noch leere Zeilen.|You have traveled through all six regions. There are still stars waiting on the map, and the Career Book still has some empty lines.
Weiter nach Norden|Onward north
Zurück zur Karte|Back to the map
Neu in deiner Werkstatt:|New in your workshop:
seit dem letzten großen Update|since the last big update
Spielzeit|Play time
Saisons|Seasons
Eure Reise|Your journey
Hin|Go
Seite umblättern|Turn the page
Belohnung|Reward
Kapitel {0} von {1}|Chapter {0} of {1}
Kapitel {0}|Chapter {0}
Alle {0} Kapitel|All {0} chapters
Alle Kapitel|All chapters
Am Nordpfad fehlen noch {0} Sterne.|There are still {0} stars left on the North Trail.
Am Nordpfad fehlen noch 1 Stern.|There is still 1 star left on the North Trail.
Sogar alle {0} Sterne am Nordpfad gehören euch.|You even have all {0} stars on the North Trail.
Das Buch ist voll|The book is full
Ich habe jede Zeile aufgehoben. Die Krone steht im Vereinsheim, und ihr habt immer noch Lust auf Eis. Genau so habe ich mir das vorgestellt.|I have kept every line. The crown is in the clubhouse, and you still can't get enough of the ice. This is exactly how I pictured it.
Noch einmal ansehen|Look at it again
Siege|Wins
Titel|Titles
Vom zugefrorenen Teich bis hierher: {0} hat alle zehn Kapitel geschrieben. Hilde wischt sich eine Träne weg und behauptet, es sei der Wind.|From a frozen pond all the way here: {0} have written all ten chapters. Hilde wipes away a tear and claims it is just the wind.
Vom zugefrorenen Teich bis hierher: {0} hat alle zehn Kapitel geschrieben.|From a frozen pond all the way here: {0} have written all ten chapters.
Hilde wischt sich eine Träne weg und behauptet, es sei der Wind.|Hilde wipes away a tear and claims it is just the wind.
Dein Klub spielt weiter, so lange du möchtest. Es warten neue Saisons, neue Talente und vielleicht noch ein paar Sterne.|Your club plays on for as long as you like. New seasons, new talents and maybe a few more stars are waiting.
1. Gruppenspiel|Group game 1
2. Gruppenspiel|Group game 2
3. Gruppenspiel|Group game 3
Ihr seid dabei!|You're in!
Der Cup der Besten|The cup of the best
In der nächsten Saison spielt ihr gegen sieben Klubs aus sieben Ländern.|Next season you will play against seven clubs from seven countries.
Acht Klubs aus acht Ländern spielen um den Polarstern. Dabei ist, wer in der {0} die Hauptrunde unter den ersten zwei beendet, Meister wird oder den Nordlicht-Pokal gewinnt.|Eight clubs from eight countries play for the North Star. To qualify, finish the {0} regular season in the top two, become champions or win the Northern Lights Cup.
Acht Klubs aus acht Ländern spielen um den Polarstern.|Eight clubs from eight countries play for the North Star.
Dabei ist, wer in der {0} die Hauptrunde unter den ersten zwei beendet, Meister wird oder den Nordlicht-Pokal gewinnt.|To qualify, finish the {0} regular season in the top two, become champions or win the Northern Lights Cup.
Die Qualifikation für die nächste Saison habt ihr schon sicher.|You have already qualified for next season.
Die sieben Gegner|The seven opponents
Silber im Polarstern-Cup|Silver in the North Star Cup
Bronze im Polarstern-Cup|Bronze in the North Star Cup
Ihr seid der beste Klub der nördlichen Welt. Der Stern steht in eurer Vitrine.|You are the best club in the northern world. The star is in your cabinet.
Den Cup holt: {0}. Qualifiziert euch wieder und greift neu an.|Cup winners: {0}. Qualify again and have another go.
Den Cup holt: {0}.|Cup winners: {0}.
Qualifiziert euch wieder und greift neu an.|Qualify again and have another go.
Ihr habt Stärke {0}, der Gegner {1}.|Your rating is {0}, your opponent's is {1}.
aus {0}|from {0}
Alle Stationen bereist|All stops visited
Nächste Station: {0}|Next stop: {0}
Noch {0} Sterne bis zum Splitter|{0} more stars to the shard game
Kapitel geschafft!|Chapter complete!
Kapitel {0} geschafft|Chapter {0} complete
Hej! Dein Klub, deine Karten und deine Saison sind alle noch da. Ich habe die Landkarte vom Dachboden geholt, und das hier ist dazugekommen:|Hej! Your club, your cards and your season are all still here. I fetched the old map from the attic, and this is what's new:
Sechs Gegenden, 48 Stationen mit eigenen Regeln und 144 Sterne. Hol die Splitter der alten Krone zurück.|Six regions, 48 stops with rules of their own and 144 stars. Bring back the shards of the old crown.
Zehn Kapitel führen vom Teich bis zur Krone des Nordens.|Ten chapters lead from the pond to the Crown of the North.
Wer oben mitspielt, trifft auf die besten Klubs aus sieben Ländern.|Play at the top and you will meet the best clubs from seven countries.
Mehr Zeit zum Wachsen|More time to grow
Karten entwickeln sich ruhiger, seltene Karten bleiben länger etwas Besonderes. Was du schon hast, behältst du.|Cards develop at a calmer pace, and rare cards stay special for longer. You keep everything you already have.
Zur Landkarte|To the map
Mehr Karten und bessere Chancen auf Polar. Mindestens eine Frost-Karte ist dabei.|More cards and better odds of Polar. At least one Frost card is included.
Nordheld|Northern Hero
Bester Spieler beim Gewinn eines Splitters am Nordpfad|Best player when winning a shard on the North Trail
Polarstern|North Star
Bester Spieler im gewonnenen Finale des Polarstern-Cups|Best player when winning the North Star Cup final
Der Cup der besten Klubs aus acht Ländern.|The cup for the best clubs from eight countries.
Krone des Nordens|Crown of the North
Sechs Splitter, zehn Kapitel, eine lange Reise.|Six shards, ten chapters, one long journey.
8 Frost-Karten|8 Frost cards
6 Polar-Karten|6 Polar cards
4 Aurora-Karten|4 Aurora cards
Der Splitter gehört euch!|The shard is yours!
Station geschafft!|Stop complete!
Polarstern-Sieger!|North Star champions!
Sieg unter Sternen!|A win under the stars!
Im Karrierebuch abgehakt:|Ticked off in the Career Book:
Ein Splitter kehrt heim|A shard comes home
{0} gibt den Splitter her|{0} hands over the shard
{0} greift nach den Sternen!|{0} reach for the stars!
Der Polarstern leuchtet über {0}!|The North Star shines over {0}!
Der Norden staunt über {0}|The North marvels at {0}
Auswärts und trotzdem zu Hause|On the road, yet right at home
{0} findet den Weg|{0} finds the way
Der Weg nach Norden ist weit|It's a long way north
{0} verteidigt sein Eis|{0} defends its ice
Der Splitter wurde in einen Schal gewickelt und dreimal nachgezählt.|The shard was wrapped in a scarf and counted three times.
Über der Halle stand der Polarstern, und niemand wollte nach Hause gehen.|The North Star stood above the arena, and nobody wanted to go home.
Nach dem Spiel gab es Suppe für beide Teams.|After the game there was soup for both teams.
Die Suppe danach schmeckte trotzdem.|The soup afterwards still tasted good.
Steuerrad|Ship's Wheel
Besiege Kapitänin Ragna in der Birkenbucht|Beat Captain Ragna in Birch Bay
Kupferader|Copper Vein
Besiege Kapitänin Griet im Kupfertal|Beat Captain Griet in Copper Valley
Brandung|Breakers
Besiege Kapitänin Malin an der Donnerküste|Beat Captain Malin on Thunder Coast
Nebelschwaden|Drifting Fog
Besiege Kapitän Ansgar im Nebelwald|Beat Captain Ansgar in Mistwood
Gletscherspalt|Crevasse
Besiege Kapitän Loris am Gletscherpass|Beat Captain Loris at Glacier Pass
Nordkrone|Northern Crown
Besiege Kapitän Isbrand im Lichterfeld|Beat Captain Isbrand in the Field of Lights
Der Nordpfad|The North Trail
Zwischen den Ligaspielen gehen wir auf Reisen: sechs Gegenden, 48 Gegner mit eigenen Regeln und eine zerbrochene Krone. Eine Niederlage kostet dort nichts.|Between league games we go traveling: six regions, 48 opponents with rules of their own and one broken crown. Losing costs nothing out there.
Da will ich hin|I want to go there
Mein Karrierebuch|My Career Book
Zehn Kapitel, je fünf Ziele. Ich hake alles ab, du brauchst nur zu spielen. Bist du mal unsicher, was als Nächstes kommt, schau hier hinein.|Ten chapters, five goals each. I tick everything off, all you have to do is play. If you are ever unsure what comes next, take a look in here.
Gewinne die erste Station am Nordpfad|Win the first stop on the North Trail
Sechs Gegenden mit je acht Stationen. Jede hat eigene Regeln, und eine Niederlage kostet nichts.|Six regions with eight stops each. Every stop has its own rules, and losing costs nothing.
Drei Sterne pro Station: einer für den Sieg, zwei für Zusatzziele. Du musst sie nicht alle im selben Spiel holen.|Three stars per stop: one for the win, two for bonus goals. You don't have to get them all in the same game.
Für das letzte Spiel einer Gegend brauchst du zwölf Sterne. Der Sieg bringt einen Splitter der Krone und eine Verzierung für die Werkstatt.|You need twelve stars for the last game of a region. Winning it earns you a shard of the crown and a decoration for the workshop.
Manche Stationen lassen nur bestimmte Karten zu. Fehlen dir welche, springen Leihspieler ein.|Some stops only allow certain cards. If you are short, loan players step in.
Zehn Kapitel mit je fünf Zielen. Was erreicht ist, bleibt abgehakt.|Ten chapters with five goals each. Once a goal is ticked off, it stays that way.
Sind alle fünf Ziele geschafft, blätterst du um und bekommst eine Belohnung.|Once all five goals are done, you turn the page and collect a reward.
Das Buch zeigt auch deine Spielzeit. Sie zählt nur, wenn du wirklich spielst.|The book also shows your play time. It only counts while you are actually playing.
Polarstern-Cup: für die ersten zwei der Hauptrunde der Polarkreis-Liga, für den Meister und den Pokalsieger, immer in der Saison danach.|North Star Cup: for the top two of the Arctic Circle League regular season, the champions and the cup winners, always in the following season.
Folie „{0}“|“{0}” foil
Rahmen „{0}“|“{0}” frame
Neue Sterne|New stars
{0} für {1} Eisspäne|{0} for {1} ice shavings
Chemie gibt es für gleichen Klub, gleiches Land und Rollen, die zusammenpassen.|You get chemistry for the same club, the same country and roles that fit together.
Momentum|Momentum
Das Spiel steigt nach Spieltag {0}.|The game takes place after matchday {0}.
Neue Sterne {0}|New stars {0}
Taiga-Liga|Taiga League
Fjord-Liga|Fjord League
Teich-Liga|Pond League
Moschusochsen|Musk Oxen
Zottelring|Shaggy Ring
Biber|Beavers
Dammhalle|Dam Hall
Spechte|Woodpeckers
Hohlstamm|Hollow Trunk
Fliegenpilze|Toadstools
Hexenring|Fairy Ring
Elche|Moose
Schaufelhalle|Antler Hall
Auerhähne|Grouse
Fächerdach|Fan Roof
Keiler|Boars
Eichelgrund|Acorn Hollow
Eichhörnchen|Squirrels
Nussknackerhalle|Nutcracker Hall
Äxte|Axes
Sägewerk|Sawmill
Möwen|Gulls
Fischbrötchen-Arena|Fish Roll Arena
Leuchttürme|Lighthouses
Lampenhaus|Lamp House
Seepferdchen|Seahorses
Algengarten|Kelp Garden
Flaschenpost|Bottle Mail
Strandgut|Flotsam
Papageitaucher|Puffins
Felsnische|Rock Ledge
Windrosen|Compass Roses
Halle Acht Winde|Eight Winds Hall
Robben|Seals
Sandbank|Sandbank
Quallen|Jellyfish
Leuchtbecken|Glow Basin
Blesshühner|Coots
Entenweiher|Duck Pond
Karpfen|Carp
Schilfgürtel|Reed Belt
Mühlräder|Mill Wheels
Mahlgang|Millstone
Milchkannen|Milk Churns
Alte Molkerei|Old Dairy
Rüben|Beets
Feldscheune|Field Barn
Zaunkönige|Wrens
Gartenlaube|Garden Shed
Teekessel|Teakettles
Warme Stube|Warm Parlour
Zottelderby|Shaggy derby
Dammderby|Dam derby
Klopfderby|Knock-knock derby
Pilzderby|Mushroom derby
Schaufelderby|Antler derby
Balzderby|Strutting derby
Eichelderby|Acorn derby
Nussderby|Nut derby
Sägederby|Sawmill derby
Möwenderby|Gull derby
Lampenderby|Lamp derby
Algenderby|Kelp derby
Korkenderby|Cork derby
Klippenderby|Cliff derby
Wetterderby|Weather derby
Sandbankderby|Sandbank derby
Leuchtderby|Glow derby
Weiherderby|Duck pond derby
Schilfderby|Reed derby
Mühlenderby|Mill derby
Molkereiderby|Dairy derby
Ackerderby|Field derby
Heckenderby|Hedge derby
Teestubenderby|Tearoom derby
Steige in eine höhere Liga auf|Win promotion to a higher league
Steige {0}-mal auf|Win promotion {0} times
Taiga-Meister|Taiga champions
Die beste Mannschaft der dritten Liga.|The best team in the third league.
Fjord-Meister|Fjord champions
Die beste Mannschaft der vierten Liga.|The best team in the fourth league.
Teich-Meister|Pond champions
Die beste Mannschaft der fünften Liga.|The best team in the fifth league.
Weniger Stahl, mehr von den stärksten Karten, die du gerade finden kannst.|Less Steel, more of the strongest cards you can find right now.
Kein Stahl, dafür die besten Aussichten auf seltene Karten.|No Steel, but the best chances of rare cards.
Drei Karten und ein ordentlicher Beutel Taler.|Three cards and a decent bag of thalers.
Vier Karten, dazu vielleicht ein Trainer.|Four cards, plus maybe a coach.
Die seltenste Truhe mit den besten Karten, und oft steckt ein Trainer drin.|The rarest chest with the best cards, and there is often a coach inside.
Eines der besten Talente bis 22, die du finden kannst|One of the best talents up to age 22 you can find
Leute vom Land|Country folk
Nur Karten von Klubs, die nie ganz oben angefangen haben.|Only cards from clubs that did not start out at the very top.
Die lassen nur Leute vom Land aufs Eis.|They only let country folk onto the ice.
Steige in die {0} auf|Win promotion to the {0}
Vom Dorfteich ans Meer: In der Fjord-Liga kennt uns noch niemand. Das ist der beste Moment, um anzukommen.|From the village pond to the sea: nobody knows us in the Fjord League yet. That is the best moment to arrive.
Die Hallen sind größer, die Checks härter und der Kakao ist teurer. Und hinter dem nächsten Wald liegt schon die nächste Liga.|The arenas are bigger, the checks are harder and the cocoa costs more. And beyond the next forest lies the next league.
Noch eine Stufe, dann spielen wir ganz oben. Der Schrank im Vereinsheim ist abgestaubt, es fehlt nur noch etwas Silbernes.|One more step and we play at the very top. The cabinet in the clubhouse is dusted, all it needs now is something silver.
je Karte|per card
ab {0}|from the {0}
{0}, ab der {1}|{0}, from the {1}
Ab der|From the
Legende {0}, ab der {1}|Legend {0}, from the {1}
Sammle Spielerkarten, forme drei Blöcke und führe deinen Klub vom Dorfteich durch fünf Ligen bis ganz nach oben.|Collect player cards, build three lines and lead your club from the village pond through five leagues to the very top.
Karten bis {0}, Potenzial bis {1}|Cards up to {0}, potential {1}
Alle Karten, auch Legenden|Every card, legends too
Ligaleiter|League ladder
Ihr seid hier|You are here
{0}, Tabelle ansehen|{0}, view the table
Mit dem Aufstieg in die {0}: Stärke {1}, Potenzial {2}.|With promotion to the {0}: strength {1}, potential {2}.
Die Ligaleiter|The league ladder
Fünf Ligen, 40 Klubs und ein sehr weiter Weg nach oben.|Five leagues, 40 clubs and a very long way up.
Auf und ab|Up and down
Beide Finalisten steigen auf. Es reicht also, das Finale zu erreichen.|Both finalists go up. So reaching the final is enough.
Die letzten beiden der Tabelle steigen ab. In der {0} steigt niemand ab.|The bottom two of the table go down. Nobody goes down from the {0}.
Jede Liga hat einen eigenen Pokal für den Sieger, und je höher die Liga, desto höher die Prämien.|Every league has its own trophy for the winner, and the higher the league, the bigger the prize money.
Deine Fundgrenze|Your scouting limit
Die besten Spieler des Landes wechseln nur zu Klubs, die weit oben spielen.|The best players in the country only join clubs that play near the top.
In Packs, Truhen, auf dem Markt und beim Tauschen findest du zurzeit Karten bis Stärke {0} und Potenzial {1}.|In packs, in chests, on the market and in trades you can currently find cards up to strength {0} and potential {1}.
In Packs, Truhen, auf dem Markt und beim Tauschen findest du zurzeit Karten bis Stärke {0} und Potenzial {1}, also alle.|In packs, in chests, on the market and in trades you can currently find cards up to strength {0} and potential {1}, which means all of them.
Einmal erreicht, bleibt die Grenze auch nach einem Abstieg. Training und Schliff heben deine Karten jederzeit darüber hinaus.|Once reached, the limit stays even after relegation. Training and sharpening can lift your cards beyond it at any time.
Ligaleiter ansehen, ihr spielt in der {0}|View the league ladder, you play in the {0}
Karten bis Stärke {0}|Cards up to strength {0}
Alle Karten sind im Topf|Every card is in the draw
Dein Ruf reicht für Potenzial bis {0}.|Your reputation covers potential up to {0}.
In der {0} findest du Karten bis Stärke {1}.|In the {0} you will find cards up to strength {1}.
Euer Ruf reicht für jeden Spieler des Landes, sogar für Legenden.|Your reputation attracts any player in the country, even legends.
Legenden gibt es erst in der {0}.|Legends only appear in the {0}.
Noch ist diese Karte zu gut für euren Ruf.|This card is still too good for your reputation.
Du kannst sie ab der {0} finden.|You can find it from the {0} upwards.
Neue Fundgrenze: Stärke {0}, Potenzial {1}|New scouting limit: strength {0}, potential {1}
Keine Fundgrenze mehr|No more scouting limit
Ab sofort stecken stärkere Spieler in Packs, Truhen und auf dem Markt.|From now on, stronger players turn up in packs, in chests and on the market.
Ab sofort kannst du jeden Spieler des Landes finden, auch Legenden.|From now on you can find any player in the country, legends included.
In die {0}|To the {0}
Wechsel in allen Ligen|Moves in all leagues
Fünf Ligen|Five leagues
Fundgrenze|Scouting limit
Taiga-Liga, Fjord-Liga und Teich-Liga sind neu, mit 24 weiteren Klubs und über 500 neuen Karten.|The Taiga League, Fjord League and Pond League are new, with 24 more clubs and over 500 new cards.
Ihr bleibt in der {0}.|You stay in the {0}.
Die stärksten Spieler findest du erst weiter oben.|You only find the strongest players further up.
Für dich gilt gerade Stärke {0} und Potenzial {1}.|Right now your limit is strength {0} and potential {1}.
Was du schon hast, behältst du.|You keep everything you already have.
Die stärksten Spieler gibt es nur weit oben. Ihr wart schon ganz oben, für euch gilt keine Grenze.|The strongest players are only found near the top. You have already been at the very top, so there is no limit for you.
Neue Pokale|New trophies
Auch die Sieger der drei neuen Ligen bekommen eine Trophäe.|The winners of the three new leagues get a trophy too.
Einige Ziele sind neu geordnet. Was abgehakt war, bleibt abgehakt.|Some goals have been rearranged. Whatever was ticked off stays ticked off.
Hej! Dein Klub, deine Karten und deine Saison sind alle noch da.|Hey! Your club, your cards and your season are all still here.
Unter der {0} hat sich aber einiges getan:|But a lot has happened below the {0}:
Zur Ligaleiter|To the league ladder
Dabei ist, wer in der {0} die Hauptrunde unter den ersten zwei beendet oder Meister wird.|You qualify by finishing the {0} regular season in the top two or by becoming champions.
Auch der Sieg im Nordlicht-Pokal reicht, wenn ihr in einer der beiden obersten Ligen spielt.|Winning the Northern Lights Cup is enough too, as long as you play in one of the top two leagues.
Ihr spielt gerade in der {0}.|You currently play in the {0}.
Wer das Finale erreicht, steigt auf.|Reach the final and you go up.
Und je höher ihr spielt, desto stärkere Spieler stecken in Packs und Truhen.|And the higher you play, the stronger the players in packs and chests.
Die Besten des Landes kommen nicht auf einen Dorfteich.|The best in the country won't come to a village pond.
Dann nichts wie hoch|Then up we go
Schau dir die Ligaleiter an|Take a look at the league ladder
Es gibt fünf Ligen, von der Teich-Liga bis zur Polarkreis-Liga. Beide Finalisten steigen auf, die letzten beiden der Tabelle steigen ab.|There are five leagues, from the Pond League to the Arctic Circle League. Both finalists go up, the bottom two of the table go down.
Je höher die Liga, desto höher sind die Prämien und desto stärker die Gegner.|The higher the league, the bigger the prize money and the stronger the opponents.
Polarstern-Cup: für die ersten zwei der Hauptrunde der Polarkreis-Liga, für den Meister und für den Pokalsieger, wenn er in einer der beiden obersten Ligen spielt. Gespielt wird in der Saison danach.|North Star Cup: for the top two of the Arctic Circle League regular season, for the champions, and for the cup winners if they play in one of the top two leagues. It is played the season after.
Es gibt eine Fundgrenze: Die stärksten Spieler findest du erst, wenn du in höheren Ligen spielst. Sie gilt für Packs, Truhen, Markt und Tausch und steigt mit jedem Aufstieg.|There is a scouting limit: you only find the strongest players once you play in higher leagues. It applies to packs, chests, the market and trades, and it rises with every promotion.
Hast du eine Fundgrenze einmal erreicht, bleibt sie auch nach einem Abstieg. Legenden gibt es ab der Polarkreis-Liga.|Once you have reached a scouting limit, it stays even after relegation. Legends appear from the Arctic Circle League.
{0}, Saison {1} ist vorbei|{0}, season {1} is over
Finale, beide steigen auf|Final, both go up
Live-Duell|Live duel
Zwei Geräte, ein Spiel. Ihr wechselt, setzt Taktiken und schießt Penaltys zur selben Zeit gegeneinander, ohne Konto und ohne Server.|Two devices, one game. You change lines, play tactics and take penalty shots against each other at the same time, with no account and no server.
Gegner einladen|Invite an opponent
Einladung annehmen|Accept an invitation
Ihr braucht beide dasselbe WLAN. Der Hotspot eines Handys geht auch.|You both need the same Wi-Fi. A phone hotspot works too.
Dieser Browser kann sich nicht direkt mit einem anderen Gerät verbinden. Nimm bitte einen aktuellen Browser.|This browser cannot connect directly to another device. Please use an up-to-date browser.
Hier auf claude.ai dürfen sich Geräte nicht direkt verbinden. Im Browser oder als App geht es, und deinen Klub nimmst du mit: Kopiere in den Einstellungen deine Sicherung und lade sie dort.|Devices are not allowed to connect directly here on claude.ai. It works in the browser or as an app, and you can take your club with you: copy your backup in the settings and load it there.
Eiszeit im Browser öffnen|Open Eiszeit in the browser
Eure Bilanz|Your record
Letztes Duell {0}|Last duel {0}
{0} Siege, {1} Niederlagen|{0} wins, {1} losses
Link senden|Send link
Link kopieren|Copy link
Link|Link
Die Geräte finden sich nicht|The devices cannot find each other
Seid ihr beide im selben WLAN? Gäste-WLANs und Netze in Schulen oder Firmen trennen Geräte oft voneinander. Mit dem Hotspot eines Handys klappt es fast immer. Ein VPN sollte aus sein.|Are you both on the same Wi-Fi? Guest networks and networks at schools or offices often keep devices apart. A phone hotspot almost always works. A VPN should be switched off.
Verschiedene Fassungen|Different versions
Eure Spiele sind nicht auf demselben Stand. Ladet beide die Seite neu und versucht es noch einmal.|Your games are not on the same version. Both of you, reload the page and try again.
Eure Spiele sind nicht auf demselben Stand. Ladet beide die Seite neu.|Your games are not on the same version. Both of you, reload the page.
Die Verbindung ist weg|The connection is gone
Vielleicht ist ein Gerät eingeschlafen oder hat das WLAN gewechselt.|Maybe a device went to sleep or switched to another Wi-Fi.
Kein Netz gefunden|No network found
Verbinde dich mit einem WLAN oder schalte einen Hotspot ein und versuche es noch einmal.|Connect to a Wi-Fi network or turn on a hotspot, then try again.
Dein Gegner ist gegangen|Your opponent has left
Dein Gegner ist gegangen.|Your opponent has left.
Ladet euch einfach noch einmal ein.|Just invite each other again.
Deine Einladung wird vorbereitet …|Preparing your invitation …
Einladung zeigen|Show the invitation
Dein Gegner scannt sie mit der Kamera-App oder im Spiel unter Liga, Freunde, „Einladung annehmen“.|Your opponent scans it with the camera app, or in the game under League, Friends, “Accept an invitation”.
QR-Code mit deiner Einladung|QR code with your invitation
QR-Code mit deiner Antwort|QR code with your reply
Antwort holen|Get the reply
Auf dem anderen Gerät erscheint eine Antwort. Scanne sie oder füge sie hier ein.|A reply appears on the other device. Scan it or paste it here.
Antwort scannen|Scan reply
Antwort hier einfügen|Paste the reply here
Dein Gegner tippt unter Liga, Freunde auf „Gegner einladen“ und zeigt dir einen Code.|Your opponent goes to League, Friends, taps “Invite an opponent” and shows you a code.
Einladung scannen|Scan invitation
Oder Einladung hier einfügen|Or paste the invitation here
Du bist zum Live-Duell eingeladen|You have been invited to a live duel
Ihr spielt gleichzeitig auf zwei Geräten gegeneinander. Dafür müsst ihr beide im selben WLAN sein.|You play against each other at the same time on two devices. For that you both need to be on the same Wi-Fi.
Annehmen|Accept
Nicht jetzt|Not now
Spielst du sonst mit der App auf dem Home-Bildschirm? Dann öffne sie und scanne die Einladung dort, denn sie hat einen eigenen Spielstand.|Do you usually play with the app on your home screen? Then open it and scan the invitation there, because it keeps its own save.
Deine Antwort wird vorbereitet …|Preparing your reply …
Fast geschafft|Almost there
Zeig diese Antwort deinem Gegner. Er tippt auf „Antwort scannen“, danach geht es von allein weiter.|Show this reply to your opponent. They tap “Scan reply” and the rest happens on its own.
Warte auf deinen Gegner …|Waiting for your opponent …
Verbindung wird aufgebaut|Connecting
Die beiden Geräte suchen sich im WLAN. Das dauert meist nur ein paar Sekunden.|The two devices are looking for each other on the Wi-Fi. This usually takes just a few seconds.
Das Bild bleibt auf deinem Gerät und wird nicht gespeichert.|The picture stays on your device and is not saved.
Neu einladen|Invite again
Antwort angekommen|Reply received
Hier wartet niemand|Nobody is waiting here
Wechsle zurück zu dem Tab, in dem du eingeladen hast. Dort geht es gleich los, diesen hier kannst du schließen.|Switch back to the tab where you sent the invitation. The game starts there, and you can close this one.
Diese Antwort gehört zu einer Einladung, die in diesem Browser nicht offen ist. Kopiere sie und füge sie dort ein, wo du eingeladen hast.|This reply belongs to an invitation that is not open in this browser. Copy it and paste it where you sent the invitation.
Duellraum|Duel room
Ihr seid verbunden|You are connected
Bereit|Ready
Noch nicht bereit|Not ready yet
Doch noch nicht|Not ready after all
Bilanz|Record
gegen|vs
Länge|Length
Normal|Normal
Kurz|Short
Eis|Ice
See|Lake
Echt|Real
Gleich|Equal
Wer einlädt, bestimmt die Regeln.|Whoever sends the invitation sets the rules.
Freiluft im Schnee, Räumen einmal pro Drittel|Outdoors in the snow, shoveling once per period
Im Heimstadion|In the home arena
Das schwächere Team wird auf dieselbe Stärke angehoben|The weaker team is raised to the same strength
Jedes Team so stark, wie es ist|Each team as strong as it is
Das ist eine Antwort. Hier wird eine Einladung gebraucht.|That is a reply. An invitation is needed here.
Das ist eine Einladung. Hier wird die Antwort deines Gegners gebraucht.|That is an invitation. Your opponent's reply is needed here.
Diese Antwort gehört zu einer älteren Einladung.|This reply belongs to an older invitation.
{0} wollen eine Revanche!|The {0} want a rematch!
Gleich geht's los|Here we go
Euer erstes Duell|Your first duel
In der Bilanz liegt ihr vorn|You lead the record
In der Bilanz liegt ihr hinten|You trail in the record
In der Bilanz steht es unentschieden|The record is level
Revanche|Rematch
Die Kamera ist nicht freigegeben. Du kannst den Code auch einfügen.|The camera is not allowed. You can paste the code instead.
Live-Duell bei Eiszeit, ich warte auf dem Eis:|Live duel in Eiszeit, I'm waiting on the ice:
Hier ist meine Antwort für unser Live-Duell:|Here is my reply for our live duel:
{0} holen den Torhüter zurück.|The {0} put their goalie back in.
{0} sind noch nicht so weit.|The {0} are not ready yet.
Pause. Ihr könnt beide weiterspielen lassen.|Paused. Either of you can resume.
{0} machen kurz Pause.|The {0} are taking a short break.
Weiter geht's!|Play on!
{0} sind kurz weg. Gleich geht es weiter.|The {0} are away for a moment. Back in a second.
Die Verbindung stockt …|The connection is stalling …
{0} sind bereit.|The {0} are ready.
Warte auf {0} …|Waiting for the {0} …
Gewählt. Warte auf {0} …|Locked in. Waiting for the {0} …
{0} haben das Duell verlassen.|The {0} have left the duel.
Du kannst zu Ende spielen, dann übernimmt der Computer die andere Bank. Für eure Bilanz zählt das nicht.|You can finish the game with the computer running the other bench. It will not count towards your record.
Gegen den Computer weiter|Continue against the computer
Beenden|Quit
Duell verlassen?|Leave the duel?
{0} warten so lange. Gehst du, zählt dieses Duell nicht.|The {0} will wait. If you leave, this duel does not count.
Drei Schützen je Team. Bei jedem Schuss wählt ihr beide gleichzeitig: Einer sucht sich die Ecke aus, der andere macht eine zu. Ihr habt jeweils zwölf Sekunden.|Three shooters per team. On every shot you both choose at the same time: one picks a corner, the other covers one. You have twelve seconds each time.
Wohin soll der Schuss? Der andere sucht sich gerade eine Ecke zum Zumachen aus.|Where should the shot go? Your opponent is choosing a corner to cover right now.
Welche Ecke macht dein Torhüter zu?|Which corner should your goalie cover?
Gegen ihr Team spielen|Play against their team
Füge einen Team-Code ein. Der Computer führt dieses Team, dein Freund muss also nicht dabei sein.|Paste a team code. The computer runs that team, so your friend does not need to be there.
Du bist zu einem Live-Duell eingeladen. Gründe zuerst deinen Klub, dann geht es gleich los.|You have been invited to a live duel. Found your club first, then you can start right away.
Zwei Geräte spielen gleichzeitig gegeneinander, zu finden unter Liga, Freunde. Beide müssen im selben WLAN oder am selben Hotspot sein.|Two devices play against each other at the same time. You will find it under League, Friends. Both must be on the same Wi-Fi or hotspot.
Einer lädt ein und zeigt einen Code. Der andere scannt ihn und zeigt eine Antwort, die der Gastgeber zurückscannt. Dann seid ihr verbunden.|One of you sends an invitation and shows a code. The other scans it and shows a reply, which the host scans back. Then you are connected.
Beide wechseln, setzen Taktiken und dürfen pausieren. Im Penaltyschießen wählen Schütze und Torhüter ihre Ecke gleichzeitig.|Both of you change lines, play tactics and may pause. In the shootout, shooter and goalie choose their corner at the same time.
Fällt die Verbindung aus, kannst du gegen den Computer zu Ende spielen. Belohnungen gibt es keine, nur die Bilanz zählt.|If the connection drops, you can finish the game against the computer. There are no rewards, only the record counts.
Drei Drittel zu zehn Minuten, gespielt in knapp drei Minuten|Three periods of ten minutes, played in just under three minutes
Volle Spielzeit, gespielt in gut fünf Minuten|Full game time, played in just over five minutes
Fertig|Done
Zurück|Back
Dein Gegner|Your opponent
Ist Besuch da, spielt ihr unter „Liga“, „Freunde“ live gegeneinander.|When you have a visitor, you can play each other live under “League”, “Friends”.
`;
const EN_X = new Map(), EN_P = [];
for (const l of EN_TEXT.split("\n")) { const i = l.indexOf("|"); if (i < 0) continue; const a = l.slice(0, i), b = l.slice(i + 1); if (a.includes("{")) EN_P.push([a, b]); else EN_X.set(a, b); }
// Mehrere Sätze: auch jeden Satz einzeln kennen
const EN_S = /(?<=[.!?]) (?=[^a-zäöü])/;
for (const [a, b] of [...EN_X]) { const x = a.split(EN_S), y = b.split(EN_S); if (x.length > 1 && x.length === y.length) x.forEach((t, i) => { if (!EN_X.has(t)) EN_X.set(t, y[i]); }); }
// Klubs mit Ort und Namen
for (const c of [...CLUBS, ...AMATEURS]) if (c && EN_X.has(c.nick)) EN_X.set(c.city + " " + c.nick, c.city + " " + EN_X.get(c.nick));
for (const c of STN) EN_X.set(c.city + " " + c.nick, EN_X.get(c.city) + " " + EN_X.get(c.nick));
for (const c of STARS) EN_X.set(c.city + " " + c.nick, c.city + " " + EN_X.get(c.nick));
// Je mehr fester Text, desto eher ist das Muster an der Reihe
const EN_R = EN_P.map(([a, b]) => ({ n: a.replace(/\{\d\}/g, "").length, r: new RegExp("^" + a.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\d\}/g, "(.+?)") + "$"), k: [...a.matchAll(/\{(\d)\}/g)].map(m => +m[1]), b })).sort((x, y) => y.n - x.n);
function en1(s, d = 0) {
  const x = EN_X.get(s); if (x != null) return x; const z = /^„([\s\S]+)“$/.exec(s); if (z) { const t = en1(z[1], d + 1); return t == null ? null : "“" + t + "”"; } if (d > 5 || !/[A-Za-zÄÖÜäöüß]/.test(s)) return null;
  for (const p of EN_R) { const m = p.r.exec(s); if (!m || m.slice(1).some(a => /[.!?] [A-ZÄÖÜ]/.test(a))) continue; const v = []; p.k.forEach((k, i) => { const t = en1(m[i + 1], d + 1); v[k] = t == null ? m[i + 1] : t; }); return p.b.replace(/\{(\d)\}/g, (_, k) => v[k]); }
  for (const sep of [EN_S, /, /, / · /]) {
    const q = s.split(sep); if (q.length < 2) continue; const t = q.map(y => en1(y, d + 1)); if (t.some(y => y != null)) return t.map((y, i) => y == null ? q[i] : y).join(sep.source === ", " ? ", " : sep.source === " · " ? " · " : " ");
  }
  const e = /^([\s\S]*?)([.:!,])$/.exec(s); if (e) { const t = en1(e[1], d + 1); if (t != null) return t + e[2]; }
  return null;
}
const _en = new Map();
function tr(s) {
  if (LANG !== "en" || !s) return s; let r = _en.get(s); if (r != null) return r;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), c = m[2].replace(/\u00ad/g, "").replace(/\s+/g, " "); let t = c && en1(c); if (t == null && m[1] && c) { t = null; }
  r = m[1] + (t == null || t === "" ? m[2] : t).replace(/(\d)\s%/g, "$1%") + m[3]; if (_en.size > 6000) _en.clear(); _en.set(s, r); return r;
}
const EN_ATTR = ["aria-label", "title", "placeholder", "alt"], _done = new WeakMap();
function trNode(n) {
  if (n.nodeType === 3) { const v = n.nodeValue; if (_done.get(n) === v || !n.parentNode || n.parentNode.closest && n.parentNode.closest("textarea,script,style,[translate=no]")) return; const t = tr(v); _done.set(n, t); if (t !== v) n.nodeValue = t; return; }
  if (n.nodeType !== 1 || n.matches("textarea,script,style,[translate=no]") && !n.hasAttributes()) return;
  for (const a of EN_ATTR) trAttr(n, a);
  if (!n.matches("textarea,script,style,[translate=no]")) for (const c of [...n.childNodes]) trNode(c);
}
function trAttr(n, a) { const v = n.getAttribute(a); if (!v) return; let D = _done.get(n); if (!D) _done.set(n, D = {}); if (D[a] === v) return; const t = tr(v); D[a] = t; if (t !== v) n.setAttribute(a, t); }
let _mo = null;
const LANG_KEY = "eiszeit.lang";
function applyLang() {
  document.documentElement.lang = LANG; document.title = LANG === "en" ? "Eiszeit Hockey Manager" : "Eiszeit Eishockey-Manager"; if (_mo) { _mo.disconnect(); _mo = null; }
  if (LANG !== "en") return;
  _mo = new MutationObserver(L => { for (const m of L) { if (m.type === "childList") m.addedNodes.forEach(trNode); else if (m.type === "characterData") trNode(m.target); else trAttr(m.target, m.attributeName); } });
  for (const id of ["app", "ov", "tut", "toast", "achb"]) { const e = document.getElementById(id); trNode(e); _mo.observe(e, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: EN_ATTR }); }
}
function setLang(l) {
  LANG = l === "en" ? "en" : "de"; try { localStorage.setItem(LANG_KEY, LANG); } catch (e) { /* kein Speicher */ }
  if (F.nick === "Füchse" || F.nick === "Foxes") F.nick = LANG === "en" ? "Foxes" : "Füchse"; applyLang();
}
const langChips = () => [["de", "Deutsch"], ["en", "English"]].map(([k, n]) => `<button type="button" class="chip ${LANG === k ? "on" : ""}" data-act="lang" data-k="${k}" lang="${k}" aria-pressed="${LANG === k}">${n}</button>`).join("");
// Wer schon einen Klub auf Deutsch führt, bleibt bei Deutsch
{ let l = null; try { l = localStorage.getItem(LANG_KEY) || (localStorage.getItem(SAVE_KEY) ? "de" : null); } catch (e) { /* kein Speicher */ } LANG = l === "en" || l === "de" ? l : /^de/i.test(navigator.language || "de") ? "de" : "en"; if (LANG === "en") F.nick = "Foxes"; applyLang(); }
