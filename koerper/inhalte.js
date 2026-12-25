// Feste Inhalte: Bereiche, Zonen, Rundgänge, Lektion
export const BEREICHE = { kopf: 'Kopf und Gesicht', hals: 'Hals und Nacken', arm: 'Schulter und Arm', hand: 'Hand', herz: 'Herz und Adern', lunge: 'Lunge und Brustkorb', bauch: 'Bauch', nieren: 'Nieren und Becken', ruecken: 'Rücken', bein: 'Hüfte und Bein', knie: 'Knie', fuss: 'Fuß und Knöchel', haut: 'Haut', ganz: 'Ganzer Körper' };
// Zone: Name, 3D-Teil
export const ZONEN = {
  kopf: ['Kopf', 'hirn'], gesicht: ['Gesicht', 'trigeminus'], auge: ['Augen', 'auge'], ohr: ['Ohren', 'ohr'], nase: ['Nase', 'nase'], kiefer: ['Mund, Zähne und Kiefer', 'kiefer'],
  hals: ['Hals', 'rachen'], nacken: ['Nacken', 'nackenmuskeln'], schulter: ['Schulter', 'manschette'], oberarm: ['Oberarm', 'bizeps'], ellenbogen: ['Ellenbogen', 'ellenbogen'], unterarm: ['Unterarm', 'unterarmmuskeln'], handgelenk: ['Handgelenk', 'handwurzel'], hand: ['Hand und Finger', 'hand'],
  herz: ['Herz', 'herz'], lunge: ['Lunge und Brustkorb', 'lunge'], bauch: ['Bauch', 'darm'], becken: ['Becken und Unterleib', 'blase'], nieren: ['Nieren', 'nieren'], 'ruecken-oben': ['Oberer Rücken', 'bws'], 'ruecken-unten': ['Unterer Rücken', 'lws'],
  gesaess: ['Gesäß', 'piriformis'], huefte: ['Hüfte und Leiste', 'hueftgelenk'], oberschenkel: ['Oberschenkel', 'quadrizeps'], knie: ['Knie', 'knie'], unterschenkel: ['Schienbein', 'schienbein'], wade: ['Wade', 'wade'], achillessehne: ['Achillessehne', 'achilles'], knoechel: ['Knöchel', 'sprunggelenk'], ferse: ['Ferse', 'fersenbein'], fuss: ['Fuß und Zehen', 'fuss'],
  adern: ['Adern und Kreislauf', 'schlagadern'], haut: ['Haut', null], ganz: ['Ganzer Körper', null] };

// Tipp-Punkte auf den Fotos: [Abstand zur Mitte, Höhe] bezogen auf ein Bild von 600 × 1200, gilt für beide Seiten; mit drittem Wert 1 nur auf dieser Seite
export const FOTO = {
  vorn: { kopf: [[0, 58], [32, 72]], auge: [[20, 116]], nase: [[0, 134]], gesicht: [[36, 145]], ohr: [[53, 135]], kiefer: [[0, 163], [24, 172]], hals: [[0, 206], [26, 208]], schulter: [[112, 252], [135, 285], [72, 234]], oberarm: [[130, 350]], ellenbogen: [[144, 432]], unterarm: [[162, 512]], handgelenk: [[178, 590]], hand: [[178, 640], [184, 685], [204, 632]], herz: [[28, 325, 1]], lunge: [[-28, 325, 1], [62, 300], [74, 380], [0, 270]], bauch: [[0, 430], [52, 440], [0, 490], [55, 490]], becken: [[0, 560], [0, 620]], huefte: [[98, 555], [58, 610]], oberschenkel: [[62, 690], [62, 760]], knie: [[62, 845]], unterschenkel: [[66, 930], [62, 1000]], knoechel: [[62, 1056], [84, 1062], [42, 1062]], fuss: [[76, 1112]] },
  hinten: { kopf: [[0, 75], [32, 90], [0, 125]], ohr: [[52, 135]], nacken: [[0, 180], [42, 214]], schulter: [[112, 245], [135, 285], [78, 300]], oberarm: [[134, 350]], ellenbogen: [[150, 436]], unterarm: [[164, 512]], handgelenk: [[178, 590]], hand: [[178, 640], [184, 680]], 'ruecken-oben': [[0, 280], [38, 340], [0, 380]], nieren: [[52, 422]], 'ruecken-unten': [[0, 450], [40, 482]], gesaess: [[50, 560], [50, 625], [0, 560]], oberschenkel: [[58, 710], [58, 765]], knie: [[56, 825]], wade: [[58, 895], [62, 965]], achillessehne: [[62, 1030]], knoechel: [[40, 1064], [82, 1064]], ferse: [[62, 1102]] } };
