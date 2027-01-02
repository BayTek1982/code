/* Alle Übungen, Altersgruppen und Trainings. Neue Übungen hier ergänzen.
   Figur: P = Hüfte x,y, Rumpfwinkel, Hand x,y, Fuß x,y · R = gerader Körper ab Fuß · K = Körper ab Knie.
   Zusatz o: h2/f2 zweite Hand/zweiter Fuß, A/L Knickrichtung von Arm/Bein, t Fußspitze, n Kopfwinkel. Boden liegt bei y=125. */
const cs = (x, y, l, w) => [x + l * Math.cos(w * Math.PI / 180), y - l * Math.sin(w * Math.PI / 180)];
const P = (x, y, w, hx, hy, fx, fy, o = {}) => ({x, y, w, h: [hx, hy], f: [fx, fy], ...o});
const R = (fx, fy, w, hx, hy, o) => { const [x, y] = cs(fx, fy, 49.5, w); return P(x, y, w, hx, hy, fx, fy, o); };
const K = (kx, ky, w, hx, hy, o = {}) => { const [x, y] = cs(kx, ky, 25, w), [fx, fy] = cs(kx, ky, 25, o.u ?? 160); return P(x, y, w, hx, hy, fx, fy, o); };
const STAND = P(100, 75, 90, 112, 68, 102, 124);
const STANGE = [["stange", 104, 22]], BARREN = [["barren", 104, 70]];

