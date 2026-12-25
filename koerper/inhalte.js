// Feste Inhalte: Bereiche, Zonen, Rundgänge, Lektion
export const BEREICHE = { kopf: 'Kopf und Gesicht', hals: 'Hals und Nacken', arm: 'Schulter und Arm', hand: 'Hand', herz: 'Herz und Adern', lunge: 'Lunge und Brustkorb', bauch: 'Bauch', nieren: 'Nieren und Becken', ruecken: 'Rücken', bein: 'Hüfte und Bein', knie: 'Knie', fuss: 'Fuß und Knöchel', haut: 'Haut', ganz: 'Ganzer Körper' };
// Zone: Name, 3D-Teil, Punkte auf der Haut (Mann; x gespiegelt)
export const ZONEN = {
  kopf: ['Kopf', 'hirn', [[0, 1.7, .03], [.07, 1.66, 0], [0, 1.64, -.08]]], gesicht: ['Gesicht', 'trigeminus', [[.045, 1.555, .11]]], auge: ['Augen', 'auge', [[.033, 1.59, .13]]], ohr: ['Ohren', 'ohr', [[.08, 1.58, .02]]], nase: ['Nase', 'nase', [[0, 1.565, .16]]], kiefer: ['Mund, Zähne und Kiefer', 'kiefer', [[.05, 1.515, .08], [0, 1.52, .14]]],
  hals: ['Hals', 'rachen', [[0, 1.47, .035], [0, 1.45, .08], [.045, 1.46, .05]]], nacken: ['Nacken', 'nackenmuskeln', [[0, 1.5, -.06], [.06, 1.44, -.04]]], schulter: ['Schulter', 'manschette', [[.16, 1.41, .02], [.21, 1.36, .03], [.12, 1.37, -.07]]], oberarm: ['Oberarm', 'bizeps', [[.22, 1.23, .02]]], ellenbogen: ['Ellenbogen', 'ellenbogen', [[.235, 1.1, .02]]], unterarm: ['Unterarm', 'unterarmmuskeln', [[.26, .99, .04]]], handgelenk: ['Handgelenk', 'handwurzel', [[.285, .885, .08]]], hand: ['Hand und Finger', 'hand', [[.31, .79, .1]]],
  herz: ['Herz', 'herz', [[.03, 1.29, .15]]], lunge: ['Lunge und Brustkorb', 'lunge', [[-.09, 1.3, .14], [.11, 1.24, .12]]], bauch: ['Bauch', 'darm', [[0, 1.1, .15], [.09, 1.08, .12], [0, 1.0, .15]]], becken: ['Becken und Unterleib', 'blase', [[0, .9, .14]]], nieren: ['Nieren', 'nieren', [[.07, 1.11, -.05]]], 'ruecken-oben': ['Oberer Rücken', 'bws', [[0, 1.3, -.08], [.08, 1.22, -.07]]], 'ruecken-unten': ['Unterer Rücken', 'lws', [[0, 1.03, -.05]]],
  gesaess: ['Gesäß', 'piriformis', [[.08, .9, -.08]]], huefte: ['Hüfte und Leiste', 'hueftgelenk', [[.16, .92, .03], [.09, .88, .12]]], oberschenkel: ['Oberschenkel', 'quadrizeps', [[.1, .7, .1], [.1, .7, -.05]]], knie: ['Knie', 'knie', [[.09, .44, .1], [.09, .45, -.02]]], unterschenkel: ['Schienbein', 'schienbein', [[.1, .28, .08]]], wade: ['Wade', 'wade', [[.09, .3, -.04]]], achillessehne: ['Achillessehne', 'achilles', [[.09, .115, -.04]]], knoechel: ['Knöchel', 'sprunggelenk', [[.13, .08, .02], [.06, .08, .03]]], ferse: ['Ferse', 'fersenbein', [[.09, .025, -.03]]], fuss: ['Fuß und Zehen', 'fuss', [[.11, .04, .12]]],
  adern: ['Adern und Kreislauf', 'schlagadern', []], haut: ['Haut', null, []], ganz: ['Ganzer Körper', null, []] };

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

export const LEKTION = { id: 'adern', name: 'Warum Adern verstopfen', schritte: [
  ['Eine gesunde Schlagader', 'Innen ist die Ader glatt wie Seide. Eine hauchdünne Zellschicht kleidet sie aus. Das Blut strömt ungestört, und die Wand gibt bei jedem Herzschlag etwas nach.'],
  ['Die Innenhaut wird undicht', 'Hoher Blutdruck, Rauchen, hoher Blutzucker und viel LDL-Cholesterin schaden der Innenhaut über Jahre. LDL-Teilchen (gelb) dringen in die Wand ein und bleiben dort hängen.'],
  ['Die Abwehr greift ein', 'Fresszellen (hell) wandern in die Wand und nehmen das Fett auf. Sie werden zu Schaumzellen. Es entsteht ein Fettstreifen. Davon spürst du nichts.'],
  ['Die Plaque wächst und verkalkt', 'Aus dem Fettstreifen wird ein Polster mit einer Kappe aus Bindegewebe. Mit der Zeit lagert der Körper Kalk ein (weiß). Der Kalk kommt nicht aus der Milch auf deinem Teller, er ist Teil der Entzündung in der Wand.'],
  ['Die Kappe reißt', 'Gefährlich ist oft nicht die Enge, sondern der Riss. An der offenen Stelle bildet sich in Minuten ein Blutgerinnsel. Verschließt es ein Herzkranzgefäß, ist das ein Herzinfarkt, im Gehirn ein Schlaganfall. Dann sofort 112 anrufen.'],
  ['Kann man die Ader wieder frei bekommen?', 'Ganz frei wird sie nicht. Sinkt das LDL deutlich, können weiche Anteile schrumpfen, und die Kappe wird fester. Am besten belegt ist das für Medikamente. Fester Kalk löst sich nach heutigem Wissen durch Ernährung nicht auf.'],
  ['Was du selbst tun kannst', 'Nicht rauchen, Blutdruck kennen, viel bewegen. Viel Gemüse, Hülsenfrüchte, Vollkorn, Nüsse und Pflanzenöl, wenig Wurst, fettes Fleisch und Butter. Das schützt die Adern, die noch gesund sind, und bremst die kranken.']] };