// Höhen der Frau auf die des Mannes übertragen (Rumpf und Kopf)
export const HOEHEN = [[62, 45], [135, 116], [155, 134], [178, 161], [205, 193], [262, 255], [480, 485], [640, 690], [820, 845], [1055, 1055], [1200, 1200]];

// Rundgänge durch den 3D-Körper: [Titel, Text, 3D-Teil, rot?]
export const RUNDGAENGE = [
  { id: 'knie', name: 'Das Knie verstehen', kurz: 'Warum es weh tut und was es stark macht', schritte: [
    ['Drei Knochen treffen sich', 'Oberschenkelknochen, Schienbein und Kniescheibe bilden das größte Gelenk des Körpers. Es kann beugen, strecken und sich gebeugt ein wenig drehen.', 'knie'],
    ['Die Menisken sind die Stoßdämpfer', 'Zwei halbmondförmige Scheiben aus Knorpel verteilen das Gewicht. Sie können beim Verdrehen reißen oder mit den Jahren dünner und rissig werden.', 'meniskus', 1],
    ['Das vordere Kreuzband hält das Schienbein', 'Es verhindert, dass das Schienbein nach vorn rutscht. Typisch für einen Riss ist eine plötzliche Drehung oder ein abruptes Abbremsen, oft ganz ohne Gegner.', 'kreuzband_v', 1],
    ['Der Oberschenkelmuskel entlastet', 'Ein kräftiger Quadrizeps führt die Kniescheibe und stützt das Gelenk. Deshalb steht Krafttraining bei Kniearthrose ganz oben auf der Liste dessen, was hilft.', 'quadrizeps'],
    ['Das kannst du tun', 'Regelmäßig bewegen, Oberschenkel und Hüfte kräftigen und bei Übergewicht abnehmen. Knorpel hat keine eigenen Blutgefäße, Bewegung hilft ihm, Nährstoffe aufzunehmen.', 'knie']] },
  { id: 'schulter', name: 'Die Schulter und der Kalk', kurz: 'Rotatorenmanschette, Schleimbeutel, Kalkschulter', schritte: [
    ['Ein großer Kopf auf kleiner Pfanne', 'Der Oberarmkopf liegt auf einer flachen Gelenkpfanne. Das macht die Schulter sehr beweglich, aber auch auf Muskeln und Bänder angewiesen.', 'schultergelenk'],
    ['Vier Muskeln halten sie fest', 'Die Rotatorenmanschette zieht den Kopf in die Pfanne. Ihre Sehnen laufen durch einen engen Raum unter dem Schulterdach.', 'manschette'],
    ['Hier lagert sich Kalk ab', 'Am häufigsten trifft es die Sehne des Obergrätenmuskels. Warum sich dort Kalk bildet, ist nicht sicher geklärt. Einen Beleg, dass Milch oder zu viel Kalzium im Essen schuld sind, gibt es nicht.', 'supraspinatus', 1],
    ['Der Schleimbeutel reagiert mit', 'Er liegt wie ein Gleitkissen zwischen Sehne und Schulterdach. Ist er gereizt, schmerzt besonders das seitliche Anheben des Arms und das Liegen auf der Schulter.', 'schulterbeutel', 1],
    ['Das macht Hoffnung', 'Der Körper baut den Kalk oft von selbst wieder ab. Bis dahin helfen Schmerzbehandlung und Übungen. Halten die Schmerzen länger an, sollte die Schulter untersucht werden.', 'manschette']] },
  { id: 'nierensteine', name: 'Wie Nierensteine entstehen', kurz: 'Vom Kristall bis zur Kolik und wie du vorbeugst', schritte: [
    ['Zwei Filter am Rücken', 'Die Nieren reinigen ständig das Blut und bilden daraus Urin. Sie liegen weiter oben, als viele denken: unter den letzten Rippen.', 'nieren'],
    ['Aus Salz wird ein Stein', 'Ist der Urin zu stark konzentriert, bilden gelöste Stoffe Kristalle, am häufigsten aus Kalzium und Oxalat. Aus kleinen Kristallen können Steine wachsen.', 'nieren', 1],
    ['Die Kolik', 'Rutscht ein Stein in den engen Harnleiter, staut sich der Urin. Der Harnleiter krampft dagegen an. Das löst heftige, wellenartige Schmerzen in der Seite aus. Mit Fieber ist das ein Notfall.', 'nieren', 1],
    ['Trinken wirkt am besten', 'Wer schon einen Stein hatte, sollte so viel trinken, dass über den Tag mindestens 2 bis 2,5 Liter Urin zusammenkommen. Bei Herz- oder Nierenschwäche gilt die Menge, die der Arzt nennt.', 'blase'],
    ['Kalzium nicht weglassen', 'Das klingt verkehrt, ist aber gut untersucht: Kalzium aus dem Essen bindet Oxalat schon im Darm. Sinnvoll sind normale Mengen Kalzium, wenig Salz und nicht zu viel tierisches Eiweiß.', 'darm']] },
  { id: 'achilles', name: 'Die Achillessehne', kurz: 'Die stärkste Sehne und warum sie sich meldet', schritte: [
    ['Die Wade zieht, die Sehne überträgt', 'Zwei Wadenmuskeln laufen in einer Sehne zusammen. Ohne sie könntest du nicht auf den Zehenspitzen stehen.', 'wade'],
    ['Die stärkste Sehne im Körper', 'Beim Laufen trägt sie ein Vielfaches deines Körpergewichts. Bei plötzlich mehr Belastung kommt sie mit der Anpassung nicht hinterher.', 'achilles'],
    ['Wo es weh tut', 'Meist schmerzt sie einige Zentimeter über der Ferse, manchmal direkt am Ansatz. Typisch sind steife erste Schritte am Morgen.', 'achilles_ansatz', 1],
    ['Der Riss', 'Ein Knall, ein Gefühl wie ein Tritt in die Wade und kein Zehenstand mehr: Das spricht für einen Riss. Dann noch am selben Tag untersuchen lassen.', 'achilles', 1],
    ['Was hilft', 'Belastung anpassen statt ganz aufhören und die Wade langsam kräftigen. Das braucht Geduld, oft mehrere Monate.', 'wade']] },
  { id: 'erkaeltung', name: 'Woher der Schnupfen kommt', kurz: 'Der Weg der Viren von der Nase bis zu den Bronchien', schritte: [
    ['Eintritt über Nase, Mund und Augen', 'Viren kommen über Tröpfchen in der Luft oder über deine Hände. Kälte allein macht keine Erkältung, dafür braucht es immer ein Virus.', 'nase'],
    ['Die Schleimhaut wehrt sich', 'Die Nase schwillt an und läuft. Das ist deine eigene Abwehr bei der Arbeit, die Viren und Schleim hinausbefördert.', 'nebenhoehlen', 1],
    ['Der Hals brennt', 'Ist die Rachenschleimhaut entzündet, tut das Schlucken weh. Meist sind auch hier Viren die Ursache, und Antibiotika helfen dann nicht.', 'rachen', 1],
    ['Husten räumt auf', 'Sind die Bronchien gereizt, hustest du. Der Husten kann länger bleiben als der Schnupfen, oft zwei bis drei Wochen.', 'bronchien', 1],
    ['So beugst du vor', 'Hände waschen, wenig ins Gesicht fassen und lüften. Gegen Grippe und COVID-19 gibt es Impfungen, gegen einfache Erkältungen nicht.', 'lunge']] },
  { id: 'ruecken', name: 'Rücken und Bandscheiben', kurz: 'Warum es zieht und warum Bewegung hilft', schritte: [
    ['24 bewegliche Wirbel', 'Hals, Brust und Lende bilden eine doppelte S-Form, die Stöße abfedert. Darunter folgen Kreuzbein und Steißbein.', 'wirbel'],
    ['Dazwischen liegen Kissen', 'Bandscheiben haben einen weichen Kern und einen festen Ring. Sie verlieren tagsüber etwas Wasser und saugen sich in der Nacht wieder voll.', 'lws'],
    ['Wenn der Kern austritt', 'Reißt der Ring, kann der Kern auf einen Nerv drücken. Dann zieht der Schmerz bis ins Bein. Viele Vorfälle machen aber gar keine Beschwerden.', 'bandscheibe', 1],
    ['Meist sind es nicht die Knochen', 'Bei den meisten Rückenschmerzen findet man keine gefährliche Ursache. Oft bessern sie sich innerhalb weniger Wochen.', 'rueckenmuskeln', 1],
    ['Bewegen statt Bettruhe', 'Im Alltag aktiv bleiben, so gut es geht. Taubheit im Schritt, Lähmungen oder Probleme mit Blase und Darm sind ein Notfall: 112.', 'rueckenmuskeln']] }
];