/* id: [Name, von, bis, Einheit w|s, je Seite, Muskeln, [Ausführung], Fehler, Figur A, Figur B, Geräte] */
const U = {
// Drücken
wand:["Liegestütz an der Wand",10,15,"w",0,"Brust, Arme",["Hände auf Brusthöhe an die Wand, einen Schritt zurück","Körper gerade wie ein Brett, Brust zur Wand","Ruhig wegdrücken"],"Hüfte hängt durch",R(100,124,76,150,50),R(100,124,63,150,50),[["wand",154]]],
schraeg:["Liegestütz, Hände erhöht",8,12,"w",0,"Brust, Arme, Rumpf",["Hände auf eine feste Bank oder einen Tisch, der nicht wegrutscht","Brust zur Kante senken, Ellbogen schräg nach hinten","Je höher die Hände, desto leichter"],"Ellbogen zeigen ganz nach außen",R(50,123,55,106,84),R(50,123,42,110,84),[["kiste",100,87,55]]],
knie:["Liegestütz auf den Knien",8,12,"w",0,"Brust, Arme",["Von Knie bis Kopf eine gerade Linie","Brust bis kurz vor den Boden","Bauch und Po anspannen"],"Po bleibt oben",K(55,121,28,108,124),K(55,121,10,108,124),[]],
liege:["Liegestütz",8,15,"w",0,"Brust, Arme, Rumpf",["Hände etwas breiter als die Schultern","Körper gerade, Brust bis kurz vor den Boden","Oben die Arme ganz strecken"],"Hohlkreuz",R(40,122,20,121,124),R(40,122,6,121,124),[]],
eng:["Enge Liegestütze",8,12,"w",0,"Trizeps, Brust",["Hände dicht zusammen unter der Brust","Ellbogen nah am Körper führen","Bei Druck im Handgelenk die Hände weiter auseinander"],"Ellbogen fallen nach außen",R(40,122,19,114,124),R(40,122,6,114,124),[]],
fusshoch:["Liegestütz, Füße erhöht",8,12,"w",0,"Obere Brust, Schultern",["Füße auf eine feste Bank oder Stufe","Bauch fest, Körper bleibt gerade","Langsam senken, kräftig drücken"],"Hüfte sackt ab",R(45,91,0,130,124),R(45,91,-14,130,124),[["kiste",20,94,36]]],
planche:["Liegestütz mit Vorlage",5,8,"w",0,"Schultern, Brust, Rumpf",["Hände auf Höhe der unteren Rippen, Finger leicht nach außen","Schultern weit vor die Hände schieben und dort lassen","Handgelenke vorher gut aufwärmen"],"Schultern wandern beim Drücken zurück",R(40,122,17,106,124),R(40,122,6,106,124),[]],
// Ziehen an der Stange
hangfuss:["Hängen mit Fußkontakt",10,20,"s",0,"Griff, Schultern",["An die Stange greifen, Füße bleiben am Boden oder auf einem Hocker","So viel Gewicht abgeben, wie angenehm ist","Schultern weg von den Ohren"],"Schultern hängen an den Ohren",P(98,88,90,104,22,108,124),P(98,86,90,104,22,108,124),STANGE],
schulterzug:["Schulterblatt-Züge",5,10,"w",0,"Oberer Rücken, Griff",["Mit gestreckten Armen hängen","Nur die Schulterblätter nach unten ziehen","Kurz halten, langsam lösen"],"Arme beugen",P(97,90,90,104,22,80,118),P(97,84,90,104,22,80,112),STANGE],
fusshilfe:["Klimmzug mit Fußhilfe",6,10,"w",0,"Rücken, Bizeps",["Einen Fuß auf einen festen Hocker stellen","Hauptsächlich mit den Armen ziehen","Das Bein hilft nur so viel wie nötig"],"Aus den Beinen springen",P(97,89,90,104,22,112,112),P(97,63,90,104,22,112,112),[...STANGE,["kiste",100,115,26]]],
negativ:["Negative Klimmzüge",3,5,"w",0,"Rücken, Bizeps",["Mit einem Hocker nach oben, Kinn über die Stange","In 3 bis 5 Sekunden ablassen","Unten absteigen und neu beginnen"],"Am Ende fallen lassen",P(97,62,90,104,22,80,94),P(97,89,90,104,22,80,118),STANGE],
chin:["Klimmzug im Untergriff",4,8,"w",0,"Bizeps, Rücken",["Handflächen zeigen zu dir, schulterbreit","Brust zur Stange ziehen","Unten die Arme fast ganz strecken"],"Mit den Beinen Schwung holen",P(97,89,90,104,22,80,118),P(97,62,90,104,22,80,94),STANGE],
klimm:["Klimmzug",5,10,"w",0,"Rücken, Arme",["Handflächen zeigen nach vorn, etwas breiter als die Schultern","Ellbogen Richtung Hüfte ziehen, Kinn über die Stange","Kontrolliert ablassen"],"Halbe Wiederholungen",P(97,89,92,104,22,80,118),P(96,62,92,104,22,78,94),STANGE],
lklimm:["L-Klimmzug",3,6,"w",0,"Rücken, Bauch",["Beine gestreckt nach vorn heben und dort halten","Ohne Schwung ziehen","Sinken die Beine, ist der Satz vorbei"],"Beine fallen ab",P(95,89,92,104,22,144,86),P(95,62,92,104,22,144,59),STANGE],
// Ziehen ohne Geräte
wandzug:["Ellbogen gegen die Wand",8,12,"w",0,"Oberer Rücken",["Rücken zur Wand, Füße einen Schritt davor","Ellbogen in die Wand drücken, bis der Rücken sich löst","2 Sekunden halten"],"Schultern hochziehen",P(92,77,94,112,58,112,124),P(98,77,88,116,58,112,124),[["wand",74]]],
superman:["Superman-Zug",8,12,"w",0,"Oberer und unterer Rücken",["Bauchlage, Arme nach vorn, Brust leicht anheben","Ellbogen nach hinten zu den Rippen ziehen","Blick zum Boden"],"Kopf in den Nacken",P(88,119,7,157,112,39,120),P(88,119,11,132,104,39,118),[]],
handtuch:["Handtuch-Rudern im Sitzen",10,20,"s",0,"Rücken, Arme",["Handtuch um die Füße legen, Rücken aufrecht","So fest ziehen, wie du die Spannung halten kannst","Weiteratmen, Ellbogen dicht am Körper"],"Luft anhalten",P(80,116,92,106,98,128,119,{tuch:1}),P(80,116,95,102,98,128,119,{tuch:1}),[]],
engel:["Schneeengel in Bauchlage",8,12,"w",0,"Oberer Rücken, Schultern",["Bauchlage, Stirn knapp über dem Boden","Arme im Bogen von vorn zur Hüfte führen","Hände berühren den Boden nicht"],"Zu schnell",P(88,119,7,157,110,39,120),P(88,119,9,94,106,39,119),[]],
ellbruecke:["Ellbogen-Brücke",8,12,"w",0,"Oberer Rücken, hintere Schulter",["Rückenlage, Knie gebeugt, Ellbogen neben den Rippen am Boden","Ellbogen in den Boden drücken, Brust anheben","Oben 2 Sekunden halten"],"Mit dem Kopf drücken",P(82,119,2,114,104,50,123,{L:1,A:-1}),P(82,118,18,112,98,50,123,{L:1,A:-1}),[]],
ellgerade:["Ellbogen-Brücke, Beine gestreckt",6,10,"w",0,"Oberer Rücken, Rumpf",["Nur Ellbogen und Fersen tragen dich","Der ganze Körper hebt als Brett ab","Langsam ablegen"],"Hüfte bleibt liegen",R(32,120,1,112,104,{A:-1}),R(32,120,9,112,94,{A:-1}),[]],
ellhoch:["Ellbogen-Brücke, Füße erhöht",5,8,"w",0,"Oberer Rücken, Rumpf",["Fersen auf eine feste Stufe","Ellbogen drücken, Körper bleibt gerade","Oben 3 Sekunden halten"],"Hüfte knickt ein",R(34,99,-13,112,102,{A:-1}),R(34,99,-5,112,90,{A:-1}),[["kiste",16,104,30]]],
// Schultern
wandengel:["Wand-Engel",8,12,"w",0,"Schultern, oberer Rücken",["Rücken und Po an die Wand","Arme langsam an der Wand nach oben schieben","Nur so hoch, wie es ohne Schmerz geht"],"Hohlkreuz",P(97,76,90,106,54,106,124),P(97,76,90,100,8,106,124),[["wand",82]]],
hund:["Herabschauender Hund",20,30,"s",0,"Schultern, Beinrückseite",["Po hoch, Hände fest in den Boden","Kopf locker zwischen die Arme","Knie dürfen gebeugt bleiben"],"Runder Rücken",P(96,82,-37,152,123,68,123),P(96,80,-36,152,123,68,123),[]],
pikehoch:["Pike-Liegestütz, Hände erhöht",6,10,"w",0,"Schultern, Trizeps",["Hände auf eine feste Kiste, Po hoch","Kopf vor die Hände senken","Ellbogen zeigen nach hinten"],"Wird zum normalen Liegestütz",P(90,76,0,145,98,70,122),P(95,79,-22,145,98,70,122),[["kiste",136,101,34]]],
pike:["Pike-Liegestütz",6,10,"w",0,"Schultern, Trizeps",["Po hoch, der Körper bildet ein umgedrehtes V","Kopf schräg vor die Hände senken","Kräftig nach oben drücken"],"Po sinkt ab",P(90,80,-20,132,124,65,122),P(94,82,-38,132,124,65,122),[]],
pikefuss:["Pike-Liegestütz, Füße erhöht",5,8,"w",0,"Schultern, Trizeps",["Füße auf eine feste Bank, Hüfte über die Schultern","Kopf langsam vor die Hände senken","Nacken bleibt lang"],"Hohlkreuz",P(104,62,-63,124,124,62,87),P(107,70,-62,124,124,62,87),[["kiste",34,90,36]]],
handstand:["Handstand an der Wand halten",20,40,"s",0,"Schultern, Rumpf",["Bauch zur Wand, mit den Füßen hochlaufen","Arme gestreckt, Boden wegdrücken","Rechtzeitig wieder herunterlaufen"],"Bis zur völligen Erschöpfung halten",P(124,57,-97,117,124,131,8),P(124,56,-97,117,124,131,7),[["wand",138]]],
hspu:["Handstand-Liegestütz an der Wand",3,6,"w",0,"Schultern, Trizeps",["Ein Kissen unter den Kopf legen","Langsam senken, leicht berühren, hochdrücken","Nur, wenn du 30 Sekunden sicher stehst"],"Auf den Kopf fallen lassen",P(124,57,-97,117,124,131,8),P(125,68,-99,112,124,131,19),[["wand",138]]],
// Barren
stuetzfuss:["Stütz mit Fußkontakt",10,20,"s",0,"Trizeps, Schultern",["Hände auf die Holme, Arme gestreckt","Füße nehmen einen Teil des Gewichts","Schultern nach unten drücken"],"Schultern an den Ohren",P(100,75,90,104,70,102,124),P(100,73,90,104,70,102,123),BARREN],
stuetz:["Stütz halten",15,30,"s",0,"Trizeps, Schultern, Rumpf",["Arme gestreckt, Körper ruhig","Schultern aktiv nach unten","Beine zusammen"],"In den Schultern hängen",P(100,74,90,104,70,86,113),P(100,73,90,104,70,86,112),BARREN],
dipfuss:["Dips mit Fußhilfe",6,10,"w",0,"Trizeps, Brust",["Füße auf einen Hocker zwischen den Holmen","Bis etwa 90 Grad im Ellbogen senken","Beine helfen nur so viel wie nötig"],"Zu tief mit Schulterschmerz",P(98,73,88,104,70,112,108),P(92,90,80,104,70,112,108),[...BARREN,["kiste",100,111,26]]],
dipneg:["Negative Dips",3,6,"w",0,"Trizeps, Brust",["Oben im Stütz beginnen","In 3 bis 5 Sekunden ablassen","Mit den Füßen wieder nach oben steigen"],"Unten fallen lassen",P(99,74,89,104,70,84,112),P(92,95,79,104,70,76,122),BARREN],
dip:["Dips",5,10,"w",0,"Trizeps, Brust, Schultern",["Leicht nach vorn lehnen","Senken, bis der Oberarm etwa waagerecht ist","Ohne Schwung hochdrücken"],"Schultern rollen nach vorn",P(99,74,89,104,70,84,112),P(92,94,78,104,70,76,120),BARREN],
diplang:["Langsame Dips",5,8,"w",0,"Trizeps, Brust",["3 Sekunden ablassen","Unten 1 Sekunde halten","Zügig hochdrücken"],"Tempo geht verloren",P(99,74,89,104,70,84,112),P(92,95,76,104,70,76,120),BARREN],
ldip:["L-Sit-Dips",4,6,"w",0,"Trizeps, Brust, Bauch",["Beine gestreckt nach vorn halten","Ruhig senken und drücken","Sinken die Beine, ist der Satz vorbei"],"Schwung aus der Hüfte",P(98,74,92,104,70,147,70),P(93,93,86,104,70,142,88),BARREN],
// Beine
stuhl:["Aufstehen vom Stuhl",8,12,"w",0,"Beine, Po",["Stuhl an die Wand stellen, Füße hüftbreit","Oberkörper vor, aus den Fersen aufstehen","Langsam wieder hinsetzen"],"Auf den Stuhl plumpsen",P(78,92,82,112,72,110,124),P(104,75,89,126,58,108,124),[["stuhl",62,97]]],
beuge:["Kniebeuge",12,15,"w",0,"Beine, Po",["Füße schulterbreit, Zehen leicht nach außen","Po nach hinten unten, Knie folgen den Zehen","Fersen bleiben am Boden"],"Knie fallen nach innen",P(100,75,90,126,56,102,124),P(80,101,58,130,68,102,124),[]],
ausfall:["Ausfallschritt nach hinten",8,10,"w",1,"Beine, Po",["Einen großen Schritt zurück","Hinteres Knie sanft Richtung Boden","Über die vordere Ferse zurück in den Stand"],"Oberkörper kippt nach vorn",P(104,75,90,114,69,108,124,{f2:[102,124]}),P(92,97,88,104,88,114,124,{f2:[54,122]}),[]],
bulgar:["Bulgarische Kniebeuge",8,10,"w",1,"Beine, Po",["Hinterer Fuß auf eine feste Bank","Senkrecht nach unten sinken","Gewicht auf dem vorderen Fuß"],"Vorderer Fuß steht zu nah",P(97,78,86,108,70,108,124,{f2:[54,96]}),P(91,100,80,106,90,108,124,{f2:[54,96]}),[["kiste",34,99,36]]],
einstuhl:["Einbeinig vom Stuhl aufstehen",5,8,"w",1,"Beine, Po, Gleichgewicht",["Stuhl an die Wand, ein Bein nach vorn strecken","Nach vorn lehnen und mit einem Bein aufstehen","Langsam zurücksetzen"],"Schwung holen",P(78,92,72,118,72,104,124,{f2:[126,104]}),P(101,75,88,126,58,104,124,{f2:[136,108]}),[["stuhl",62,97]]],
pistolhalt:["Pistol-Kniebeuge mit Festhalten",5,8,"w",1,"Beine, Po, Gleichgewicht",["An Türrahmen oder Pfosten festhalten","Freies Bein nach vorn, tief gehen","Arme nur zum Ausgleichen nutzen"],"Ferse hebt ab",P(101,75,90,133,54,104,124,{f2:[132,112]}),P(82,108,64,128,78,104,124,{f2:[131,111]}),[["pfosten",136]]],
pistol:["Pistol-Kniebeuge",3,6,"w",1,"Beine, Po, Gleichgewicht",["Arme nach vorn, freies Bein gestreckt","Langsam und kontrolliert ganz nach unten","Fuß fest in den Boden drücken"],"Unten fallen lassen",P(101,75,90,133,50,104,124,{f2:[132,112]}),P(82,108,60,132,78,104,124,{f2:[131,111]}),[]],
// Hüfte
becken:["Becken heben",10,15,"w",0,"Po, Beinrückseite",["Rückenlage, Füße nah am Po","Becken heben, bis Knie, Hüfte und Schultern eine Linie bilden","Oben den Po fest anspannen"],"Ins Hohlkreuz drücken",P(90,120,0,96,123,58,123,{n:6,L:1}),P(92,100,-33,94,123,58,123,{n:6,L:1}),[]],
verbeugen:["Hüftbeuge im Stand",10,15,"w",0,"Beinrückseite, Rücken",["Knie leicht gebeugt, Hände an die Hüfte","Po nach hinten schieben, Rücken gerade","Zurück, wenn es hinten im Bein zieht"],"Runder Rücken",P(100,75,90,110,70,102,124),P(88,80,18,104,86,102,124),[]],
einbecken:["Einbeiniges Becken heben",8,10,"w",1,"Po, Beinrückseite",["Ein Fuß am Boden, das andere Bein gestreckt","Becken gerade halten und heben","Langsam ablassen"],"Becken kippt zur Seite",P(90,120,0,96,123,58,123,{n:6,L:1,f2:[44,102]}),P(92,100,-33,94,123,58,123,{n:6,L:1,f2:[50,74]}),[]],
kreuz:["Einbeiniges Kreuzheben",8,10,"w",1,"Beinrückseite, Gleichgewicht",["Standbein leicht gebeugt","Oberkörper vor, freies Bein nach hinten","Hüfte bleibt parallel zum Boden"],"Hüfte dreht auf",P(100,75,90,104,70,102,124,{f2:[98,123]}),P(96,77,8,130,104,102,124,{f2:[48,70]}),[]],
beckenhoch:["Einbeiniges Becken heben, Fuß erhöht",8,12,"w",1,"Po, Beinrückseite",["Ferse auf eine feste Bank","Becken hoch, Knie bleibt ruhig","2 Sekunden oben halten"],"Aus dem Rücken drücken",P(94,120,0,100,123,58,95,{n:6,L:1,f2:[60,84]}),P(96,98,-36,98,123,58,95,{n:6,L:1,f2:[62,64]}),[["kiste",30,98,34]]],
gleitcurl:["Gleitender Beinbeuger",6,10,"w",0,"Beinrückseite, Po",["Fersen auf ein Handtuch auf glattem Boden","Becken oben halten, Fersen langsam weg","Fersen wieder heranziehen"],"Becken sinkt ab",P(92,100,-33,94,123,60,123,{n:6,L:1}),P(85,110,-16,92,123,37,122,{n:6,L:1}),[]],
nordic:["Nordic Curl, nur ablassen",3,5,"w",0,"Beinrückseite",["Knie weich lagern, Füße fest einklemmen oder halten lassen","Körper gerade langsam nach vorn sinken","Mit den Händen abfangen"],"In der Hüfte einknicken",K(70,121,88,86,80,{u:180}),K(70,121,32,140,112,{u:180}),[["klemme",46,114]]],
// Rumpf
kaefer:["Dead Bug",6,8,"w",1,"Tiefer Bauch",["Rückenlage, Arme hoch, Knie über die Hüfte","Arm und gegenüberliegendes Bein langsam strecken","Unterer Rücken bleibt am Boden"],"Rücken hebt ab",P(88,119,0,124,87,66,96,{L:1,h2:[126,87],f2:[64,96]}),P(88,119,0,124,87,66,96,{L:1,h2:[156,110],f2:[40,113]}),[]],
plankknie:["Unterarmstütz auf den Knien",20,30,"s",0,"Bauch, Rumpf",["Ellbogen unter die Schultern","Gerade Linie von Knie bis Kopf","Ruhig weiteratmen"],"Po zu hoch",K(60,121,14,136,123),K(60,121,15,136,123),[]],
plank:["Unterarmstütz",30,45,"s",0,"Bauch, Rumpf",["Ellbogen unter die Schultern","Po und Bauch fest anspannen","Blick zum Boden"],"Hüfte hängt durch",R(35,122,10,137,123),R(35,122,11,137,123),[]],
hollowknie:["Hollow Hold, Knie angezogen",15,30,"s",0,"Bauch",["Unteren Rücken in den Boden drücken","Schultern anheben, Knie zur Brust","Arme nach vorn"],"Rücken löst sich vom Boden",P(88,119,20,90,98,62,100,{L:1}),P(88,119,22,90,97,62,99,{L:1}),[]],
hollow:["Hollow Body Hold",20,40,"s",0,"Bauch, Hüftbeuger",["Arme und Beine lang, nur der untere Rücken liegt auf","Beine so tief, wie der Rücken am Boden bleibt","Weiteratmen"],"Hohlkreuz",P(90,119,14,155,94,42,106),P(90,119,16,155,91,42,104),[]],
ltuck:["L-Sit, Knie angezogen",10,20,"s",0,"Bauch, Trizeps",["Hände auf stabile Griffe oder Kisten","Arme strecken, Schultern nach unten","Knie zur Brust, Füße vom Boden"],"Schultern an den Ohren",P(97,113,88,102,108,120,112),P(97,112,88,102,108,120,110),[["kiste",94,111,16]]],
lsit:["L-Sit",8,15,"s",0,"Bauch, Hüftbeuger, Trizeps",["Hände auf stabile Griffe oder Kisten","Beine gestreckt nach vorn","Boden wegdrücken"],"Runder Rücken, gebeugte Knie",P(97,112,92,102,108,146,108),P(97,111,92,102,108,146,105),[["kiste",94,111,16]]],
seitknie:["Seitstütz auf den Knien",15,25,"s",1,"Seitlicher Bauch",["Ellbogen unter die Schulter","Hüfte heben, Linie von Knie bis Kopf","Ruhig atmen"],"Hüfte sinkt",K(60,121,14,136,123,{h2:[118,72]}),K(60,121,16,136,123,{h2:[118,71]}),[]],
seit:["Seitstütz",20,40,"s",1,"Seitlicher Bauch, Schulter",["Ellbogen unter die Schulter, Füße übereinander","Hüfte hoch halten","Schulter vom Ohr weg"],"Oberkörper dreht nach vorn",R(35,122,10,137,123,{h2:[120,72]}),R(35,122,12,137,123,{h2:[120,71]}),[]],
seitbein:["Seitstütz, oberes Bein heben",15,30,"s",1,"Seitlicher Bauch, Hüfte",["Aus dem Seitstütz das obere Bein heben","Becken bleibt gerade","Ruhig weiteratmen"],"Hüfte kippt nach hinten",R(35,122,11,137,123,{h2:[120,72],f2:[36,100]}),R(35,122,12,137,123,{h2:[120,71],f2:[37,92]}),[]],
knieheben:["Knieheben im Hang",6,12,"w",0,"Bauch, Griff",["Aktiv hängen, Schultern nach unten","Knie zur Brust ziehen, Becken einrollen","Langsam ablassen"],"Schaukeln",P(97,89,90,104,22,88,120),P(95,88,86,104,22,116,96),STANGE],
beinheben:["Beinheben im Hang",5,10,"w",0,"Bauch, Hüftbeuger",["Gestreckte Beine bis zur Waagerechten heben","Kurz halten","3 Sekunden ablassen"],"Schwung holen",P(97,88,90,104,22,90,122),P(95,88,86,104,22,144,80),STANGE],
// Waden, Gleichgewicht, Puls
waden:["Wadenheben",12,20,"w",0,"Waden",["Mit einer Hand an der Wand festhalten","Auf die Zehenspitzen, oben kurz halten","Langsam senken"],"Zu schnell wippen",P(100,75,90,130,58,100,123,{t:[109,124]}),P(102,67,90,130,58,102,115,{t:[109,124]}),[["wand",134]]],
einwaden:["Einbeiniges Wadenheben",8,15,"w",1,"Waden",["Auf einem Bein, Hand an der Wand","Ganz nach oben, 1 Sekunde halten","Langsam senken"],"Nur halb nach oben",P(100,75,90,130,58,100,123,{t:[109,124],f2:[78,108]}),P(102,67,90,130,58,102,115,{t:[109,124],f2:[80,100]}),[["wand",134]]],
tandem:["Tandemstand",20,30,"s",1,"Gleichgewicht",["Neben einer Wand oder Arbeitsplatte stehen","Einen Fuß direkt vor den anderen","Blick geradeaus"],"Ohne Halt in Reichweite üben",P(99,76,90,118,66,108,124,{f2:[90,124]}),P(101,76,89,120,64,108,124,{f2:[90,124]}),[]],
einbein:["Einbeinstand",20,30,"s",1,"Gleichgewicht, Fuß",["Halt in Reichweite","Ein Knie heben, Standbein leicht gebeugt","Leichter: Fingerspitzen an die Wand"],"Knie durchdrücken",P(100,76,90,118,64,102,124,{f2:[116,102]}),P(101,76,89,120,62,102,124,{f2:[117,100]}),[]],
waage:["Standwaage",10,20,"s",1,"Gleichgewicht, Rücken",["Oberkörper und freies Bein heben, bis beides waagerecht ist","Arme nach vorn oder zur Seite","Standbein leicht gebeugt"],"Hüfte dreht auf",P(96,77,4,164,72,102,124,{f2:[47,74]}),P(96,77,6,164,70,102,124,{f2:[47,72]}),[]],
marsch:["Marschieren auf der Stelle",30,40,"s",0,"Ausdauer, Hüfte",["Knie abwechselnd heben","Arme schwingen mit","Aufrecht bleiben"],"Nach hinten lehnen",P(100,75,90,118,62,102,124,{f2:[116,100],h2:[88,68]}),P(100,75,90,88,68,116,100,{f2:[102,124],h2:[118,62]}),[]],
berg:["Bergsteiger",20,30,"s",0,"Ausdauer, Rumpf",["Liegestütz-Position, Schultern über den Händen","Knie abwechselnd zur Brust","Hüfte bleibt ruhig"],"Po wandert nach oben",R(40,122,20,121,124,{f2:[88,119]}),{...R(40,122,20,121,124,{f2:[40,122]}),f:[88,119]},[]],
sprung:["Sprungkniebeuge",8,10,"w",0,"Beine, Schnellkraft",["Halb in die Hocke, kräftig abspringen","Leise und weich landen","Knie zeigen zu den Zehen"],"Mit steifen Knien landen",P(84,96,62,82,86,102,124),P(100,61,90,108,27,100,110),[]],
// Aufwärmen und Beweglichkeit
arme:["Armkreisen",30,40,"s",0,"Schultern",["Große, langsame Kreise","Erst vorwärts, nach der Hälfte rückwärts","Schultern locker"],"Zu schnell",P(100,75,90,106,8,102,124),P(100,75,90,126,60,102,124),[]],
huefte:["Hüftkreisen",30,40,"s",0,"Hüfte",["Hände an die Hüfte","Große Kreise, nach der Hälfte Richtung wechseln","Füße bleiben stehen"],"Oberkörper schwingt mit",P(93,76,84,106,68,102,124),P(109,76,97,112,68,102,124),[]],
gelenk:["Handgelenke aufwärmen",30,40,"s",0,"Handgelenke",["Vierfüßlerstand, Finger nach vorn","Gewicht sanft vor und zurück schieben","Nie in den Schmerz"],"Zu viel Druck",P(72,98,7,112,124,50,123),P(82,98,7,112,124,54,123),[]],
vierfuss:["Arm und Bein strecken",30,40,"s",0,"Rumpf, Rücken",["Vierfüßlerstand, rechter Arm und linkes Bein lang","Kurz halten, dann Seite wechseln","Rücken bleibt ruhig"],"Hohlkreuz",P(75,98,7,112,124,51,123,{h2:[113,124],f2:[52,123]}),P(75,98,7,112,124,51,123,{h2:[144,88],f2:[27,90]}),[]],
hocke:["Tiefe Hocke halten",30,40,"s",0,"Hüfte, Sprunggelenke",["So tief, wie die Fersen am Boden bleiben","Ellbogen drücken die Knie sanft auf","Zur Hilfe an etwas festhalten"],"Fersen heben ab",P(82,106,62,122,88,102,124),P(82,108,66,122,88,102,124),[]],
hueftbeuger:["Hüftbeuger dehnen",30,45,"s",1,"Vordere Hüfte",["Ein Knie am Boden, weich unterlegt","Becken nach vorn schieben, Po anspannen","Oberkörper aufrecht"],"Hohlkreuz",P(88,97,90,104,90,116,124,{f2:[50,123]}),P(95,99,91,108,92,116,124,{f2:[54,123]}),[]],
brust:["Brust dehnen an der Wand",30,45,"s",1,"Brust, vordere Schulter",["Hand hinter dir an Wand oder Türrahmen","Oberkörper sanft wegdrehen","Schulter bleibt tief"],"Zu stark ziehen",P(98,75,90,74,54,100,124,{A:-1}),P(101,75,88,74,54,100,124,{A:-1}),[["wand",69]]],
kind:["Kindhaltung",30,60,"s",0,"Rücken, Schultern",["Po Richtung Fersen, Arme lang nach vorn","Stirn ablegen","Tief in den Rücken atmen"],"Knie schmerzen: Kissen unterlegen",P(66,104,-20,133,123,48,122),P(64,105,-20,131,123,48,122),[]],
beinrueck:["Beinrückseite dehnen",30,45,"s",0,"Beinrückseite",["Sitzen, Beine lang nach vorn","Aus der Hüfte vorbeugen","Knie dürfen leicht gebeugt sein"],"Ruckartig wippen",P(72,118,68,112,104,121,121),P(72,118,46,122,108,121,121),[]],
// Military
strecken:["Beugen und Strecken",5,10,"w",0,"Ganzer Körper",["Arme lang nach oben strecken","In die halbe Hocke, Hände zwischen die Beine führen","Rücken lang lassen, nicht nach unten federn"],"Ruckartig wippen",P(100,75,90,104,8,102,124),P(84,94,22,104,112,102,124),[]],
hoch:["Strecksprung",5,10,"w",0,"Beine, Schnellkraft",["Leicht in die Knie, Arme nach hinten","Kleiner Sprung, Arme nach oben","Leise auf dem ganzen Fuß landen"],"Mit steifen Knien landen",P(88,86,50,88,76,102,124),P(100,66,90,104,2,100,115),[]],
rower:["Rower",5,10,"w",0,"Bauch, Hüftbeuger",["Lang auf dem Rücken, Arme über dem Kopf","Aufsetzen und dabei die Knie anziehen, Arme nach vorn","Langsam zurücklegen"],"Mit Schwung hochreißen",P(88,119,2,157,112,39,120,{L:1}),P(86,117,98,54,92,60,123,{L:1}),[]],
situp:["Sit-up",8,15,"w",0,"Bauch",["Knie gebeugt, Füße am Boden","Wirbel für Wirbel aufrollen","Arme vor der Brust, nicht am Kopf ziehen"],"Am Nacken ziehen",P(90,120,2,112,106,58,123,{L:1}),P(90,118,98,70,98,58,123,{L:1}),[]],
burpee:["Burpee",5,10,"w",0,"Ganzer Körper, Ausdauer",["Hände auf den Boden, Füße nach hinten in den Liegestütz","Füße wieder zu den Händen","Aufstehen und strecken, Sprung nur, wenn es passt"],"Hüfte hängt im Liegestütz durch",P(44,75,90,48,8,42,124),R(42,122,20,122,124),[]],
klimmhang:["Klimmhang",5,20,"s",0,"Rücken, Bizeps, Griff",["Mit Hocker nach oben, Kinn über die Stange","Oben halten, ohne das Kinn aufzulegen","Langsam ablassen"],"Schultern an die Ohren ziehen",P(97,62,90,104,22,80,94),P(97,63,90,104,22,80,95),STANGE],
sprint:["Sprint 11 × 10 m",60,60,"z",0,"Schnelligkeit",["Zwei Linien mit 10 m Abstand markieren","11-mal hin und her laufen, an jeder Linie wenden","Rutschfester Boden, feste Schuhe"],"Beim Wenden ausrutschen",P(94,75,68,122,62,118,104,{f2:[62,112],h2:[88,66]}),P(94,75,68,88,66,62,112,{f2:[118,104],h2:[122,62]}),[]],
lauf:["1000-m-Lauf",390,390,"z",0,"Ausdauer",["2,5 Runden auf einem Sportplatz","Gleichmäßig beginnen, am Ende schneller","Danach 5 Minuten locker auslaufen"],"Zu schnell loslaufen",P(97,75,80,120,60,114,112,{f2:[74,112],h2:[88,66]}),P(97,75,80,88,66,74,112,{f2:[114,112],h2:[120,60]}),[]],
// Statics
flknie:["Front Lever, Knie angezogen",8,15,"s",0,"Rücken, Rumpf",["Arme gestreckt, Schultern nach unten und hinten","Rücken waagerecht, Knie zur Brust","Ruhig atmen, langsam absenken"],"Arme beugen",P(81,54,-2,104,22,80,38,{L:1}),P(81,53,0,104,22,80,37,{L:1}),STANGE],
fladv:["Front Lever, Hüfte geöffnet",6,12,"s",0,"Rücken, Rumpf",["Rücken gerade und waagerecht","Oberschenkel senkrecht, Knie gebeugt","Die Stange Richtung Hüfte drücken"],"Runder Rücken",P(81,54,-2,104,22,54,38,{L:1}),P(81,53,0,104,22,54,37,{L:1}),STANGE],
flbein:["Front Lever, ein Bein gestreckt",5,10,"s",1,"Rücken, Rumpf",["Ein Bein angezogen, das andere lang","Hüfte bleibt auf Höhe der Schultern","Seiten gleich lang halten"],"Hüfte sinkt ab",P(81,54,-2,104,22,32,56,{L:1,f2:[80,38]}),P(81,53,0,104,22,32,54,{L:1,f2:[80,37]}),STANGE],
flgraet:["Front Lever, Beine gegrätscht",4,8,"s",0,"Rücken, Rumpf",["Beine gestreckt und weit geöffnet","Po und Bauch fest anspannen","Abbrechen, sobald die Hüfte sinkt"],"Zu lange halten",P(81,54,-2,104,22,35,46,{f2:[36,68]}),P(81,53,0,104,22,35,44,{f2:[36,66]}),STANGE],
flvoll:["Front Lever",3,8,"s",0,"Rücken, Rumpf",["Der ganze Körper ist waagerecht","Arme gestreckt, Schulterblätter nach unten","Lieber kurz und sauber"],"Hohlkreuz",P(81,54,-2,104,22,31,56),P(81,53,0,104,22,31,54),STANGE],
stuetzhoch:["Hoher Stütz",20,40,"s",0,"Schultern, Rumpf",["Arme gestreckt, Hände unter den Schultern","Boden wegdrücken, oberer Rücken leicht rund","Körper bleibt gerade"],"Hüfte hängt durch",R(40,122,20,121,124),R(40,122,21,121,124),[]],
lehn:["Planche-Vorlage halten",10,20,"s",0,"Schultern, Rumpf",["Aus dem hohen Stütz die Schultern vor die Hände schieben","Arme bleiben gestreckt","Nur so weit, wie die Handgelenke es erlauben"],"Ellbogen beugen",R(40,122,19,114,124),R(42,122,17,108,124),[]],
frosch:["Froschstand",10,20,"s",0,"Schultern, Gleichgewicht",["Hände schulterbreit, Knie außen an die Oberarme","Langsam nach vorn lehnen, bis die Füße abheben","Kissen vor den Kopf legen"],"Mit Schwung nach vorn kippen",P(90,86,-12,118,124,80,112),P(91,85,-14,118,124,80,110),[]],
pltuck:["Planche, Knie angezogen",5,12,"s",0,"Schultern, Rumpf",["Arme gestreckt, Schultern weit vor den Händen","Knie zur Brust, Füße vom Boden","Oberen Rücken rund nach oben drücken"],"Arme beugen",P(84,88,-5,106,124,82,111),P(84,87,-4,106,124,82,109),[]],
pladv:["Planche, Hüfte geöffnet",4,10,"s",0,"Schultern, Rumpf",["Rücken gerade, Oberschenkel senkrecht","Schultern bleiben vor den Händen","Kurz halten, sauber absetzen"],"Hüfte sinkt ab",P(83,91,0,106,124,56,106),P(83,90,0,106,124,56,105),[]],
plgraet:["Planche, Beine gegrätscht",3,8,"s",0,"Schultern, Rumpf",["Beine gestreckt und weit geöffnet","Hüfte auf Höhe der Schultern","Nur mit warmen Handgelenken"],"Zu oft pro Woche üben",P(83,91,0,106,124,36,83,{f2:[36,104]}),P(83,90,0,106,124,36,81,{f2:[36,102]}),[]],
plvoll:["Planche",2,6,"s",0,"Schultern, Rumpf",["Der ganze Körper ist waagerecht","Arme gestreckt, Po angespannt","Lange Pausen zwischen den Sätzen"],"Hohlkreuz",P(83,91,0,106,124,33,92),P(83,90,0,106,124,33,89),[]],
pikehalt:["Pike halten, Füße erhöht",15,30,"s",0,"Schultern",["Füße auf eine feste Bank, Hüfte über die Schultern","Arme gestreckt, Boden wegdrücken","Kopf locker zwischen den Armen"],"Schultern sinken ein",P(104,62,-63,124,124,62,87),P(104,61,-63,124,124,62,87),[["kiste",34,90,36]]],
hsfrei:["Freier Handstand",5,20,"s",0,"Schultern, Gleichgewicht",["Nur, wenn du an der Wand 40 Sekunden sicher stehst","Mit den Fingern das Gleichgewicht steuern","Seitlich abrollen lernen, Platz schaffen"],"Hohlkreuz",P(118,57,-90,117,124,117,8),P(118,57,-88,117,124,120,8),[]],
// Streetlifting
klimmkg:["Klimmzug mit Gewicht",3,8,"w",0,"Rücken, Arme",["Gewicht fest am Dip-Gürtel, es darf nicht pendeln","Aus dem aktiven Hang ziehen, Kinn über die Stange","2 Sekunden ablassen, zum Absteigen einen Hocker nutzen"],"Zu schnell zu viel Gewicht",P(97,89,92,104,22,80,118,{kg:1}),P(96,62,92,104,22,78,94,{kg:1}),STANGE],
dipkg:["Dips mit Gewicht",3,8,"w",0,"Trizeps, Brust, Schultern",["Gewicht fest am Dip-Gürtel","Senken, bis der Oberarm waagerecht ist, nicht tiefer","Oben die Arme ganz strecken"],"Schultern rollen nach vorn",P(99,74,89,104,70,84,112,{kg:1}),P(92,94,78,104,70,76,120,{kg:1}),BARREN]
};

