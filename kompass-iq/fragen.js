// Kompass IQ – Fragen-Sammlung. Eine Zeile = eine Frage:
// Frage | richtige Antwort | falsch | falsch | falsch | kurze Erklärung
// Neue Fragen einfach als neue Zeile anhängen.
const WISSEN = [
{id:"deutschland",name:"Deutschland",farbe:"gold",text:`
Wie viele Bundesländer hat Deutschland?|16|14|15|18|Davon sind drei Stadtstaaten: Berlin, Hamburg und Bremen.
Seit wann ist der 3. Oktober der Tag der Deutschen Einheit?|1990|1989|1949|1991|Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei.
Welches Bundesland hat die größte Fläche?|Bayern|Niedersachsen|Nordrhein-Westfalen|Baden-Württemberg|Bayern hat rund 70.500 km².
In welchem Bundesland leben die meisten Menschen?|Nordrhein-Westfalen|Bayern|Baden-Württemberg|Berlin|Dort leben rund 18 Millionen Menschen.
Wie heißt die Verfassung Deutschlands?|Grundgesetz|Bürgerliches Gesetzbuch|Bundesgesetz|Reichsverfassung|Es gilt seit dem 23. Mai 1949.
Wer war der erste Bundeskanzler?|Konrad Adenauer|Ludwig Erhard|Willy Brandt|Theodor Heuss|Adenauer regierte von 1949 bis 1963. Theodor Heuss war der erste Bundespräsident.
Wer wählt den Bundeskanzler?|Der Bundestag|Das Volk direkt|Der Bundesrat|Die Bundesversammlung|Die Bundesversammlung wählt dagegen den Bundespräsidenten.
Wie hoch ist die Zugspitze ungefähr?|2.962 m|1.962 m|3.798 m|4.808 m|Sie ist der höchste Berg Deutschlands.
Welcher Fluss fließt durch Köln?|Rhein|Main|Elbe|Weser|Der Kölner Dom steht nah am Rheinufer.
Wie heißt die Landeshauptstadt von Hessen?|Wiesbaden|Frankfurt am Main|Kassel|Darmstadt|Frankfurt ist die größte Stadt, aber nicht die Hauptstadt.
An wie viele Länder grenzt Deutschland?|9|7|8|10|Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien und Niederlande.
Welche ist die größte deutsche Insel?|Rügen|Sylt|Usedom|Fehmarn|Rügen liegt in der Ostsee.
Wann fiel die Berliner Mauer?|9. November 1989|3. Oktober 1990|17. Juni 1953|13. August 1961|Am 13. August 1961 begann ihr Bau.
Welche Farben hat die deutsche Flagge von oben nach unten?|Schwarz, Rot, Gold|Rot, Schwarz, Gold|Gold, Rot, Schwarz|Schwarz, Gold, Rot|So steht es in Artikel 22 des Grundgesetzes.
Wo hat das Bundesverfassungsgericht seinen Sitz?|Karlsruhe|Berlin|Leipzig|Bonn|In Leipzig sitzt das Bundesverwaltungsgericht.
Ab welchem Alter darf man bei der Bundestagswahl wählen?|18 Jahre|16 Jahre|17 Jahre|21 Jahre|Bei einigen Landtags- und Kommunalwahlen gilt schon 16.
Welche Stadt war vor Berlin Regierungssitz der Bundesrepublik?|Bonn|Frankfurt am Main|München|Hamburg|Der Umzug von Regierung und Bundestag nach Berlin war 1999.
Wie heißt der größte See, der ganz in Deutschland liegt?|Müritz|Bodensee|Chiemsee|Starnberger See|Der Bodensee ist größer, gehört aber auch zu Österreich und der Schweiz.
Aus welchem Gedicht stammt der Text der Nationalhymne?|Lied der Deutschen|Ode an die Freude|Die Wacht am Rhein|Der Mond ist aufgegangen|Von Hoffmann von Fallersleben, 1841. Gesungen wird die dritte Strophe.
Welche Stadt ist für ihr Holstentor bekannt?|Lübeck|Rostock|Kiel|Bremen|Das Holstentor war früher auf dem 50-DM-Schein abgebildet.`},
{id:"geografie",name:"Geografie",farbe:"blau",text:`
Wie heißt die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth|Canberra wurde als Kompromiss zwischen Sydney und Melbourne gebaut.
Welcher ist der höchste Berg der Erde über dem Meeresspiegel?|Mount Everest|K2|Kilimandscharo|Mont Blanc|Er ist rund 8.849 m hoch.
Welches Land hat die größte Fläche?|Russland|Kanada|China|USA|Rund 17 Millionen km².
Welches Land hat die meisten Einwohner?|Indien|China|USA|Indonesien|Indien hat China nach UN-Schätzung 2023 überholt.
Wie heißt die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Bursa|Ankara ist seit 1923 Hauptstadt.
Welcher ist der größte Ozean?|Pazifik|Atlantik|Indischer Ozean|Arktischer Ozean|Er bedeckt rund ein Drittel der Erdoberfläche.
Auf welchem Kontinent liegt Ägypten zum größten Teil?|Afrika|Asien|Europa|Südamerika|Die Halbinsel Sinai gehört zu Asien.
Wie heißt der kleinste Staat der Welt?|Vatikanstadt|Monaco|San Marino|Liechtenstein|Er ist weniger als einen halben Quadratkilometer groß.
Welche Meerenge trennt in Istanbul Europa und Asien?|Bosporus|Dardanellen|Straße von Gibraltar|Ärmelkanal|Er verbindet das Schwarze Meer mit dem Marmarameer.
Wie heißt die Hauptstadt von Kanada?|Ottawa|Toronto|Montreal|Vancouver|Toronto ist die größte Stadt.
In welchem Land steht Machu Picchu?|Peru|Bolivien|Mexiko|Chile|Die Inka-Stadt liegt auf rund 2.400 m Höhe.
Welche ist die größte Insel der Erde?|Grönland|Madagaskar|Borneo|Neuguinea|Australien zählt als Kontinent.
Welche ist die größte heiße Wüste der Erde?|Sahara|Gobi|Kalahari|Atacama|Rechnet man Kältewüsten mit, ist die Antarktis die größte Wüste.
Durch welche Hauptstädte fließt die Donau unter anderem?|Wien und Budapest|Prag und Warschau|Rom und Bern|Paris und Brüssel|Außerdem durch Bratislava und Belgrad.
Wie heißt die Hauptstadt der Schweiz (Bundesstadt)?|Bern|Zürich|Genf|Basel|Zürich ist die größte Stadt.
Welche zwei Länder teilen sich die Iberische Halbinsel hauptsächlich?|Spanien und Portugal|Italien und Malta|Norwegen und Schweden|Griechenland und Albanien|Auch Andorra und Gibraltar liegen dort.
Wie heißt der längste Fluss Europas?|Wolga|Donau|Rhein|Dnepr|Sie ist rund 3.500 km lang und mündet ins Kaspische Meer.
Welche Linie teilt die Erde in Nord- und Südhalbkugel?|Äquator|Nullmeridian|Wendekreis|Polarkreis|Er ist rund 40.075 km lang.
Welcher Kanal verbindet Mittelmeer und Rotes Meer?|Suezkanal|Panamakanal|Kanal von Korinth|Nord-Ostsee-Kanal|Er wurde 1869 eröffnet.
Wie heißt die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador|Brasília ist seit 1960 Hauptstadt.`},
{id:"geschichte",name:"Geschichte",farbe:"orange",text:`
Wann begann der Zweite Weltkrieg in Europa?|1939|1914|1933|1941|Am 1. September 1939 mit dem deutschen Überfall auf Polen.
Wie lange dauerte der Erste Weltkrieg?|1914 bis 1918|1912 bis 1916|1916 bis 1920|1939 bis 1945|Er endete mit dem Waffenstillstand am 11. November 1918.
In welchem Jahr begann die Französische Revolution?|1789|1689|1815|1848|Am 14. Juli 1789 wurde die Bastille gestürmt.
Wer gründete die Republik Türkei?|Mustafa Kemal Atatürk|Süleyman der Prächtige|Mehmed II.|İsmet İnönü|Die Republik wurde am 29. Oktober 1923 ausgerufen.
Wann eroberten die Osmanen Konstantinopel?|1453|1071|1517|1683|Unter Sultan Mehmed II.
Wer erreichte 1492 für Spanien Amerika?|Christoph Kolumbus|Vasco da Gama|Ferdinand Magellan|James Cook|Er suchte eigentlich den Seeweg nach Indien.
Wer entwickelte um 1450 in Europa den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Martin Luther|Leonardo da Vinci|Albrecht Dürer|Er stammte aus Mainz.
In welchem Jahr veröffentlichte Martin Luther seine 95 Thesen?|1517|1417|1555|1618|Damit begann die Reformation.
Wer war der erste Mensch auf dem Mond?|Neil Armstrong|Buzz Aldrin|Juri Gagarin|Michael Collins|Am 21. Juli 1969 nach mitteleuropäischer Zeit, mit Apollo 11.
Wer war der erste Mensch im Weltall?|Juri Gagarin|Neil Armstrong|Alan Shepard|Walentina Tereschkowa|Am 12. April 1961. Tereschkowa war 1963 die erste Frau.
Wer war der erste Präsident der USA?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams|Er regierte von 1789 bis 1797.
Welches Volk baute die Pyramiden von Gizeh?|Die Ägypter|Die Römer|Die Azteken|Die Griechen|Die Cheops-Pyramide ist rund 4.500 Jahre alt.
Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?|Pompeji|Karthago|Troja|Sparta|Auch Herculaneum wurde zerstört.
Wie lange dauerte der Krieg von 1618 bis 1648, und wie heißt er?|30 Jahre, Dreißigjähriger Krieg|100 Jahre, Hundertjähriger Krieg|7 Jahre, Siebenjähriger Krieg|10 Jahre, Bauernkrieg|Er endete mit dem Westfälischen Frieden.
Wo wurde Napoleon 1815 endgültig besiegt?|Waterloo|Austerlitz|Leipzig|Verdun|Waterloo liegt im heutigen Belgien.
Wer kämpfte in Südafrika gegen die Apartheid und wurde 1994 Präsident?|Nelson Mandela|Kofi Annan|Desmond Tutu|Martin Luther King|Er saß zuvor 27 Jahre im Gefängnis.
In welchem Jahr sank die Titanic?|1912|1905|1918|1923|Sie sank auf ihrer ersten Fahrt nach einem Zusammenstoß mit einem Eisberg.
Welcher römische Feldherr wurde 44 v. Chr. ermordet?|Julius Caesar|Augustus|Nero|Mark Aurel|An den Iden des März, dem 15. März.
In welchem Land begann die Industrialisierung?|Großbritannien|Deutschland|USA|Frankreich|In der zweiten Hälfte des 18. Jahrhunderts.
Welches Reaktorunglück geschah am 26. April 1986?|Tschernobyl|Fukushima|Three Mile Island|Sellafield|Tschernobyl liegt in der Ukraine. Fukushima war 2011.`},
{id:"natur",name:"Natur und Tiere",farbe:"gruen",text:`
Welches ist das größte Tier der Erde?|Blauwal|Afrikanischer Elefant|Walhai|Pottwal|Er wird bis über 30 m lang.
Welches Landtier läuft auf kurzer Strecke am schnellsten?|Gepard|Löwe|Windhund|Antilope|Er erreicht rund 100 km/h.
Wie viele Beine hat eine Spinne?|8|6|10|12|Insekten haben 6 Beine, Spinnen sind keine Insekten.
Welches Gas nehmen Pflanzen bei der Photosynthese auf?|Kohlendioxid|Sauerstoff|Stickstoff|Wasserstoff|Dabei geben sie Sauerstoff ab.
Zu welcher Tiergruppe gehört der Delfin?|Säugetiere|Fische|Amphibien|Reptilien|Delfine atmen Luft und säugen ihre Jungen.
Welcher ist der größte lebende Vogel?|Strauß|Emu|Albatros|Andenkondor|Der Wanderalbatros hat dafür die größte Flügelspannweite.
Wie nennt man Tiere, die nur Pflanzen fressen?|Herbivoren|Karnivoren|Omnivoren|Insektivoren|Karnivoren fressen Fleisch, Omnivoren beides.
Wie viele Herzen hat ein Oktopus?|3|1|2|8|Zwei versorgen die Kiemen, eines den restlichen Körper.
Wie heißt das Junge vom Reh?|Kitz|Kalb|Frischling|Welpe|Ein Frischling ist ein junges Wildschwein.
Welcher Baum trägt Eicheln?|Eiche|Buche|Ahorn|Kastanie|Die Früchte der Buche heißen Bucheckern.
Was stellen Bienen aus Nektar her?|Honig|Pollen|Propolis|Seide|Bienenwachs bilden sie in eigenen Drüsen.
Welcher Bär lebt in der Arktis?|Eisbär|Braunbär|Panda|Malaienbär|Pinguine leben dagegen auf der Südhalbkugel.
Wie nennt man die Verwandlung der Raupe zum Schmetterling?|Metamorphose|Photosynthese|Mutation|Evolution|Dazwischen liegt das Puppenstadium.
Welches Säugetier kann aktiv fliegen?|Fledermaus|Flughörnchen|Gleitbeutler|Lemur|Flughörnchen gleiten nur.
Woraus besteht das Horn des Nashorns vor allem?|Keratin|Knochen|Elfenbein|Kalk|Aus demselben Stoff bestehen Haare und Fingernägel.
Welcher Baum verliert im Winter seine Nadeln?|Lärche|Fichte|Tanne|Kiefer|Sie ist der einzige heimische Nadelbaum, der das tut.
Wovon ernährt sich der Große Panda fast nur?|Bambus|Fisch|Eukalyptus|Honig|Eukalyptus frisst der Koala.
Wie heißt der größte tropische Regenwald?|Amazonas-Regenwald|Kongo-Regenwald|Daintree-Regenwald|Schwarzwald|Der größte Teil liegt in Brasilien.
Welches Tier ist ein Beuteltier?|Känguru|Biber|Igel|Waschbär|Auch Koala und Wombat sind Beuteltiere.
Woran kann man das Alter eines gefällten Baumes erkennen?|An den Jahresringen|An der Rindenfarbe|An der Blattzahl|An der Wurzeltiefe|In unserem Klima kommt pro Jahr ein Ring dazu.`},
{id:"koerper",name:"Mensch und Körper",farbe:"rot",text:`
Welches ist das größte Organ des Menschen?|Haut|Leber|Lunge|Gehirn|Die Leber ist das größte innere Organ.
Wie viele Knochen hat ein erwachsener Mensch ungefähr?|206|106|306|406|Babys haben mehr, viele wachsen später zusammen.
Welches Organ pumpt das Blut durch den Körper?|Herz|Lunge|Niere|Milz|In Ruhe schlägt es etwa 60- bis 80-mal pro Minute.
Wie viele Zähne hat ein vollständiges Erwachsenengebiss?|32|28|30|36|Die vier Weisheitszähne sind mitgezählt.
Welches Vitamin bildet die Haut durch Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Vitamin B12|Es ist wichtig für die Knochen.
Welches Organ reinigt das Blut und bildet Urin?|Niere|Magen|Milz|Bauchspeicheldrüse|Die meisten Menschen haben zwei Nieren.
Wo wird Insulin gebildet?|Bauchspeicheldrüse|Leber|Schilddrüse|Niere|Insulin senkt den Blutzucker.
Wie hoch ist die normale Körpertemperatur ungefähr?|36,5 bis 37,4 °C|34 bis 35 °C|38 bis 39 °C|40 °C|Ab 38 °C spricht man von Fieber.
Welche Blutkörperchen transportieren Sauerstoff?|Rote Blutkörperchen|Weiße Blutkörperchen|Blutplättchen|Lymphzellen|Der rote Farbstoff heißt Hämoglobin.
Wo liegt der kleinste Knochen des Menschen?|Im Ohr|In der Nase|Im kleinen Finger|Im Fuß|Es ist der Steigbügel im Mittelohr, rund 3 mm groß.
Wie heißt der längste Knochen?|Oberschenkelknochen|Schienbein|Oberarmknochen|Wirbelsäule|Die Wirbelsäule besteht aus vielen einzelnen Knochen.
Welche europaweite Notrufnummer gilt für Feuerwehr und Rettungsdienst?|112|110|911|116 117|In Deutschland erreicht man die Polizei unter 110.
Welche Aufgabe haben weiße Blutkörperchen?|Krankheitserreger abwehren|Sauerstoff transportieren|Nahrung verdauen|Knochen aufbauen|Sie gehören zum Immunsystem.
Wie viele Kammern hat das menschliche Herz, Vorhöfe mitgezählt?|4|2|3|6|Zwei Vorhöfe und zwei Hauptkammern.
Welcher Mangel führte bei Seefahrern zu Skorbut?|Vitamin C|Vitamin D|Eisen|Kalzium|Zitrusfrüchte halfen dagegen.
Wie viele Chromosomen hat eine normale Körperzelle des Menschen?|46|23|44|48|Es sind 23 Paare.
Welcher Teil des Auges regelt, wie viel Licht hineinkommt?|Iris|Netzhaut|Glaskörper|Sehnerv|Die Iris macht die Pupille größer oder kleiner.
Welche Blutgruppe gilt als Universalspender für rote Blutkörperchen?|0 negativ|AB positiv|A positiv|B negativ|AB positiv kann dagegen rote Blutkörperchen von allen empfangen.
Wo findet der größte Teil der Nährstoffaufnahme statt?|Dünndarm|Magen|Dickdarm|Speiseröhre|Der Dünndarm ist mehrere Meter lang.
Welches Hormon wird bei Schreck und Stress schnell ausgeschüttet?|Adrenalin|Insulin|Melatonin|Östrogen|Es lässt das Herz schneller schlagen.`},
{id:"technik",name:"Wissenschaft und Technik",farbe:"blau",text:`
Was ist die chemische Formel von Wasser?|H₂O|CO₂|O₂|NaCl|Zwei Wasserstoffatome und ein Sauerstoffatom.
Welches chemische Zeichen hat Gold?|Au|Ag|Go|Fe|Vom lateinischen „aurum“. Ag ist Silber.
Wie schnell ist Licht im Vakuum ungefähr?|300.000 km/s|30.000 km/s|3.000 km/s|1.235 km/h|1.235 km/h ist etwa die Schallgeschwindigkeit in Luft.
Welches Gas hat den größten Anteil an der Luft?|Stickstoff|Sauerstoff|Kohlendioxid|Argon|Rund 78 % Stickstoff und 21 % Sauerstoff.
In welcher Einheit misst man die elektrische Spannung?|Volt|Ampere|Watt|Ohm|Ampere misst den Strom, Watt die Leistung, Ohm den Widerstand.
Wer stellte die Relativitätstheorie auf?|Albert Einstein|Isaac Newton|Max Planck|Galileo Galilei|Bekannt ist die Formel E = mc².
Wer entdeckte die nach ihm benannten X-Strahlen?|Wilhelm Conrad Röntgen|Marie Curie|Robert Koch|Heinrich Hertz|1901 bekam er den ersten Nobelpreis für Physik.
Wer entdeckte das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Edward Jenner|1928, durch Zufall in einer verschimmelten Schale.
Wer reichte 1886 das Patent für ein Auto mit Benzinmotor ein?|Carl Benz|Henry Ford|Rudolf Diesel|Ferdinand Porsche|Bertha Benz machte 1888 die erste lange Fahrt damit.
Wie viele Bit hat ein Byte?|8|4|10|16|Mit 8 Bit lassen sich 256 Werte darstellen.
Was bedeutet die Abkürzung CPU?|Hauptprozessor eines Computers|Arbeitsspeicher|Grafikkarte|Festplatte|Englisch: central processing unit.
Welche Zahlen benutzt das Binärsystem?|0 und 1|1 und 2|0 bis 7|0 bis 9|Computer rechnen damit.
Welcher Stoff ist bei Zimmertemperatur ein flüssiges Metall?|Quecksilber|Blei|Zinn|Aluminium|Es wurde früher in Thermometern benutzt und ist giftig.
Bei wie viel Grad Celsius gefriert Wasser bei normalem Druck?|0 °C|−10 °C|4 °C|32 °C|32 °F sind ebenfalls 0 °C.
Welche Kraft lässt den Apfel vom Baum fallen?|Schwerkraft|Reibung|Magnetkraft|Fliehkraft|Sie wird auch Gravitation genannt.
Was misst ein Barometer?|Luftdruck|Temperatur|Luftfeuchtigkeit|Windstärke|Ein Hygrometer misst die Luftfeuchtigkeit.
Wer bekam Nobelpreise in Physik und in Chemie?|Marie Curie|Albert Einstein|Lise Meitner|Otto Hahn|Physik 1903, Chemie 1911.
Aus welchen Teilchen besteht ein Atomkern?|Protonen und Neutronen|Elektronen und Protonen|Nur Elektronen|Molekülen|Die Elektronen bilden die Hülle.
Was wandelt eine Solarzelle in Strom um?|Licht|Wind|Wärme aus der Erde|Wasser|Die Technik heißt Photovoltaik.
Welches Element ist das leichteste?|Wasserstoff|Helium|Sauerstoff|Lithium|Es steht im Periodensystem an Platz 1.`},
{id:"weltall",name:"Weltall",farbe:"lila",text:`
Wie viele Planeten hat unser Sonnensystem?|8|7|9|10|Pluto gilt seit 2006 als Zwergplanet.
Welcher ist der größte Planet im Sonnensystem?|Jupiter|Saturn|Neptun|Erde|Er ist im Durchmesser rund 11-mal so groß wie die Erde.
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde|Trotzdem ist die Venus heißer.
Welcher Planet wird Roter Planet genannt?|Mars|Jupiter|Venus|Merkur|Die Farbe kommt vom Eisenoxid, also Rost.
Wie lange braucht das Licht von der Sonne zur Erde ungefähr?|8 Minuten|8 Sekunden|8 Stunden|1 Tag|Der Abstand beträgt rund 150 Millionen km.
Was ist die Sonne?|Ein Stern|Ein Planet|Ein Mond|Ein Komet|Sie besteht vor allem aus Wasserstoff und Helium.
Wie heißt unsere Galaxie?|Milchstraße|Andromeda|Orion|Großer Wagen|Andromeda ist die nächste große Nachbargalaxie.
Wie lange braucht der Mond für einen Umlauf um die Erde ungefähr?|27 Tage|7 Tage|14 Tage|365 Tage|Von Vollmond zu Vollmond sind es rund 29,5 Tage.
Welcher Planet ist besonders für seine Ringe bekannt?|Saturn|Mars|Erde|Merkur|Die Ringe bestehen vor allem aus Eis und Gestein.
Was passiert bei einer Sonnenfinsternis?|Der Mond steht zwischen Sonne und Erde|Die Erde steht zwischen Sonne und Mond|Die Sonne geht aus|Der Mars verdeckt die Sonne|Steht die Erde dazwischen, ist es eine Mondfinsternis.
Welcher ist der heißeste Planet?|Venus|Merkur|Mars|Jupiter|Ihre dichte Atmosphäre hält die Wärme fest, rund 460 °C.
Wie heißt der Zwergplanet, der früher als neunter Planet zählte?|Pluto|Ceres|Eris|Titan|Er wurde 1930 entdeckt.
Was misst ein Lichtjahr?|Eine Entfernung|Eine Zeit|Eine Helligkeit|Eine Geschwindigkeit|Rund 9,5 Billionen Kilometer.
Welche Raumfahrtbehörde gehört zu den USA?|NASA|ESA|JAXA|Roskosmos|ESA ist die europäische Behörde.
Warum gibt es auf der Erde Jahreszeiten?|Weil die Erdachse geneigt ist|Weil die Sonne schwankt|Weil der Mond die Sonne verdeckt|Weil sich die Erde langsamer dreht|Die Neigung beträgt rund 23,5 Grad.
Wie heißt der fernste Planet von der Sonne?|Neptun|Uranus|Saturn|Jupiter|Er braucht rund 165 Jahre für einen Umlauf.
Was ist eine Sternschnuppe?|Ein verglühendes Staub- oder Gesteinsstück|Ein fallender Stern|Ein Satellit|Ein ferner Planet|Meist ist das Stück nur so groß wie ein Sandkorn.
Wodurch entstehen Ebbe und Flut hauptsächlich?|Durch die Anziehung des Mondes|Durch den Wind|Durch Erdbeben|Durch Flüsse|Auch die Sonne wirkt mit.
Wie heißt das Weltraumteleskop, das Ende 2021 startete?|James Webb|Hubble|Kepler|Gaia|Es beobachtet vor allem im Infrarot.
Welcher Planet liegt zwischen Venus und Mars?|Erde|Merkur|Jupiter|Saturn|Reihenfolge: Merkur, Venus, Erde, Mars.`},
{id:"kultur",name:"Kunst, Musik, Literatur",farbe:"lila",text:`
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Vincent van Gogh|Sie hängt im Louvre in Paris.
Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Heinrich Heine|Thomas Mann|Der erste Teil erschien 1808.
Wer schrieb „Romeo und Julia“?|William Shakespeare|Charles Dickens|Oscar Wilde|Molière|Das Stück spielt in Verona.
Wer malte die „Sternennacht“?|Vincent van Gogh|Claude Monet|Pablo Picasso|Paul Cézanne|Das Bild entstand 1889.
Welcher Komponist wurde fast taub und schrieb trotzdem die 9. Sinfonie?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Richard Wagner|Daraus stammt die Melodie der Europahymne.
In welcher Stadt wurde Mozart geboren?|Salzburg|Wien|München|Prag|Am 27. Januar 1756.
Wer schrieb „Die Verwandlung“?|Franz Kafka|Hermann Hesse|Bertolt Brecht|Stefan Zweig|Gregor Samsa wacht darin als Ungeziefer auf.
Wie viele Saiten hat eine normale Gitarre?|6|4|5|8|Eine normale Bassgitarre hat meist 4.
Wer sammelte „Hänsel und Gretel“ und andere Märchen?|Brüder Grimm|Hans Christian Andersen|Wilhelm Hauff|Wilhelm Busch|Der erste Band erschien 1812.
Wer malte „Guernica“?|Pablo Picasso|Salvador Dalí|Joan Miró|Henri Matisse|Es zeigt das Leid nach der Bombardierung der Stadt 1937.
Welches Instrument hat 88 Tasten?|Klavier|Akkordeon|Orgel|Cembalo|52 weiße und 36 schwarze Tasten.
Wer schrieb die Harry-Potter-Bücher?|J. K. Rowling|J. R. R. Tolkien|Cornelia Funke|Astrid Lindgren|Tolkien schrieb „Der Herr der Ringe“.
Wer erfand Pippi Langstrumpf?|Astrid Lindgren|Erich Kästner|Otfried Preußler|Enid Blyton|Die Autorin kam aus Schweden.
Wer bemalte die Decke der Sixtinischen Kapelle?|Michelangelo|Leonardo da Vinci|Botticelli|Tizian|Er arbeitete daran von 1508 bis 1512.
Wer schrieb „Emil und die Detektive“?|Erich Kästner|Michael Ende|Otfried Preußler|Karl May|Das Buch erschien 1929.
Wer schrieb „Im Westen nichts Neues“?|Erich Maria Remarque|Günter Grass|Heinrich Böll|Ernst Jünger|Der Roman handelt vom Ersten Weltkrieg.
Aus welchem Land kommt die Band ABBA?|Schweden|Norwegen|Dänemark|Niederlande|1974 gewann sie mit „Waterloo“ den Grand Prix.
In welchem Museum hängt die Mona Lisa?|Louvre|Prado|Uffizien|British Museum|Der Louvre steht in Paris.
Wie nennt man ein Gedicht mit 14 Zeilen?|Sonett|Ballade|Haiku|Ode|Ein Haiku hat nur drei Zeilen.
Wer schrieb „Der kleine Prinz“?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Albert Camus|Er war selbst Pilot.`},
{id:"wirtschaft",name:"Politik und Wirtschaft",farbe:"gold",text:`
Wie viele Mitgliedsstaaten hat die EU seit dem Brexit?|27|25|28|30|Großbritannien trat am 31. Januar 2020 aus.
Wo sitzt die Europäische Zentralbank?|Frankfurt am Main|Brüssel|Straßburg|Luxemburg|Sie steuert die Geldpolitik für den Euro.
Was bedeutet Inflation?|Das allgemeine Preisniveau steigt|Die Preise fallen|Die Löhne sinken|Die Steuern steigen|Man bekommt für dasselbe Geld weniger.
Was bedeutet die Abkürzung BIP?|Bruttoinlandsprodukt|Bundesinvestitionsplan|Börsenindexpreis|Bruttoimportpreis|Der Wert aller Waren und Dienstleistungen eines Landes in einem Jahr.
Wie viele Unternehmen sind im DAX?|40|30|50|100|Bis September 2021 waren es 30.
Was besitzt man mit einer Aktie?|Einen Anteil an einem Unternehmen|Einen Kredit an den Staat|Eine Versicherung|Ein Sparkonto|Wer Geld verleiht, kauft dagegen eine Anleihe.
Wie hoch ist der normale Mehrwertsteuersatz in Deutschland?|19 %|7 %|16 %|21 %|Ermäßigt sind es 7 %, zum Beispiel für viele Lebensmittel.
Was ist eine Dividende?|Gewinnanteil für Aktionäre|Gebühr der Bank|Steuer auf Aktien|Verlust an der Börse|Sie wird meist pro Aktie gezahlt.
Wo ist der Hauptsitz der Vereinten Nationen?|New York|Genf|Wien|Washington, D.C.|In Genf und Wien gibt es weitere Sitze.
Welche Länder sind ständige Mitglieder im UN-Sicherheitsrat?|USA, Russland, China, Frankreich, Großbritannien|USA, Deutschland, Japan, China, Indien|Alle G7-Länder|Alle EU-Länder|Sie haben ein Vetorecht.
Was heißt Gewaltenteilung?|Gesetzgebung, Regierung und Gerichte sind getrennt|Polizei und Armee sind getrennt|Bund und Länder sind getrennt|Kirche und Staat sind getrennt|Fachwörter: Legislative, Exekutive, Judikative.
Wann wurde der Euro als Bargeld eingeführt?|2002|1999|2000|2004|Als Buchgeld gab es ihn schon seit 1999.
Welche Währung hat die Schweiz?|Franken|Euro|Krone|Pfund|Die Schweiz ist kein EU-Mitglied.
Was sagen Angebot und Nachfrage: Was passiert meist bei knapper Ware und hoher Nachfrage?|Der Preis steigt|Der Preis fällt|Der Preis bleibt immer gleich|Die Ware wird kostenlos|Umgekehrt fällt der Preis bei Überangebot meist.
Wie oft wird der Deutsche Bundestag normalerweise gewählt?|Alle 4 Jahre|Alle 3 Jahre|Alle 5 Jahre|Alle 6 Jahre|Das Europaparlament wird alle 5 Jahre gewählt.
Was ist eine Bilanz?|Gegenüberstellung von Vermögen und Kapital|Liste aller Kunden|Werbeplan|Arbeitsvertrag|Die zwei Seiten heißen Aktiva und Passiva.
Was ist der Unterschied zwischen brutto und netto beim Gehalt?|Netto ist nach Abzügen|Brutto ist nach Abzügen|Es gibt keinen|Netto gilt nur für Selbstständige|Abgezogen werden Steuern und Sozialabgaben.
Wo tagt das Europäische Parlament hauptsächlich im Plenum?|Straßburg|Den Haag|Rom|Berlin|Weitere Sitzungen finden in Brüssel statt.
Wie heißt das Parlament von Großbritannien, das direkt gewählt wird?|Unterhaus|Oberhaus|Kongress|Knesset|Englisch: House of Commons.
Was regelt ein Tarifvertrag?|Löhne und Arbeitsbedingungen|Zollgebühren|Mieten|Handyverträge|Ihn schließen Gewerkschaften mit Arbeitgebern.`},
{id:"alltag",name:"Sport, Essen, Alltag",farbe:"gruen",text:`
Wie viele Spieler einer Fußballmannschaft stehen zu Beginn auf dem Feld?|11|10|9|12|Der Torwart ist mitgezählt.
Wie oft wurde Deutschland bis 2014 Fußball-Weltmeister der Männer?|4-mal|3-mal|2-mal|5-mal|1954, 1974, 1990 und 2014.
Wie lang ist ein Marathon?|42,195 km|40 km|45,5 km|21,1 km|21,1 km sind ein Halbmarathon.
In welchem Rhythmus finden Olympische Sommerspiele normalerweise statt?|Alle 4 Jahre|Alle 2 Jahre|Jedes Jahr|Alle 6 Jahre|Die Winterspiele liegen zwei Jahre versetzt.
Für wie viele bewohnte Kontinente stehen die Olympischen Ringe?|5|6|7|4|Nord- und Südamerika zählen dabei zusammen.
Wie viele Felder hat ein Schachbrett?|64|48|81|100|8 mal 8 Felder.
Welche Schachfigur darf andere Figuren überspringen?|Springer|Läufer|Turm|Dame|Er zieht in einer L-Form.
Welche Farbe entsteht aus Blau und Gelb beim Malen?|Grün|Orange|Violett|Braun|Rot und Gelb ergeben Orange.
Woraus wird klassischer Hummus gemacht?|Kichererbsen|Linsen|Auberginen|Weiße Bohnen|Dazu kommen Sesampaste, Zitrone und Knoblauch.
Aus welchem Land kommt Sushi in seiner heutigen Form?|Japan|China|Thailand|Südkorea|Roher Fisch ohne Reis heißt Sashimi.
Welches Gewürz gilt als das teuerste der Welt?|Safran|Vanille|Kardamom|Zimt|Es wird von Hand aus Krokusblüten geerntet.
Wie viele Tage hat ein Schaltjahr?|366|365|364|367|Der zusätzliche Tag ist der 29. Februar.
Wie viele Minuten hat ein Tag?|1.440|1.240|2.400|3.600|24 × 60. Eine Stunde hat 3.600 Sekunden.
Wie viele Seiten hat ein Würfel?|6|4|8|12|Er hat 12 Kanten und 8 Ecken.
Was ergeben zwei gegenüberliegende Seiten eines normalen Spielwürfels zusammen?|7|6|8|9|1 und 6, 2 und 5, 3 und 4.
Welche Zutat lässt Hefeteig aufgehen?|Hefe|Salz|Mehl|Öl|Die Hefe bildet Kohlendioxid-Bläschen.
Wie viele Karten hat ein Skatspiel?|32|36|52|55|Ein Pokerdeck hat 52 Karten ohne Joker.
Welche Himmelsrichtung zeigt die Sonne um den Mittag bei uns an?|Süden|Norden|Osten|Westen|Sie geht grob im Osten auf und im Westen unter.
Wie viel Kilogramm sind eine Tonne?|1.000|100|500|10.000|Ein Zentner sind 50 kg.
Bei welcher Sportart gibt es den Begriff „Ass“ beim Aufschlag?|Tennis|Basketball|Handball|Golf|Der Gegner berührt den Ball dabei nicht. Auch im Volleyball gibt es das Ass.`}
].map(k => ({...k, fragen: k.text.trim().split("\n").map(z => {
  const t = z.split("|"); return {f: t[0], r: t[1], x: t.slice(2, 5), e: t[5]};
})}));