// Animierte Lektionen: Texte. Die Zeichnungen stehen in film.js (adern) und filme.js
export const LEKTIONEN = [
  { id: 'adern', name: 'Warum Adern verstopfen', kurz: 'Und ob man sie wieder frei bekommt', mehr: ['arteriosklerose', 'herzinfarkt', 'schaufensterkrankheit', 'cholesterin', 'bluthochdruck'], schritte: [
  ['Eine gesunde Schlagader', 'Innen ist die Ader glatt wie Seide. Eine hauchdünne Zellschicht kleidet sie aus. Das Blut strömt ungestört, und die Wand gibt bei jedem Herzschlag etwas nach.'],
  ['Die Innenhaut wird undicht', 'Hoher Blutdruck, Rauchen, hoher Blutzucker und viel LDL-Cholesterin schaden der Innenhaut über Jahre. LDL-Teilchen (gelb) dringen in die Wand ein und bleiben dort hängen.'],
  ['Die Abwehr greift ein', 'Fresszellen (hell) wandern in die Wand und nehmen das Fett auf. Sie werden zu Schaumzellen. Es entsteht ein Fettstreifen. Davon spürst du nichts.'],
  ['Die Plaque wächst und verkalkt', 'Aus dem Fettstreifen wird ein Polster mit einer Kappe aus Bindegewebe. Mit der Zeit lagert der Körper Kalk ein (weiß). Der Kalk kommt nicht aus der Milch auf deinem Teller, er ist Teil der Entzündung in der Wand.'],
  ['Die Kappe reißt', 'Gefährlich ist oft nicht die Enge, sondern der Riss. An der offenen Stelle bildet sich in Minuten ein Blutgerinnsel. Verschließt es ein Herzkranzgefäß, ist das ein Herzinfarkt, im Gehirn ein Schlaganfall. Dann sofort 112 anrufen.'],
  ['Kann man die Ader wieder frei bekommen?', 'Ganz frei wird sie nicht. Sinkt das LDL deutlich, können weiche Anteile schrumpfen, und die Kappe wird fester. Am besten belegt ist das für Medikamente. Fester Kalk löst sich nach heutigem Wissen durch Ernährung nicht auf.'],
  ['Was du selbst tun kannst', 'Nicht rauchen, Blutdruck kennen, viel bewegen. Viel Gemüse, Hülsenfrüchte, Vollkorn, Nüsse und Pflanzenöl, wenig Wurst, fettes Fleisch und Butter. Das schützt die Adern, die noch gesund sind, und bremst die kranken.']] },
  { id: 'nierensteine', name: 'Wie ein Nierenstein entsteht', kurz: 'Vom Salzkorn bis zur Kolik und wie du vorbeugst', mehr: ['nierensteine'], schritte: [
    ['Die Niere filtert dein Blut', 'Sie holt Abfallstoffe und Salze heraus und löst sie in Wasser. So entsteht Urin. Er sammelt sich im Nierenbecken und fließt durch den dünnen Harnleiter in die Blase.'],
    ['Zu viel Salz, zu wenig Wasser', 'Trinkst du wenig, wird der Urin konzentriert. Dann schwimmen viele gelöste Stoffe auf engem Raum, vor allem Kalzium (weiß) und Oxalat (grün).'],
    ['Aus Kristallen wird ein Stein', 'Die Stoffe verbinden sich zu Kristallen, und die wachsen zusammen. Etwa 80 von 100 Steinen enthalten Kalzium. Solange der Stein ruhig in der Niere liegt, merkst du oft nichts.'],
    ['Die Kolik', 'Rutscht der Stein in den Harnleiter, staut sich dahinter der Urin, und der Muskelschlauch krampft. Das tut plötzlich und in Wellen sehr weh, oft 20 bis 60 Minuten lang. Kommen Fieber oder Schüttelfrost dazu, sofort 112 anrufen.'],
    ['Der Stein geht ab', 'Kleine Steine wandern oft von selbst in die Blase und kommen mit dem Urin heraus. Das kann einige Wochen dauern. Größere werden mit Stoßwellen zertrümmert oder mit einem dünnen Instrument entfernt.'],
    ['Warum Kalzium im Essen schützt', 'Im Darm bindet Kalzium das Oxalat, und beides verlässt den Körper mit dem Stuhl. Isst du zu wenig Kalzium, gelangt mehr Oxalat in den Urin. Milchprodukte wegzulassen ist deshalb meist der falsche Weg.'],
    ['So beugst du vor', 'Trink so viel, dass am Tag 2 bis 2,5 Liter Urin zusammenkommen. Iss normal Kalzium, wenig Salz und nicht zu viel Fleisch. Bei Herz- oder Nierenschwäche gilt die Trinkmenge, die dein Arzt nennt.']] },
  { id: 'kalkschulter', name: 'Wie die Schulter verkalkt', kurz: 'Woher der Kalk kommt und wie er wieder geht', mehr: ['kalkschulter', 'impingement-schulter', 'frozen-shoulder', 'schulterarthrose'], schritte: [
    ['Eine Sehne in einem engen Gang', 'Hebst du den Arm, zieht eine Sehne am Oberarmkopf. Sie läuft unter dem knöchernen Schulterdach hindurch. Ein Schleimbeutel dazwischen lässt alles glatt gleiten.'],
    ['Kalk lagert sich ein', 'In der Sehne bilden sich Kalkkristalle. Warum, ist nicht sicher geklärt. Es trifft meist Menschen zwischen 30 und 60. Dass Milch oder kalkhaltiges Wasser schuld sind, ist nicht belegt.'],
    ['Es wird eng unter dem Dach', 'Die Sehne wird an dieser Stelle dicker und kann am Schulterdach reiben. Der Schleimbeutel entzündet sich. Dann schmerzt es beim seitlichen Heben. Manche Menschen haben Kalk und spüren gar nichts.'],
    ['Der Körper räumt auf', 'Fresszellen lösen den Kalk wieder auf. Ausgerechnet dann tut es oft am stärksten weh, weil der Druck in der Sehne steigt. Der heftige Schmerz kann also ein Zeichen sein, dass der Kalk verschwindet.'],
    ['Die Sehne erholt sich', 'Ist der Kalk weg, füllt neues Gewebe die Lücke. Bis dahin können Monate vergehen, manchmal auch Jahre. Nicht jeder durchläuft alle Phasen.'],
    ['Was der Arzt tun kann', 'Zuerst helfen Schmerzmittel und Physiotherapie, manchmal eine Kortisonspritze. Hält es an, kann der Arzt den Kalk mit einer Nadel ausspülen oder Stoßwellen einsetzen. Wie gut Stoßwellen helfen, wird unterschiedlich bewertet.'],
    ['Was du selbst tun kannst', 'Meide, was stark weh tut, vor allem Arbeit über Kopf. Beweg den Arm aber weiter, so weit es gut geht. Ein Essen, das den Kalk auflöst, ist nicht bekannt. Ist die Schulter heiß und geschwollen und du hast Fieber, lass sie sofort untersuchen.']] },
  { id: 'schnupfen', name: 'Woher der Schnupfen kommt', kurz: 'Was Viren in deiner Nase anstellen', mehr: ['erkaeltung-schnupfen', 'nasennebenhoehlenentzuendung', 'heuschnupfen'], schritte: [
    ['Die Viren kommen herein', 'Hustet oder niest jemand, fliegen winzige Tröpfchen mit Viren durch die Luft. Oder du fasst eine Türklinke an und danach deine Nase. Kälte allein macht keinen Schnupfen, es braucht immer ein Virus.'],
    ['Das Virus kapert eine Zelle', 'In der Nase tragen die Zellen feine Flimmerhärchen, die Schleim abtransportieren. Das Virus dringt in eine Zelle ein und lässt sich dort vervielfältigen. Die neuen Viren befallen die Nachbarzellen.'],
    ['Deine Abwehr greift an', 'Abwehrzellen (hell) strömen herbei. Die Schleimhaut schwillt an und bildet viel Schleim. Die verstopfte, laufende Nase macht also vor allem deine eigene Abwehr.'],
    ['Druck in Stirn und Wangen', 'Schwillt auch der Ausgang der Nebenhöhlen zu, staut sich dort der Schleim. Das drückt, besonders beim Bücken. Gelber oder grüner Schleim heißt noch nicht, dass du ein Antibiotikum brauchst.'],
    ['Hals und Husten', 'Auch der Rachen und die Atemwege werden gereizt. Der Husten befördert Schleim heraus. Er bleibt oft länger als der Schnupfen, bei Erwachsenen im Schnitt rund 18 Tage.'],
    ['Es heilt von selbst', 'Meist ist nach ein bis zwei Wochen alles vorbei. Antibiotika wirken nur gegen Bakterien, nicht gegen diese Viren. Abschwellendes Nasenspray hilft, aber höchstens eine Woche nehmen. Bei Atemnot oder hohem Fieber zum Arzt.'],
    ['So beugst du vor', 'Wasch die Hände 20 bis 30 Sekunden mit Seife und fass dir möglichst wenig ins Gesicht. Lüfte mehrmals am Tag. Eine Impfung gegen einfache Erkältungen gibt es nicht. Vitamin C verkürzt sie höchstens ein wenig.']] },
  { id: 'arthrose', name: 'Was bei Arthrose im Knie passiert', kurz: 'Und warum Bewegung besser ist als Schonen', mehr: ['kniearthrose', 'hueftarthrose', 'schulterarthrose', 'fingerarthrose', 'meniskusriss'], schritte: [
    ['Ein gesundes Knie', 'Glatter Knorpel (hellblau) überzieht die Knochen. Dazwischen liegen die Menisken und etwas Gelenkflüssigkeit. So gleitet das Gelenk fast ohne Reibung.'],
    ['Knorpel lebt von Bewegung', 'Knorpel hat keine Blutgefäße. Beim Gehen wird er gedrückt und wieder entlastet, wie ein Schwamm. Dabei nimmt er Nährstoffe aus der Gelenkflüssigkeit auf.'],
    ['Der Knorpel wird rau', 'Mit den Jahren kann er dünner und rissig werden. Das Risiko steigt mit dem Alter, durch starkes Übergewicht, frühere Verletzungen und häufiges schweres Heben im Knien.'],
    ['Der Spalt wird enger', 'Der Schutz zwischen den Knochen schwindet. Typisch sind Schmerzen beim Anlaufen und unter Belastung und ein steifes Gefühl nach dem Sitzen.'],
    ['Der Knochen baut um', 'Unter dem Knorpel wird der Knochen dichter. Am Rand wachsen kleine Zacken. Das Gelenk versucht, sich zu reparieren, wird dadurch aber unbeweglicher.'],
    ['Manchmal entzündet es sich', 'Dann schwillt das Knie an und fühlt sich warm an, weil sich mehr Flüssigkeit bildet. Ist es heiß, stark geschwollen oder hast du Fieber, geh sofort zum Arzt.'],
    ['Was wirklich hilft', 'Kräftige Muskeln entlasten das Gelenk. Gut sind zwei- bis dreimal Training pro Woche und bei Übergewicht abnehmen. Schon gut 5 Prozent weniger Gewicht kann helfen. Ein Medikament, das den Knorpel zurückbringt, gibt es bisher nicht.']] }
];