/* Übungsleitern: von leicht nach schwer */
const LEITER = {
 druck:["Drücken",["wand","schraeg","knie","liege","eng","fusshoch","planche"]],
 stange:["Ziehen an der Stange",["hangfuss","schulterzug","fusshilfe","negativ","chin","klimm","lklimm"]],
 zug:["Ziehen ohne Geräte",["wandzug","superman","handtuch","engel","ellbruecke","ellgerade","ellhoch"]],
 schulter:["Schultern",["wandengel","hund","pikehoch","pike","pikefuss","handstand","hspu"]],
 barren:["Dips am Barren",["stuetzfuss","stuetz","dipfuss","dipneg","dip","diplang","ldip"]],
 beine:["Beine",["stuhl","beuge","ausfall","bulgar","einstuhl","pistolhalt","pistol"]],
 huefte:["Hüfte und Po",["becken","verbeugen","einbecken","kreuz","beckenhoch","gleitcurl","nordic"]],
 rumpf:["Rumpf",["kaefer","plankknie","plank","hollowknie","hollow","ltuck","lsit"]],
 seite:["Seitlicher Rumpf",["seitknie","seit","seitbein"]],
 hang:["Bauch an der Stange",["knieheben","beinheben"]],
 waden:["Waden",["waden","einwaden"]],
 balance:["Gleichgewicht",["tandem","einbein","waage"]],
 puls:["Puls",["marsch","berg","sprung"]],
 lever:["Front Lever",["schulterzug","flknie","fladv","flbein","flgraet","flvoll"]],
 planche:["Planche",["stuetzhoch","lehn","frosch","pltuck","pladv","plgraet","plvoll"]],
 stand:["Handstand",["hund","pikehalt","handstand","hsfrei"]]
};
/* Höchste Startstufe bei Skills: weiter geht es nur über „Schwerer“ oder „Zu leicht“ */
const DECKEL = {lever: 1, planche: 2, stand: 2};
const GRUPPEN = [["Military und Fitness-Test", ["strecken","hoch","rower","situp","burpee","klimmhang","sprint","lauf"]], ["Streetlifting", ["klimmkg","dipkg"]]];
const BEWEGLICH = ["arme","huefte","gelenk","vierfuss","hocke","hueftbeuger","brust","kind","beinrueck"];