// Feste Aufgaben für den IQ-Test: Stufe 1–3 | Frage | richtig | falsch ×3 | Erklärung
const lies = t => t.trim().split("\n").map(z => { const s = z.split("|"); return {stufe: +s[0], f: s[1], r: s[2], x: s.slice(3, 6), e: s[6]}; });
const SPRACHE = lies(`
1|Vogel verhält sich zu Nest wie Biene zu …|Bienenstock|Honig|Blume|Stachel|Gesucht ist der Ort, an dem das Tier wohnt.
1|Hand verhält sich zu Handschuh wie Fuß zu …|Socke|Zehe|Bein|Laufen|Das Kleidungsstück umhüllt den Körperteil.
1|Welches Wort passt nicht zu den anderen?|Karotte|Apfel|Birne|Kirsche|Die Karotte ist ein Gemüse, die anderen sind Obst.
1|Was ist das Gegenteil von „geizig“?|großzügig|sparsam|reich|gierig|Wer großzügig ist, gibt gern.
1|Welches Wort passt nicht zu den anderen?|Lampe|Stuhl|Hocker|Sessel|Auf den anderen kann man sitzen.
1|Auge verhält sich zu sehen wie Ohr zu …|hören|Musik|laut|Kopf|Gesucht ist die Fähigkeit des Organs.
1|Tag verhält sich zu Woche wie Monat zu …|Jahr|Stunde|Kalender|Januar|Das erste ist ein Teil des zweiten.
2|Thermometer verhält sich zu Temperatur wie Waage zu …|Gewicht|Kilogramm|Küche|Größe|Das Gerät misst die Größe. Kilogramm ist nur die Einheit.
2|Welches Wort passt nicht zu den anderen?|Geige|Trompete|Posaune|Tuba|Die Geige ist ein Streichinstrument, die anderen sind Blechbläser.
2|Kapitän verhält sich zu Schiff wie Dirigent zu …|Orchester|Taktstock|Konzert|Noten|Er leitet das Ganze.
2|Was bedeutet „ambivalent“?|zwiespältig|eindeutig|beidhändig|gleichgültig|Man hat gleichzeitig gegensätzliche Gefühle.
2|Welches Wort passt nicht zu den anderen?|Meter|Liter|Kubikmeter|Milliliter|Meter misst eine Länge, die anderen ein Volumen.
2|Mehl verhält sich zu Brot wie Trauben zu …|Wein|Rebe|Obst|Korken|Aus dem ersten wird das zweite hergestellt.
2|Was ist das Gegenteil von „flüchtig“ in „ein flüchtiger Blick“?|gründlich|schnell|gefangen|freundlich|Flüchtig heißt hier kurz und oberflächlich.
2|Durst verhält sich zu trinken wie Müdigkeit zu …|schlafen|Bett|gähnen|Nacht|Das zweite beseitigt das erste. Gähnen ist nur ein Zeichen.
3|Was bedeutet „obsolet“?|überholt|verpflichtend|sehr dünn|geheim|Etwas Obsoletes wird nicht mehr gebraucht. Verpflichtend heißt „obligat“.
3|Welches Wort passt nicht zu den anderen?|flüstern|gehen|rennen|schleichen|Die anderen sind Arten der Fortbewegung.
3|Insel verhält sich zu Wasser wie Oase zu …|Wüste|Palme|Kamel|Hitze|Das erste ist vollständig vom zweiten umgeben.
3|Was ist das Gegenteil von „konvex“ (nach außen gewölbt)?|konkav|komplex|konform|konstant|Konkav heißt nach innen gewölbt.
3|Archipel verhält sich zu Insel wie Sternbild zu …|Stern|Himmel|Planet|Nacht|Das erste ist eine Gruppe aus dem zweiten.
3|Was bedeutet „etwas revidieren“?|seine Meinung ändern und berichtigen|etwas wiederholen|etwas ablehnen|etwas verstecken|Vom lateinischen Wort für „wieder ansehen“.
3|Vorwort verhält sich zu Buch wie Ouvertüre zu …|Oper|Sänger|Bühne|Applaus|Das erste leitet das zweite ein.`);
const LOGIK = lies(`
1|Alle Rosen sind Blumen. Alle Blumen brauchen Wasser. Was folgt sicher?|Alle Rosen brauchen Wasser|Alle Blumen sind Rosen|Nur Rosen brauchen Wasser|Rosen brauchen kein Wasser|Rosen gehören zu den Blumen, also gilt es auch für sie.
1|Anna ist größer als Ben. Ben ist größer als Cem. Wer ist am kleinsten?|Cem|Ben|Anna|Nicht bestimmbar|Reihenfolge: Anna, Ben, Cem.
1|Heute ist Mittwoch. Welcher Tag ist in 10 Tagen?|Samstag|Freitag|Sonntag|Donnerstag|7 Tage später ist wieder Mittwoch, dann noch 3 Tage.
1|Ein Heft kostet 2 €, ein Stift 1,50 €. Was kosten 3 Hefte und 2 Stifte?|9 €|8 €|8,50 €|10 €|3 × 2 € + 2 × 1,50 € = 9 €.
1|Vorgestern war Montag. Welcher Tag ist morgen?|Donnerstag|Mittwoch|Freitag|Dienstag|Heute ist Mittwoch, morgen Donnerstag.
1|In einer Schublade liegen rote und blaue Socken durcheinander. Wie viele musst du im Dunkeln mindestens ziehen, um sicher ein gleichfarbiges Paar zu haben?|3|2|4|5|Bei zwei Farben muss sich spätestens die dritte Socke wiederholen.
2|Wenn es regnet, ist die Straße nass. Die Straße ist nicht nass. Was folgt sicher?|Es regnet nicht|Es regnet|Es hat gestern geregnet|Nichts folgt sicher|Bei Regen wäre die Straße nass.
2|Wenn es regnet, ist die Straße nass. Die Straße ist nass. Was folgt über den Regen?|Nichts folgt sicher|Es regnet|Es regnet nicht|Es wird bald regnen|Die Straße kann auch aus einem anderen Grund nass sein.
2|5 Maschinen brauchen 5 Minuten für 5 Teile. Wie lange brauchen 100 Maschinen für 100 Teile?|5 Minuten|100 Minuten|1 Minute|20 Minuten|Jede Maschine braucht 5 Minuten für ein Teil.
2|Ein Schläger und ein Ball kosten zusammen 1,10 €. Der Schläger kostet 1 € mehr als der Ball. Was kostet der Ball?|5 Cent|10 Cent|1 Cent|15 Cent|0,05 € + 1,05 € = 1,10 €.
2|Einige Lehrer sind Sportler. Alle Sportler sind fit. Was folgt sicher?|Einige Lehrer sind fit|Alle Lehrer sind fit|Alle Fitten sind Sportler|Kein Lehrer ist fit|Die Lehrer, die Sportler sind, sind fit.
2|Du überholst im Rennen die Person auf Platz 2. Auf welchem Platz bist du jetzt?|Platz 2|Platz 1|Platz 3|Nicht bestimmbar|Du nimmst den Platz der überholten Person ein.
2|Ein Preis steigt um 10 % und fällt dann um 10 %. Wie steht er zum Anfangspreis?|1 % niedriger|Gleich|1 % höher|10 % niedriger|100 → 110 → 99.
2|Vier Personen geben sich alle gegenseitig einmal die Hand. Wie viele Händedrücke sind das?|6|4|8|12|3 + 2 + 1 = 6.
3|Seerosen verdoppeln täglich ihre Fläche. Nach 48 Tagen ist der See voll. Wann war er halb voll?|Nach 47 Tagen|Nach 24 Tagen|Nach 46 Tagen|Nach 36 Tagen|Am Tag vor „voll“ war es genau die Hälfte.
3|Ein Vater ist 4-mal so alt wie sein Sohn. In 20 Jahren ist er doppelt so alt. Wie alt ist der Sohn heute?|10|5|12|15|Heute 10 und 40, in 20 Jahren 30 und 60.
3|A sagt: „B lügt.“ B sagt: „C lügt.“ C sagt: „A und B lügen beide.“ Jeder lügt immer oder sagt immer die Wahrheit. Wer sagt die Wahrheit?|Nur B|Nur A|Nur C|A und C|Sagt B die Wahrheit, lügen A und C, und alles passt. Jeder andere Fall führt zu einem Widerspruch.
3|Drei Kisten sind alle falsch beschriftet: „Äpfel“, „Birnen“, „Gemischt“. Aus welcher ziehst du eine Frucht, um alle richtig zuzuordnen?|Aus „Gemischt“|Aus „Äpfel“|Aus „Birnen“|Eine Frucht reicht nie|In „Gemischt“ ist nur eine Sorte. Die gezogene Frucht verrät sie, der Rest folgt daraus.
3|Eine Schnecke klettert tagsüber 3 m hoch und rutscht nachts 2 m ab. An welchem Tag erreicht sie den Rand eines 10 m tiefen Brunnens?|Am 8. Tag|Am 10. Tag|Am 7. Tag|Am 9. Tag|Nach 7 Tagen und Nächten ist sie auf 7 m. Am 8. Tag schafft sie die letzten 3 m.
3|Du hast 9 gleich aussehende Kugeln, eine ist schwerer. Wie oft musst du mit einer Balkenwaage mindestens wiegen, um sie sicher zu finden?|2-mal|3-mal|4-mal|8-mal|Erst 3 gegen 3, dann aus der richtigen Dreiergruppe 1 gegen 1.
3|Kein Künstler ist langweilig. Einige Menschen in der Stadt sind langweilig. Was folgt sicher?|Einige Menschen in der Stadt sind keine Künstler|Kein Mensch in der Stadt ist Künstler|Alle Künstler wohnen in der Stadt|Einige Künstler sind langweilig|Die Langweiligen in der Stadt können keine Künstler sein.
3|3 Personen streichen ein Haus in 6 Tagen. Wie viele Tage brauchen 2 Personen bei gleichem Tempo?|9|4|8|12|Das sind 18 Arbeitstage insgesamt, geteilt durch 2.`);
if (typeof module !== "undefined") module.exports = {WISSEN, SPRACHE, LOGIK};