/* Werte je [leicht, mittel, stark]: Startstufe 0–6, Sätze, Pause in s, Trainingstage */
const ALTER = [
 {id:"16",n:"16–19",ab:16,st:[1,3,4],sa:[2,3,4],pa:[75,90,120],ta:[3,3,4],warm:5,t:"Saubere Technik zählt mehr als Rekorde. Dein Körper ist teils noch im Wachstum: keine Maximalversuche, und jede Woche mindestens zwei ganze Ruhetage."},
 {id:"20",n:"20–29",ab:20,st:[1,3,5],sa:[3,3,4],pa:[75,90,120],ta:[3,4,5],warm:5,t:"Du erholst dich meist schnell und verträgst viel Training. Nutze das für schwierigere Übungen, aber gib Sehnen und Handgelenken Zeit."},
 {id:"30",n:"30–34",ab:30,st:[1,3,5],sa:[3,3,4],pa:[90,90,120],ta:[3,4,4],warm:6,t:"Volles Programm. Regelmäßig trainieren bringt jetzt mehr als einzelne harte Tage. Achte auf Schlaf und einen echten Ruhetag nach schweren Einheiten."},
 {id:"35",n:"35–39",ab:35,st:[1,3,4],sa:[3,3,4],pa:[90,105,120],ta:[3,3,4],warm:7,t:"Etwas längeres Aufwärmen und ein fester Termin für Beweglichkeit, vor allem wenn du viel sitzt."},
 {id:"40",n:"40–44",ab:40,st:[1,2,4],sa:[2,3,4],pa:[90,105,120],ta:[3,3,4],warm:8,t:"Steigere dich in kleinen Schritten. Sehnen passen sich langsamer an als Muskeln, darum lieber zwei Wochen länger auf einer Stufe bleiben."},
 {id:"45",n:"45–49",ab:45,st:[1,2,4],sa:[2,3,4],pa:[90,120,135],ta:[3,3,3],warm:8,t:"Krafttraining hilft, Muskeln zu erhalten. Immer ein Tag Pause zwischen den Einheiten, Schultern und Hüfte beweglich halten."},
 {id:"50",n:"50–59",ab:50,st:[0,2,3],sa:[2,3,3],pa:[105,120,135],ta:[2,3,3],warm:10,t:"Keine Sprünge im Plan, dafür in jeder Ganzkörper-Einheit eine Übung fürs Gleichgewicht. Fühlst du dich fitter, geh bei der Übung einfach eine Stufe höher."},
 {id:"60",n:"60+",ab:60,st:[0,1,2],sa:[2,2,3],pa:[120,120,135],ta:[2,3,3],warm:10,t:"Aufstehen, Ziehen, Drücken und Gleichgewicht: Kraft, die im Alltag hilft. Stuhl an die Wand, Halt in Reichweite, ruhig weiteratmen und nie pressen."}
];
const STAERKE = [["Leicht","3–4 Wiederholungen übrig lassen",3],["Mittel","2 Wiederholungen übrig lassen",2],["Stark","1 Wiederholung übrig lassen",1]];

const ARTEN = {
 basis:{n:"Klassisch",t:"Feste Sätze und Wiederholungen: die beste Grundlage für alles andere."},
 military:{n:"Military",t:"Kurze Drills im festen Takt, Übung auf Übung. Alle 6 bis 8 Wochen zeigt der Fitness-Test, ob du besser wirst."},
 ausdauer:{n:"Ausdauer",t:"Lange Zirkel mit leichteren Übungen und kurzen Pausen. Werde lieber langsamer als unsauber."},
 statics:{n:"Statics",t:"Haltefiguren wie Front Lever, Planche und Handstand. Sehnen brauchen Monate: Bei Ziehen in Ellbogen oder Handgelenk eine Stufe zurück."},
 street:{n:"Streetlifting",t:"Klimmzüge und Dips mit Zusatzgewicht. Starte leicht, steigere in kleinen Schritten und teste kein Maximalgewicht allein."}
};
/* Reihenfolge der Trainings nach Tagen pro Woche */
const FOLGE = {military:["da","db","da","db","ea"], ausdauer:["ea","eb","ea","eb","ea"], statics:["sa","sb","sa","sb"], street:["ga","gb","ga"]};

/* l bei Drills: "x|y" = ab 50 Jahren y, "L:" = aus einer Leiter, "K" = Klimmhang, falls Stange da ist.
   z = Zug-Leiter passend zum Gerät, d = Dips, falls Barren vorhanden. Mit Zahl: erst ab diesem Alter */
const TRAINING = {
 a:{n:"Ganzkörper A",k:"A",t:"Drücken, Ziehen, Beine, Rumpf",l:["druck","z","beine","rumpf","balance:50"]},
 b:{n:"Ganzkörper B",k:"B",t:"Schultern, Ziehen, Hüfte, seitlicher Rumpf",l:["schulter","z","huefte","d","seite","balance:50"]},
 o:{n:"Oberkörper",k:"O",t:"Brust, Rücken, Schultern, Arme",l:["druck","z","schulter","d","seite"]},
 u:{n:"Beine und Rumpf",k:"U",t:"Beine, Po, Waden, Bauch",l:["beine","huefte","waden","rumpf","balance:40"]},
 s:{n:"Skills",k:"S",t:"Handstand, L-Sit, Körperspannung",l:["schulter","rumpf","h","balance"]},
 q:{n:"Kurzes Zirkeltraining",k:"Z",t:"Im Kreis, wenn die Zeit knapp ist",zirkel:1,l:["puls","druck","beine","z","rumpf"]},
 m:{n:"Beweglichkeit",k:"M",t:"Ruhiger Tag: dehnen und lockern",mob:1,l:[]},
 da:{art:"military",n:"Drill 1",k:"D1",t:"Ganzer Körper im Takt",drill:1,l:["strecken","ausfall","hoch|waden","rower|kaefer","beuge","L:druck","superman"]},
 db:{art:"military",n:"Drill 2",k:"D2",t:"Härter: Burpees, Rumpf, Klimmhang",drill:1,l:["burpee|strecken","situp|becken","L:druck","K","ausfall","berg|marsch","L:seite"]},
 dt:{art:"military",n:"Fitness-Test",k:"T",t:"Sprint, Klimmhang, 1000 m mit Stoppuhr",test:1,l:["sprint","klimmhang","lauf"]},
 ea:{art:"ausdauer",n:"Ausdauer Ganzkörper",k:"E1",t:"Puls, Drücken, Beine, Ziehen, Hüfte, Rumpf",amrap:1,l:["puls","druck","beine","z","huefte","rumpf"]},
 eb:{art:"ausdauer",n:"Ausdauer Oberkörper",k:"E2",t:"Drücken, Ziehen, Schultern, Rumpf",amrap:1,l:["druck","z","schulter","puls","rumpf","seite"]},
 sa:{art:"statics",n:"Front Lever",k:"F",t:"Zughalten, Ziehen, Körperspannung",halt:1,l:["f","z","h","rumpf"]},
 sb:{art:"statics",n:"Planche und Handstand",k:"P",t:"Stützhalten, Handstand, Drücken",halt:1,l:["planche","stand","druck","rumpf"]},
 ga:{art:"street",n:"Schwere Klimmzüge",k:"K",t:"Klimmzüge schwer, Dips leichter, Beine, Bauch",l:["klimmkg","dipkg*","beine","hang"]},
 gb:{art:"street",n:"Schwere Dips",k:"D",t:"Dips schwer, Klimmzüge leichter, Hüfte, Rumpf",l:["dipkg","klimmkg*","huefte","rumpf"]}
};
