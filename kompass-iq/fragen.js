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
Welche Stadt ist für ihr Holstentor bekannt?|Lübeck|Rostock|Kiel|Bremen|Das Holstentor war früher auf dem 50-DM-Schein abgebildet.
Wie heißt die Landeshauptstadt von Niedersachsen?|Hannover|Braunschweig|Oldenburg|Göttingen|Hannover ist auch als Messestadt bekannt.
Wie heißt die Landeshauptstadt von Baden-Württemberg?|Stuttgart|Karlsruhe|Mannheim|Freiburg|Dort haben Mercedes-Benz und Porsche ihren Sitz.
Wie heißt die Landeshauptstadt von Brandenburg?|Potsdam|Cottbus|Berlin|Frankfurt (Oder)|Bekannt ist das Schloss Sanssouci.
Wie heißt die Landeshauptstadt von Mecklenburg-Vorpommern?|Schwerin|Rostock|Stralsund|Greifswald|Rostock ist größer, aber nicht die Hauptstadt.
Wie heißt die Landeshauptstadt von Thüringen?|Erfurt|Weimar|Jena|Gera|In Erfurt steht die bebaute Krämerbrücke.
Welches ist das kleinste Bundesland nach Fläche?|Bremen|Saarland|Hamburg|Berlin|Es besteht aus Bremen und Bremerhaven.
An welchem Fluss liegt Hamburg?|Elbe|Weser|Ems|Oder|Der Hamburger Hafen ist der größte Seehafen Deutschlands.
An welchem Fluss liegt München?|Isar|Donau|Inn|Lech|Die Isar mündet in die Donau.
In welcher Stadt steht das Brandenburger Tor von den deutschen Euro-Münzen?|Berlin|Potsdam|Dresden|Leipzig|Es ist auf den deutschen 10-, 20- und 50-Cent-Münzen.
In welcher Stadt steht die wieder aufgebaute Frauenkirche an der Elbe?|Dresden|Magdeburg|Hamburg|Meißen|Sie wurde 2005 neu geweiht.
Wer war der erste deutsche Reichskanzler?|Otto von Bismarck|Wilhelm I.|Paul von Hindenburg|Friedrich Ebert|Das Deutsche Reich wurde 1871 gegründet.
Welcher Kanzler machte 1970 den Kniefall in Warschau?|Willy Brandt|Helmut Schmidt|Helmut Kohl|Konrad Adenauer|1971 bekam er den Friedensnobelpreis.
Wer war während der Wiedervereinigung Bundeskanzler?|Helmut Kohl|Helmut Schmidt|Gerhard Schröder|Willy Brandt|Er regierte von 1982 bis 1998.
Wer war die erste Bundeskanzlerin?|Angela Merkel|Rita Süssmuth|Annemarie Renger|Ursula von der Leyen|Sie regierte von 2005 bis 2021.
Welche Prozenthürde gilt bei der Bundestagswahl für Parteien?|5 %|3 %|10 %|1 %|Es gibt Ausnahmen, zum Beispiel für nationale Minderheiten.
Wie lautet der erste Satz von Artikel 1 des Grundgesetzes?|Die Würde des Menschen ist unantastbar|Alle Menschen sind vor dem Gesetz gleich|Alle Staatsgewalt geht vom Volke aus|Jeder hat das Recht auf Leben|Der zweite Satz verpflichtet den Staat, sie zu achten und zu schützen.
Welche Autobahn ist die längste in Deutschland?|A7|A1|A3|A9|Sie ist über 960 km lang und führt von Dänemark bis Österreich.
In welchem Gebirge liegt der Brocken?|Harz|Schwarzwald|Erzgebirge|Rhön|Er ist 1.141 m hoch.
Welche Stadt ist für ihren Karneval und den Dom bekannt?|Köln|Hannover|Leipzig|Kiel|Der Dom ist rund 157 m hoch.
Was geschah am 17. Juni 1953 in der DDR?|Ein Volksaufstand|Der Mauerbau|Die Gründung der DDR|Der Mauerfall|Sowjetische Panzer schlugen ihn nieder.`},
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
Wie heißt die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo|Salvador|Brasília ist seit 1960 Hauptstadt.
Welcher Berg ist der höchste in Afrika?|Kilimandscharo|Mount Kenya|Atlas|Tafelberg|Er liegt in Tansania und ist rund 5.895 m hoch.
Welcher Berg ist der höchste der Alpen?|Mont Blanc|Matterhorn|Großglockner|Zugspitze|Er ist rund 4.806 m hoch.
Welcher ist der höchste Berg Südamerikas?|Aconcagua|Cotopaxi|Chimborazo|Huascarán|Er liegt in Argentinien und ist rund 6.961 m hoch.
Welcher See ist der tiefste der Erde?|Baikalsee|Kaspisches Meer|Tanganjikasee|Oberer See|Er liegt in Sibirien und ist über 1.600 m tief.
Wo ist die tiefste bekannte Stelle im Meer?|Marianengraben|Puerto-Rico-Graben|Tongagraben|Rotes Meer|Sie liegt fast 11.000 m tief im Pazifik.
Welches Meer liegt zwischen Europa und Afrika?|Mittelmeer|Schwarzes Meer|Ostsee|Rotes Meer|Bei Gibraltar ist es mit dem Atlantik verbunden.
Welcher Fluss fließt durch Paris?|Seine|Loire|Rhône|Themse|Die Themse fließt durch London.
Welcher Fluss fließt durch Rom?|Tiber|Po|Arno|Etsch|Der Po ist der längste Fluss Italiens.
Welche Wüste liegt in der Mongolei und China?|Gobi|Sahara|Namib|Negev|Im Winter wird es dort sehr kalt.
Welcher Staat liegt wie ein Stiefel im Mittelmeer?|Italien|Griechenland|Spanien|Kroatien|Sizilien liegt an der „Stiefelspitze“.
Zu welchem Land gehört Mallorca?|Spanien|Italien|Portugal|Griechenland|Die Insel gehört zu den Balearen.
Welcher Kontinent ist der kleinste?|Australien|Europa|Antarktika|Südamerika|Europa ist etwas größer.
Welcher Kontinent ist der größte?|Asien|Afrika|Nordamerika|Europa|Dort lebt mehr als die Hälfte aller Menschen.
Welches Gebirge trennt Spanien und Frankreich?|Pyrenäen|Alpen|Karpaten|Apennin|Dort liegt auch der Kleinstaat Andorra.
Welches Gebirge gilt als Grenze zwischen Europa und Asien?|Ural|Atlas|Altai|Himalaya|Er liegt in Russland und Kasachstan.
Wie heißt die Wasserstraße zwischen Atlantik und Pazifik in Mittelamerika?|Panamakanal|Suezkanal|Magellanstraße|Beringstraße|Er wurde 1914 eröffnet.
Welche Stadt liegt auf zwei Kontinenten?|Istanbul|Athen|Kairo|Moskau|Der Bosporus teilt die Stadt.
In welchem Land steht das Taj Mahal?|Indien|Pakistan|Iran|Thailand|Es steht in Agra und ist ein Grabmal.
Welche Insel gehört zu Italien?|Sardinien|Korsika|Kreta|Zypern|Korsika gehört zu Frankreich, Kreta zu Griechenland.
Zwischen welchen Ländern liegen die Niagarafälle?|USA und Kanada|USA und Mexiko|Brasilien und Argentinien|Sambia und Simbabwe|Zwischen Brasilien und Argentinien liegen die Iguazú-Fälle.`},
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
Wie heißt der Krieg von 1618 bis 1648?|Dreißigjähriger Krieg|Hundertjähriger Krieg|Siebenjähriger Krieg|Bauernkrieg|Er endete mit dem Westfälischen Frieden.
Wo wurde Napoleon 1815 endgültig besiegt?|Waterloo|Austerlitz|Leipzig|Verdun|Waterloo liegt im heutigen Belgien.
Wer kämpfte in Südafrika gegen die Apartheid und wurde 1994 Präsident?|Nelson Mandela|Kofi Annan|Desmond Tutu|Martin Luther King|Er saß zuvor 27 Jahre im Gefängnis.
In welchem Jahr sank die Titanic?|1912|1905|1918|1923|Sie sank auf ihrer ersten Fahrt nach einem Zusammenstoß mit einem Eisberg.
Welcher römische Feldherr wurde 44 v. Chr. ermordet?|Julius Caesar|Augustus|Nero|Mark Aurel|An den Iden des März, dem 15. März.
In welchem Land begann die Industrialisierung?|Großbritannien|Deutschland|USA|Frankreich|In der zweiten Hälfte des 18. Jahrhunderts.
Welches Reaktorunglück geschah am 26. April 1986?|Tschernobyl|Fukushima|Three Mile Island|Sellafield|Tschernobyl liegt in der Ukraine. Fukushima war 2011.
Wann endete der Zweite Weltkrieg in Europa?|8. Mai 1945|9. November 1945|1. September 1945|6. Juni 1944|In Asien endete er am 2. September 1945.
Was war der D-Day am 6. Juni 1944?|Landung der Alliierten in der Normandie|Kapitulation Deutschlands|Angriff auf Pearl Harbor|Schlacht um Stalingrad|Damit begann die Befreiung Westeuropas von der Küste Frankreichs aus.
Auf welche Stadt fiel die erste im Krieg eingesetzte Atombombe?|Hiroshima|Nagasaki|Tokio|Osaka|Am 6. August 1945. Nagasaki folgte am 9. August.
Welches Ereignis löste den Ersten Weltkrieg aus?|Das Attentat von Sarajevo|Der Überfall auf Polen|Die Russische Revolution|Der Untergang der Titanic|Am 28. Juni 1914 wurde Erzherzog Franz Ferdinand ermordet.
Wer führte 1917 die Bolschewiki in der Oktoberrevolution?|Lenin|Stalin|Gorbatschow|Chruschtschow|Stalin kam erst nach Lenins Tod an die Macht.
Wann wurden die USA unabhängig erklärt?|1776|1492|1812|1865|Am 4. Juli, dem heutigen Nationalfeiertag.
Welcher US-Präsident wurde 1963 in Dallas erschossen?|John F. Kennedy|Abraham Lincoln|Richard Nixon|Ronald Reagan|Lincoln wurde 1865 in Washington erschossen.
Welcher US-Präsident führte das Land im Bürgerkrieg von 1861 bis 1865?|Abraham Lincoln|George Washington|Theodore Roosevelt|Thomas Jefferson|In dieser Zeit wurde das Ende der Sklaverei durchgesetzt.
Wer kämpfte in Indien gewaltlos für die Unabhängigkeit?|Mahatma Gandhi|Jawaharlal Nehru|Dalai Lama|Subhas Chandra Bose|Indien wurde 1947 unabhängig.
Wer war der erste römische Kaiser?|Augustus|Julius Caesar|Nero|Konstantin|Caesar war Diktator, aber kein Kaiser.
Wie hieß das Reich von Karl dem Großen?|Frankenreich|Osmanisches Reich|Byzantinisches Reich|Persisches Reich|Er wurde im Jahr 800 in Rom zum Kaiser gekrönt.
Welche Krankheit hieß im Mittelalter „Schwarzer Tod“?|Pest|Cholera|Pocken|Typhus|Um 1350 starb rund ein Drittel der Menschen in Europa.
Welche Königin herrschte zuletzt über das alte Ägypten?|Kleopatra|Nofretete|Hatschepsut|Nefertari|Danach wurde Ägypten 30 v. Chr. römische Provinz.
Welches Volk baute Machu Picchu?|Inka|Maya|Azteken|Wikinger|Die Azteken lebten im heutigen Mexiko.
Wer umsegelte als Expeditionsleiter ab 1519 fast die ganze Welt?|Ferdinand Magellan|Christoph Kolumbus|Marco Polo|Vasco da Gama|Er starb 1521, sein Schiff Victoria kam 1522 zurück.
Wer fand als erster Europäer den Seeweg um Afrika nach Indien?|Vasco da Gama|Ferdinand Magellan|Christoph Kolumbus|James Cook|Er kam 1498 in Indien an.
Welche Regierungsform hatte Deutschland von 1919 bis 1933?|Republik|Kaiserreich|Königreich|Kirchenstaat|Sie heißt Weimarer Republik.
Wie lange bestand die Berliner Mauer ungefähr?|28 Jahre|18 Jahre|40 Jahre|10 Jahre|Von 1961 bis 1989.
Wann zerfiel die Sowjetunion?|1991|1989|1985|1999|Danach wurden 15 Staaten unabhängig.
Wie hieß die Handelsvereinigung norddeutscher Städte im Mittelalter?|Hanse|Zunft|Rheinbund|Zollverein|Lübeck galt als ihre „Königin“.`},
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
Woran kann man das Alter eines gefällten Baumes erkennen?|An den Jahresringen|An der Rindenfarbe|An der Blattzahl|An der Wurzeltiefe|In unserem Klima kommt pro Jahr ein Ring dazu.
Welches Tier ist das größte an Land?|Afrikanischer Elefant|Nashorn|Giraffe|Flusspferd|Bullen werden bis über 6 Tonnen schwer.
Welches ist das höchste Landtier?|Giraffe|Elefant|Strauß|Kamel|Sie wird bis über 5 m hoch.
Wie viele Beine haben Insekten?|6|8|4|10|Ihr Körper besteht aus Kopf, Brust und Hinterleib.
Welcher Vogel legt seine Eier in fremde Nester?|Kuckuck|Amsel|Specht|Storch|Die fremden Vögel ziehen das Küken auf.
Wie heißt ein weibliches Schwein, das Ferkel hat?|Sau|Eber|Bache|Stute|Der Eber ist das Männchen, die Bache das weibliche Wildschwein.
Wie heißt das männliche Pferd?|Hengst|Stute|Wallach|Fohlen|Ein Wallach ist ein kastriertes männliches Pferd.
Welches Tier hält Winterschlaf?|Igel|Reh|Fuchs|Hase|Auch Murmeltier und Siebenschläfer schlafen im Winter.
Welcher Vogel kann nicht fliegen?|Pinguin|Pelikan|Flamingo|Möwe|Dafür schwimmt und taucht er sehr gut.
Womit atmen Fische?|Kiemen|Lungen|Haut|Flossen|Die Kiemen nehmen Sauerstoff aus dem Wasser auf.
Zu welcher Gruppe gehören Frösche?|Amphibien|Reptilien|Säugetiere|Fische|Sie leben als Kaulquappe im Wasser, später auch an Land.
Welches Tier ist mit dem Menschen am nächsten verwandt?|Schimpanse|Gorilla|Orang-Utan|Pavian|Gleich nah ist der Bonobo.
Wie heißt der grüne Farbstoff der Blätter?|Chlorophyll|Hämoglobin|Karotin|Melanin|Er fängt das Licht für die Photosynthese ein.
Welche Pflanze fängt Insekten?|Venusfliegenfalle|Löwenzahn|Brennnessel|Efeu|So bekommt sie Nährstoffe, die im Boden fehlen.
Welcher Baum hat eine weiße Rinde?|Birke|Eiche|Buche|Linde|Der weiße Farbstoff heißt Betulin.
Wie heißt die Frucht der Buche?|Buchecker|Eichel|Hagebutte|Zapfen|Die Hagebutte wächst an Rosen.
Welcher Pilz ist trotz schöner roter Kappe giftig?|Fliegenpilz|Steinpilz|Pfifferling|Champignon|Am gefährlichsten ist aber der Grüne Knollenblätterpilz.
Welches Tier baut Dämme?|Biber|Otter|Dachs|Bisamratte|So staut er das Wasser rund um seinen Bau.
Woraus schlüpft ein Schmetterling?|Puppe|Ei|Kokon einer Spinne|Knospe|Aus dem Ei schlüpft zuerst die Raupe.
Welches Tier kann seine Hautfarbe wechseln?|Chamäleon|Krokodil|Schildkröte|Igel|Es zeigt damit vor allem Stimmung und reagiert auf Temperatur.
Wie viele Höcker hat ein Dromedar?|1|2|3|Keinen|Das Trampeltier hat zwei Höcker. Beide sind Kamele.`},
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
Welches Hormon wird bei Schreck und Stress schnell ausgeschüttet?|Adrenalin|Insulin|Melatonin|Östrogen|Es lässt das Herz schneller schlagen.
Welches Organ steuert den ganzen Körper?|Gehirn|Herz|Leber|Lunge|Es wiegt bei Erwachsenen rund 1,3 bis 1,4 kg.
Wie viel Liter Blut hat ein Erwachsener ungefähr?|5 bis 6 Liter|1 bis 2 Liter|10 bis 12 Liter|15 Liter|Das sind rund 7 bis 8 % des Körpergewichts.
Welches Organ ist das größte innere Organ?|Leber|Lunge|Magen|Herz|Sie wiegt rund 1,5 kg und baut Gifte ab.
Wo beginnt die Verdauung?|Im Mund|Im Magen|Im Dünndarm|In der Speiseröhre|Schon der Speichel spaltet Stärke.
Wie heißt das Gelenk zwischen Ober- und Unterschenkel?|Knie|Hüfte|Knöchel|Ellenbogen|Davor liegt die Kniescheibe.
Wie nennt man den Fachbegriff für Zuckerkrankheit?|Diabetes mellitus|Anämie|Hypertonie|Arthrose|Typ 1 und Typ 2 sind die häufigsten Formen.
Was bedeutet „Hypertonie“?|Bluthochdruck|Unterzucker|Blutarmut|Fieber|Ab 140/90 mmHg in der Arztpraxis spricht man meist davon.
Was ist eine Anämie?|Blutarmut|Bluthochdruck|Knochenschwund|Entzündung|Oft fehlt dem Körper Eisen.
Welcher Mineralstoff ist besonders wichtig für Knochen und Zähne?|Kalzium|Jod|Zink|Chlor|Vitamin D hilft bei der Aufnahme.
Welcher Mineralstoff ist wichtig für die Schilddrüse?|Jod|Kalzium|Eisen|Kupfer|Deshalb gibt es Jodsalz.
Wie viele Rippenpaare haben die meisten Menschen?|12|10|14|8|Sie schützen Herz und Lunge.
Wo sitzt der Blinddarm meistens?|Rechts unten im Bauch|Links unten im Bauch|Rechts oben im Bauch|In der Mitte oben|Entzündet ist meist nur sein Wurmfortsatz.
Welche fünf Sinne sind die klassischen?|Sehen, Hören, Riechen, Schmecken, Tasten|Sehen, Hören, Denken, Fühlen, Laufen|Riechen, Schmecken, Atmen, Sprechen, Hören|Sehen, Tasten, Träumen, Hören, Fühlen|Dazu kommt zum Beispiel noch der Gleichgewichtssinn.
Wo sitzt das Gleichgewichtsorgan?|Im Innenohr|Im Kleinhirn|Im Auge|Im Rückenmark|Gerät es durcheinander, wird einem schwindelig.
Wie tief drückt man bei der Herzdruckmassage bei Erwachsenen?|5 bis 6 cm|1 bis 2 cm|8 bis 10 cm|3 cm|Mitte des Brustkorbs, 100- bis 120-mal pro Minute.
Welcher Muskel ist der wichtigste zum Atmen?|Zwerchfell|Bizeps|Bauchmuskel|Brustmuskel|Beim Schluckauf verkrampft es sich.
Welches Hormon macht uns abends müde?|Melatonin|Adrenalin|Insulin|Cortisol|Bei Dunkelheit bildet der Körper mehr davon.
Was sind Antibiotika?|Mittel gegen Bakterien|Mittel gegen Viren|Schmerzmittel|Vitamine|Gegen Grippe und Erkältungsviren helfen sie nicht.
Was sieht man bei Weitsichtigkeit schlecht?|Nahes|Fernes|Farben|Bewegtes|Kurzsichtige sehen Fernes unscharf.
Wie lange dauert eine Schwangerschaft ab der letzten Regel ungefähr?|40 Wochen|30 Wochen|36 Wochen|50 Wochen|Das sind rund 280 Tage.`},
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
Welches Element ist das leichteste?|Wasserstoff|Helium|Sauerstoff|Lithium|Es steht im Periodensystem an Platz 1.
Welches chemische Zeichen hat Eisen?|Fe|Ei|Es|Ir|Vom lateinischen „ferrum“.
Welches chemische Zeichen hat Silber?|Ag|Si|Au|Sb|Vom lateinischen „argentum“. Si ist Silizium.
Was ist die chemische Formel von Kochsalz?|NaCl|H₂O|CO₂|HCl|Es besteht aus Natrium und Chlor.
Woraus besteht ein Diamant?|Kohlenstoff|Silizium|Quarz|Kalzium|Auch Graphit besteht aus Kohlenstoff.
Bei wie viel Grad Celsius siedet Wasser auf Meereshöhe?|100 °C|90 °C|120 °C|80 °C|Auf hohen Bergen siedet es schon früher.
Welcher pH-Wert ist neutral?|7|0|14|5|Darunter ist es sauer, darüber basisch.
In welcher Einheit misst man die Frequenz?|Hertz|Newton|Joule|Pascal|1 Hertz ist eine Schwingung pro Sekunde.
In welcher Einheit misst man die Kraft?|Newton|Watt|Joule|Volt|Benannt nach Isaac Newton.
In welcher Einheit misst man die elektrische Leistung?|Watt|Volt|Ampere|Ohm|Spannung mal Stromstärke ergibt die Leistung.
Wie hoch ist die Netzspannung in einer normalen deutschen Steckdose?|230 Volt|110 Volt|400 Volt|12 Volt|Die Frequenz beträgt 50 Hertz.
Wie schnell ist Schall in Luft ungefähr?|343 m/s|34 m/s|3.430 m/s|300.000 km/s|Bei Blitz und Donner gilt: 3 Sekunden sind rund 1 km.
Was heißt absoluter Nullpunkt?|−273,15 °C|0 °C|−100 °C|−459 °C|Kälter geht es nicht. Er entspricht 0 Kelvin.
Welche drei Farben mischt ein Bildschirm?|Rot, Grün, Blau|Rot, Gelb, Blau|Cyan, Magenta, Gelb|Schwarz, Weiß, Grau|Drucker mischen Cyan, Magenta, Gelb und Schwarz.
Wer formulierte die Lehre der Evolution durch natürliche Auslese?|Charles Darwin|Gregor Mendel|Louis Pasteur|Alexander von Humboldt|Sein Hauptwerk erschien 1859.
Wer gilt als Begründer der Vererbungslehre?|Gregor Mendel|Charles Darwin|Robert Koch|James Watson|Er kreuzte im Klostergarten Erbsen.
Welche Form hat das DNA-Molekül?|Doppelhelix|Ring aus Gold|Würfel|Kugel|Sie sieht aus wie eine verdrehte Leiter.
Welcher Motor zündet ohne Zündkerze?|Dieselmotor|Ottomotor|Wankelmotor|Elektromotor|Der Kraftstoff entzündet sich durch die heiße, verdichtete Luft.
Welches Gas entsteht hauptsächlich beim Verbrennen von Kohle?|Kohlendioxid|Sauerstoff|Helium|Wasserstoff|Es verstärkt den Treibhauseffekt.
Mit welcher Skala wurde die Stärke von Erdbeben bekannt?|Richterskala|Beaufortskala|Celsiusskala|Fujitaskala|Die Beaufortskala misst Wind, die Fujitaskala Tornados.
Wie viel ist die Kreiszahl Pi gerundet?|3,14|2,72|1,62|4,13|Umfang geteilt durch Durchmesser eines Kreises.`},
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
Welcher Planet liegt zwischen Venus und Mars?|Erde|Merkur|Jupiter|Saturn|Reihenfolge: Merkur, Venus, Erde, Mars.
Welcher ist der kleinste Planet?|Merkur|Mars|Venus|Erde|Er ist sogar kleiner als der Jupitermond Ganymed.
Welche Planeten sind Gasriesen?|Jupiter und Saturn|Mars und Venus|Erde und Mars|Merkur und Venus|Uranus und Neptun nennt man auch Eisriesen.
Wie weit ist der Mond ungefähr entfernt?|384.000 km|38.000 km|3,8 Millionen km|150 Millionen km|Das Licht braucht gut 1 Sekunde.
Wie lange braucht die Erde für einen Umlauf um die Sonne?|Rund 365¼ Tage|24 Stunden|27 Tage|10 Jahre|Wegen des Vierteltags gibt es Schaltjahre.
Was verursacht Tag und Nacht?|Die Drehung der Erde um sich selbst|Der Umlauf um die Sonne|Der Mond|Die Wolken|Eine Drehung dauert rund 24 Stunden.
Wie viele Menschen betraten bisher bei den Apollo-Missionen den Mond?|12|2|6|24|Von 1969 bis 1972, in sechs Landungen.
Wie hieß die Landefähre von Apollo 11?|Eagle|Columbia|Challenger|Voyager|Daher der Satz: „The Eagle has landed.“
Wie hieß der erste künstliche Satellit?|Sputnik 1|Explorer 1|Apollo 1|Wostok 1|Die Sowjetunion startete ihn am 4. Oktober 1957.
Welches Tier umkreiste 1957 als erstes die Erde?|Die Hündin Laika|Der Affe Ham|Die Katze Félicette|Eine Schildkröte|Sie flog mit Sputnik 2 und überlebte den Flug nicht.
Wer war der erste Deutsche im Weltall?|Sigmund Jähn|Ulf Merbold|Alexander Gerst|Thomas Reiter|Er flog 1978 für die DDR.
Welcher deutsche Astronaut war Kommandant der ISS?|Alexander Gerst|Sigmund Jähn|Ulf Merbold|Matthias Maurer|Er übernahm das Kommando 2018.
Wie lange braucht die ISS für eine Runde um die Erde?|Rund 90 Minuten|Rund 24 Stunden|Rund 10 Stunden|Rund 10 Minuten|Sie fliegt in etwa 400 km Höhe.
Was ist ein Schwarzes Loch?|Ein Objekt, dem nicht einmal Licht entkommt|Ein leerer Bereich ohne Schwerkraft|Ein erloschener Mond|Ein dunkler Planet|Es kann entstehen, wenn ein sehr schwerer Stern zusammenfällt.
Wie alt ist das Universum ungefähr?|13,8 Milliarden Jahre|4,6 Milliarden Jahre|1 Million Jahre|100 Milliarden Jahre|Sonne und Erde sind rund 4,6 Milliarden Jahre alt.
Wie heißt die Theorie vom Anfang des Universums?|Urknall|Kernfusion|Evolution|Relativität|Seitdem dehnt sich das Universum aus.
Wie erzeugt die Sonne ihre Energie?|Durch Kernfusion|Durch Verbrennung von Kohle|Durch Kernspaltung|Durch Reibung|Wasserstoff verschmilzt zu Helium.
Welcher Stern steht fast genau über dem Nordpol?|Polarstern|Sirius|Beteigeuze|Wega|Mit ihm findet man nachts die Himmelsrichtung Norden.
Welcher Stern ist am Nachthimmel der hellste?|Sirius|Polarstern|Wega|Rigel|Er steht im Sternbild Großer Hund.
Woraus besteht der Schweif eines Kometen?|Aus Gas und Staub|Aus Feuer|Aus Metall|Aus Licht allein|Nahe der Sonne taut das Eis des Kometen auf.
Wo liegt der Asteroidengürtel?|Zwischen Mars und Jupiter|Zwischen Erde und Mond|Zwischen Venus und Erde|Hinter Neptun|Hinter Neptun liegt der Kuipergürtel.`},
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
Wer schrieb „Der kleine Prinz“?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Albert Camus|Er war selbst Pilot.
Wer schrieb „Die Räuber“ und „Wilhelm Tell“?|Friedrich Schiller|Johann Wolfgang von Goethe|Gotthold Ephraim Lessing|Heinrich von Kleist|Er dichtete auch die „Ode an die Freude“.
Wer schrieb „Nathan der Weise“?|Gotthold Ephraim Lessing|Friedrich Schiller|Bertolt Brecht|Georg Büchner|Darin steht die berühmte Ringparabel.
Wer schrieb „Buddenbrooks“?|Thomas Mann|Heinrich Mann|Theodor Fontane|Hermann Hesse|1929 bekam er dafür den Literaturnobelpreis.
Wer schrieb „Effi Briest“?|Theodor Fontane|Thomas Mann|Theodor Storm|Gottfried Keller|Der Roman erschien 1896 als Buch.
Wer schrieb „Die Blechtrommel“?|Günter Grass|Heinrich Böll|Siegfried Lenz|Max Frisch|Hauptfigur ist Oskar Matzerath.
Wer schrieb „Die unendliche Geschichte“ und „Momo“?|Michael Ende|Erich Kästner|Otfried Preußler|James Krüss|Er schrieb auch „Jim Knopf“.
Wer schrieb „Der Räuber Hotzenplotz“?|Otfried Preußler|Michael Ende|Janosch|Wilhelm Busch|Von ihm stammt auch „Krabat“.
Wer schrieb „Max und Moritz“?|Wilhelm Busch|Heinrich Hoffmann|Erich Kästner|Brüder Grimm|Heinrich Hoffmann schrieb den „Struwwelpeter“.
Wer schrieb „Die Dreigroschenoper“?|Bertolt Brecht|Max Frisch|Friedrich Dürrenmatt|Frank Wedekind|Die Musik ist von Kurt Weill.
Welcher Dichter erzählte der Sage nach von Odysseus?|Homer|Sophokles|Platon|Vergil|Das Werk heißt „Odyssee“.
Wer erfand den Detektiv Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Edgar Wallace|Agatha Christie erfand Hercule Poirot und Miss Marple.
Wer schrieb „1984“?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells|Daraus stammt der Satz „Big Brother is watching you“.
Wer komponierte „Die Zauberflöte“?|Wolfgang Amadeus Mozart|Ludwig van Beethoven|Joseph Haydn|Carl Maria von Weber|Sie wurde 1791 in Wien uraufgeführt.
Wer komponierte „Die vier Jahreszeiten“?|Antonio Vivaldi|Johann Sebastian Bach|Georg Friedrich Händel|Giuseppe Verdi|Vivaldi kam aus Venedig.
Wer komponierte den Walzer „An der schönen blauen Donau“?|Johann Strauss (Sohn)|Franz Schubert|Richard Strauss|Johannes Brahms|Er heißt auch „Walzerkönig“.
Welcher Maler ist für schmelzende Uhren bekannt?|Salvador Dalí|Pablo Picasso|René Magritte|Joan Miró|Das Bild heißt „Die Beständigkeit der Erinnerung“.
Wer malte „Der Schrei“?|Edvard Munch|Vincent van Gogh|Gustav Klimt|Paul Klee|Munch kam aus Norwegen.
Wer malte „Der Kuss“ mit viel Gold?|Gustav Klimt|Egon Schiele|Edvard Munch|Auguste Renoir|Das Bild hängt im Belvedere in Wien.
Wer ist bekannt für viele Bilder von Seerosen?|Claude Monet|Paul Cézanne|Edgar Degas|Henri Matisse|Er malte sie in seinem Garten in Giverny.
Aus welcher Stadt kamen die Beatles?|Liverpool|London|Manchester|Birmingham|In Hamburg spielten sie Anfang der 1960er in Clubs.`},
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
Was regelt ein Tarifvertrag?|Löhne und Arbeitsbedingungen|Zollgebühren|Mieten|Handyverträge|Ihn schließen Gewerkschaften mit Arbeitgebern.
Wer vertritt Deutschland als Staatsoberhaupt?|Der Bundespräsident|Der Bundeskanzler|Der Bundestagspräsident|Der Außenminister|Er unterschreibt auch die Gesetze.
Wie nennt man die Vertretung der Bundesländer beim Bund?|Bundesrat|Bundestag|Bundesversammlung|Landtag|Er wirkt bei vielen Gesetzen mit.
Was bedeutet Demokratie wörtlich?|Herrschaft des Volkes|Herrschaft der Reichen|Herrschaft eines Einzelnen|Herrschaft der Kirche|Das Wort kommt aus dem Griechischen.
Was ist eine Koalition?|Bündnis von Parteien zum Regieren|Eine Wahl|Ein Gesetz|Eine Steuer|Parteien schließen sie, um eine Mehrheit zu haben.
Was macht die Opposition?|Sie kontrolliert die Regierung|Sie leitet die Ministerien|Sie ernennt Richter allein|Sie druckt Geld|Dazu gehören die Parteien, die nicht regieren.
Wo hat die EU-Kommission ihren Hauptsitz?|Brüssel|Straßburg|Luxemburg|Den Haag|Sie schlägt neue EU-Gesetze vor.
Was ist die NATO?|Ein Verteidigungsbündnis|Eine Handelsbank|Eine Hilfsorganisation|Ein Sportverband|Sie wurde 1949 gegründet.
Was ist eine Hypothek?|Ein Pfandrecht an einer Immobilie|Eine Versicherung|Eine Steuer|Ein Sparbuch|Sie sichert meist einen Hauskredit ab.
Was ist ein ETF?|Ein börsengehandelter Fonds|Eine einzelne Aktie|Ein Girokonto|Eine Kreditkarte|Viele ETFs bilden einen Index wie den MSCI World nach.
Was ist eine Anleihe?|Ein Wertpapier, mit dem man Geld verleiht|Ein Anteil am Unternehmen|Eine Währung|Ein Mietvertrag|Dafür bekommt man meist Zinsen.
Wie nennt man einen Markt mit steigenden Kursen?|Bullenmarkt|Bärenmarkt|Flohmarkt|Schwarzmarkt|Bei fallenden Kursen spricht man vom Bärenmarkt.
Was bedeutet Diversifikation beim Anlegen?|Das Geld auf mehrere Anlagen verteilen|Alles in eine Aktie stecken|Jeden Tag handeln|Schulden aufnehmen|Verluste einer Anlage treffen einen so weniger stark.
Was ist ein Zinseszins?|Zinsen auf bereits erhaltene Zinsen|Eine Strafgebühr|Ein Zins für Banken|Eine Steuer auf Zinsen|Bei 7 % verdoppelt sich Geld in rund 10 Jahren.
Was ist Deflation?|Das Preisniveau sinkt über längere Zeit|Die Preise steigen stark|Die Währung wird abgeschafft|Die Löhne verdoppeln sich|Viele warten dann mit Käufen, das bremst die Wirtschaft.
Was ist ein Monopol?|Ein Markt mit nur einem Anbieter|Ein Markt mit vielen Anbietern|Ein Steuersatz|Ein Handelsschiff|Ohne Konkurrenz kann der Anbieter hohe Preise verlangen.
Welche Pflichtversicherung zahlt bei Arbeitslosigkeit?|Arbeitslosenversicherung|Krankenversicherung|Pflegeversicherung|Haftpflichtversicherung|Zur Sozialversicherung gehören fünf Zweige.
Was bedeutet die Abkürzung GmbH?|Gesellschaft mit beschränkter Haftung|Gemeinschaft mit besonderer Haftung|Gesellschaft mit besonderem Handel|Großbetrieb mit Haftung|Das Mindest-Stammkapital beträgt 25.000 €.
Was ist ein Import?|Einfuhr von Waren|Ausfuhr von Waren|Verkauf im Inland|Steuer auf Waren|Das Gegenteil heißt Export.
Welche Währung hat Großbritannien?|Pfund Sterling|Euro|Dollar|Krone|Ein Pfund hat 100 Pence.
Welche Währung hat Japan?|Yen|Yuan|Won|Baht|Der Yuan gehört zu China, der Won zu Korea.`},
{id:"alltag",name:"Sport und Alltag",farbe:"gruen",text:`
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
Bei welcher Sportart gibt es den Begriff „Ass“ beim Aufschlag?|Tennis|Basketball|Handball|Golf|Der Gegner berührt den Ball dabei nicht. Auch im Volleyball gibt es das Ass.
Wie lange dauert ein Fußballspiel ohne Nachspielzeit?|90 Minuten|80 Minuten|60 Minuten|100 Minuten|Zwei Halbzeiten zu je 45 Minuten.
Wie viele Spieler pro Mannschaft stehen beim Basketball auf dem Feld?|5|6|7|11|Ein Korb zählt 1, 2 oder 3 Punkte.
Wie viele Spieler pro Mannschaft stehen beim Handball auf dem Feld?|7|6|5|11|Sechs Feldspieler und ein Torwart.
Wie viele Spieler pro Mannschaft stehen beim Hallenvolleyball auf dem Feld?|6|5|7|2|Beim Beachvolleyball sind es zwei.
In welcher Sportart gewann Muhammad Ali?|Boxen|Ringen|Basketball|Leichtathletik|Er war dreimal Weltmeister im Schwergewicht.
In welcher Sportart war Steffi Graf Weltspitze?|Tennis|Schwimmen|Reiten|Fechten|1988 gewann sie den Golden Slam.
In welcher Sportart wurde Michael Schumacher siebenmal Weltmeister?|Formel 1|Rallye|Motorrad|Boxen|Fünf Titel holte er mit Ferrari.
Wo findet das Tennisturnier Wimbledon statt?|London|Paris|New York|Melbourne|Es wird auf Rasen gespielt.
Wie heißt das berühmteste Radrennen der Welt?|Tour de France|Giro d’Italia|Vuelta|Deutschland Tour|Der Führende trägt das Gelbe Trikot.
Wo fanden die ersten Olympischen Spiele der Neuzeit statt?|Athen|Paris|London|Olympia|Im Jahr 1896.
Welche Farbe hat der Gürtel für den ersten Meistergrad im Judo?|Schwarz|Weiß|Gelb|Blau|Anfänger tragen Weiß.
Was bedeutet das Verkehrsschild mit rotem Achteck?|Stopp|Vorfahrt|Parkverbot|Einbahnstraße|Man muss immer vollständig anhalten.
Wie schnell darf man in Deutschland innerorts normalerweise fahren?|50 km/h|30 km/h|60 km/h|70 km/h|Andere Schilder gehen vor.
Welche Richtgeschwindigkeit gilt auf deutschen Autobahnen?|130 km/h|120 km/h|100 km/h|150 km/h|Sie ist eine Empfehlung, wo kein Tempolimit gilt.
Wie viele Sekunden hat eine Stunde?|3.600|360|1.440|6.000|60 × 60.
Wie viele Stunden hat eine Woche?|168|144|148|172|7 × 24.
Wie viele Zentimeter hat ein Zoll ungefähr?|2,54|1,54|3,54|10|Bildschirme misst man in Zoll.
Wie viele Quadratmeter hat ein Hektar?|10.000|1.000|100|100.000|Das ist ein Quadrat von 100 m Seitenlänge.
Welche römische Zahl steht für 50?|L|C|D|X|C ist 100, D ist 500, X ist 10.
In welche Tonne gehört eine leere Batterie?|In keine, zur Sammelstelle|Restmüll|Gelbe Tonne|Biotonne|Geschäfte, die Batterien verkaufen, nehmen sie zurück.`},
{id:"hauptstaedte",name:"Länder und Hauptstädte",farbe:"blau",text:`
Wie heißt die Hauptstadt von Frankreich?|Paris|Lyon|Marseille|Nizza|Dort steht der Eiffelturm.
Wie heißt die Hauptstadt von Spanien?|Madrid|Barcelona|Sevilla|Valencia|Barcelona ist die Hauptstadt der Region Katalonien.
Wie heißt die Hauptstadt von Portugal?|Lissabon|Porto|Faro|Braga|Sie liegt an der Mündung des Tejo.
Wie heißt die Hauptstadt von Polen?|Warschau|Krakau|Danzig|Breslau|Krakau war früher Hauptstadt.
Wie heißt die Hauptstadt von Ungarn?|Budapest|Bukarest|Debrecen|Bratislava|Bukarest ist die Hauptstadt von Rumänien.
Wie heißt die Hauptstadt von Norwegen?|Oslo|Bergen|Stockholm|Trondheim|Stockholm gehört zu Schweden.
Wie heißt die Hauptstadt von Finnland?|Helsinki|Turku|Tallinn|Tampere|Tallinn ist die Hauptstadt von Estland.
Wie heißt die Hauptstadt von Dänemark?|Kopenhagen|Aarhus|Odense|Malmö|Dort sitzt die Kleine Meerjungfrau.
Wie heißt die Hauptstadt der Niederlande?|Amsterdam|Den Haag|Rotterdam|Utrecht|Die Regierung sitzt aber in Den Haag.
Wie heißt die Hauptstadt von Griechenland?|Athen|Thessaloniki|Sparta|Heraklion|Dort steht die Akropolis.
Wie heißt die Hauptstadt von Kroatien?|Zagreb|Split|Dubrovnik|Ljubljana|Ljubljana ist die Hauptstadt von Slowenien.
Wie heißt die Hauptstadt von Bulgarien?|Sofia|Warna|Plowdiw|Skopje|Skopje ist die Hauptstadt von Nordmazedonien.
Wie heißt die Hauptstadt der Ukraine?|Kiew|Odessa|Lwiw|Charkiw|Die Stadt liegt am Dnepr.
Wie heißt die Hauptstadt von Japan?|Tokio|Kyoto|Osaka|Hiroshima|Kyoto war früher Hauptstadt.
Wie heißt die Hauptstadt von China?|Peking|Shanghai|Hongkong|Kanton|Shanghai hat mehr Einwohner im Stadtgebiet.
Wie heißt die Hauptstadt der USA?|Washington, D.C.|New York|Los Angeles|Chicago|Dort steht das Weiße Haus.
Wie heißt die Hauptstadt von Argentinien?|Buenos Aires|Santiago|Montevideo|Córdoba|Santiago gehört zu Chile, Montevideo zu Uruguay.
Wie heißt die Hauptstadt von Ägypten?|Kairo|Alexandria|Luxor|Gizeh|Die Pyramiden stehen gleich nebenan in Gizeh.
Wie heißt die Hauptstadt von Marokko?|Rabat|Casablanca|Marrakesch|Fès|Casablanca ist die größte Stadt.
Wie heißt die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch|Queenstown|Auckland ist die größte Stadt.`},
{id:"erfinder",name:"Erfinder und Entdecker",farbe:"orange",text:`
Wer bekam 1880 ein Patent für eine alltagstaugliche Glühlampe?|Thomas Edison|Nikola Tesla|Alexander Graham Bell|Werner von Siemens|Auch Joseph Swan in England arbeitete daran.
Wer bekam 1876 das Patent für das Telefon?|Alexander Graham Bell|Thomas Edison|Guglielmo Marconi|Samuel Morse|Philipp Reis hatte schon 1861 ein Telefon vorgeführt.
Wem gelang 1903 der erste gesteuerte Motorflug?|Brüder Wright|Otto Lilienthal|Charles Lindbergh|Graf Zeppelin|Der erste Flug dauerte 12 Sekunden.
Wer machte ab 1891 erste erfolgreiche Gleitflüge?|Otto Lilienthal|Brüder Montgolfier|Hugo Junkers|Louis Blériot|Er stürzte 1896 ab und starb.
Wer erfand den Dieselmotor?|Rudolf Diesel|Nikolaus Otto|Carl Benz|Gottlieb Daimler|Nikolaus Otto entwickelte den Viertaktmotor.
Wer erfand das Dynamit?|Alfred Nobel|Marie Curie|Justus von Liebig|Fritz Haber|Mit seinem Vermögen wird der Nobelpreis bezahlt.
Wer entdeckte den Erreger der Tuberkulose?|Robert Koch|Louis Pasteur|Rudolf Virchow|Emil von Behring|Das war 1882.
Wer führte die Impfung gegen Pocken ein?|Edward Jenner|Alexander Fleming|Robert Koch|Jonas Salk|1796 nutzte er dafür Kuhpocken.
Wer baute in Deutschland 1941 den Computer Z3?|Konrad Zuse|Alan Turing|John von Neumann|Heinz Nixdorf|Er gilt als erster funktionsfähiger programmierbarer Rechner.
Wer entwickelte das World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Linus Torvalds|1989 am Forschungszentrum CERN bei Genf.
Wer beschrieb die Gesetze der Schwerkraft?|Isaac Newton|Albert Einstein|Johannes Kepler|Archimedes|Die Geschichte mit dem Apfel gehört zu ihm.
Wer stellte die Sonne in die Mitte des Planetensystems?|Nikolaus Kopernikus|Ptolemäus|Tycho Brahe|Aristoteles|Sein Hauptwerk erschien 1543.
Wer entdeckte 1610 vier große Monde des Jupiter?|Galileo Galilei|Johannes Kepler|Isaac Newton|Edmond Halley|Er benutzte dafür ein Fernrohr.
Welcher Forscher bereiste ab 1799 Südamerika?|Alexander von Humboldt|Charles Darwin|James Cook|Roald Amundsen|Nach ihm ist der Humboldtstrom benannt.
Wer erreichte 1911 als Erster den Südpol?|Roald Amundsen|Robert Scott|Ernest Shackleton|Fridtjof Nansen|Scott kam rund fünf Wochen später an.
Wer stand 1953 zuerst auf dem Mount Everest?|Edmund Hillary und Tenzing Norgay|Reinhold Messner und Peter Habeler|George Mallory und Andrew Irvine|Luis Trenker und Hermann Buhl|Messner und Habeler schafften es 1978 ohne Flaschensauerstoff.
Welcher Händler aus Venedig reiste im 13. Jahrhundert nach China?|Marco Polo|Amerigo Vespucci|Christoph Kolumbus|Giovanni Caboto|Sein Reisebericht machte ihn berühmt.
Nach wem ist Amerika benannt?|Amerigo Vespucci|Christoph Kolumbus|Ferdinand Magellan|Hernán Cortés|Er erkannte, dass es ein eigener Kontinent ist.
Wer erfand die Blindenschrift aus Punkten?|Louis Braille|Samuel Morse|Johannes Gutenberg|Helen Keller|Er erblindete selbst als Kind.
Wer veröffentlichte 1869 ein Periodensystem der Elemente?|Dmitri Mendelejew|Antoine Lavoisier|Niels Bohr|John Dalton|Er sagte sogar noch unbekannte Elemente voraus.`},
{id:"religion",name:"Religion und Feste",farbe:"lila",text:`
Welche Religion hat weltweit die meisten Anhänger?|Christentum|Islam|Hinduismus|Buddhismus|Der Islam steht an zweiter Stelle.
Wie heißt das heilige Buch des Islam?|Koran|Bibel|Thora|Veda|Er ist in 114 Suren eingeteilt.
Wie heißt das heilige Buch des Christentums?|Bibel|Koran|Talmud|Tripitaka|Sie besteht aus Altem und Neuem Testament.
Wie heißt das Gotteshaus im Judentum?|Synagoge|Moschee|Kirche|Pagode|Der Ruhetag heißt Schabbat.
Wie heißt das Gotteshaus im Islam?|Moschee|Synagoge|Tempel|Kapelle|Vom Minarett wird zum Gebet gerufen.
In welche Stadt führt die große Pilgerfahrt der Muslime?|Mekka|Medina|Jerusalem|Kairo|Die Pilgerfahrt heißt Haddsch.
Wie heißt der Fastenmonat im Islam?|Ramadan|Muharram|Radschab|Schawwal|Gefastet wird von der Morgendämmerung bis Sonnenuntergang.
Wie heißt das Fest am Ende des Ramadan?|Fest des Fastenbrechens|Opferfest|Lichterfest|Laubhüttenfest|Auf Türkisch heißt es auch Zuckerfest, „Şeker Bayramı“.
Was feiern Christen an Weihnachten?|Die Geburt Jesu|Die Auferstehung Jesu|Den Heiligen Geist|Die Taufe Jesu|In Deutschland feiert man am Abend des 24. Dezember.
Was feiern Christen an Ostern?|Die Auferstehung Jesu|Die Geburt Jesu|Die Himmelfahrt|Die Reformation|Es fällt auf den ersten Sonntag nach dem Frühlingsvollmond.
Woran denken Christen am Karfreitag?|An den Tod Jesu am Kreuz|An das letzte Abendmahl|An die Geburt Jesu|An Allerheiligen|Es ist der Freitag vor Ostern.
Wie viele Tage liegen Pfingsten und Ostersonntag auseinander?|49|40|30|60|Zählt man den Ostersonntag mit, ist es der 50. Tag.
Wie viele Gebote brachte Mose der Bibel nach vom Berg Sinai?|10|7|12|5|Sie gelten im Judentum und im Christentum.
Wer baute in der Bibel die Arche?|Noah|Abraham|David|Mose|Darin rettete er Tiere vor der Sintflut.
Wie viele Jünger bilden den engsten Kreis um Jesus?|12|10|7|13|Judas verriet ihn.
Wie heißt das jüdische Lichterfest?|Chanukka|Pessach|Purim|Jom Kippur|Es dauert acht Tage.
Aus welchem Land stammt der Hinduismus?|Indien|China|Japan|Ägypten|Auch der Buddhismus entstand dort.
Wie heißt das Oberhaupt der katholischen Kirche?|Papst|Patriarch|Imam|Rabbi|Er lebt im Vatikan.
Wann ist in Deutschland Nikolaustag?|6. Dezember|24. Dezember|11. November|1. Dezember|Der Heilige lebte in Myra in der heutigen Türkei.
Woran erinnert der Reformationstag am 31. Oktober?|An Luthers Thesen von 1517|An den Mauerfall|An alle Heiligen|An die Ernte|Allerheiligen ist einen Tag später.`},
{id:"essen",name:"Essen und Trinken",farbe:"gruen",text:`
Woraus wird Tofu gemacht?|Sojabohnen|Kichererbsen|Weizen|Reis|Er enthält viel pflanzliches Eiweiß.
Aus welchem Getreide wird klassische italienische Pasta gemacht?|Hartweizen|Roggen|Hafer|Gerste|Eine Zutat reicht: Hartweizengrieß und Wasser.
Aus welcher Stadt stammt die Pizza Margherita?|Neapel|Rom|Mailand|Venedig|Ihre Farben Rot, Weiß und Grün passen zur Flagge.
Welches Obst wird zu Rosinen getrocknet?|Weintrauben|Pflaumen|Aprikosen|Feigen|Aus Pflaumen werden Dörrpflaumen.
Welche Nuss steckt in klassischem Marzipan?|Mandel|Haselnuss|Walnuss|Erdnuss|Bekannt ist Marzipan aus Lübeck.
Zu welcher Pflanzengruppe gehört die Erdnuss?|Hülsenfrüchte|Nüsse|Getreide|Kerne von Steinobst|Sie ist mit Erbsen und Bohnen verwandt.
Aus welchen Bohnen wird Schokolade gemacht?|Kakaobohnen|Kaffeebohnen|Sojabohnen|Vanillebohnen|Die Elfenbeinküste erntet am meisten davon.
Aus welchem Land stammt der Feta?|Griechenland|Türkei|Italien|Frankreich|Der Name ist in der EU geschützt.
Aus welchem Land stammt der Gouda?|Niederlande|Schweiz|Frankreich|Dänemark|Er heißt nach einer Stadt.
Aus welchem Land stammt der Emmentaler?|Schweiz|Österreich|Niederlande|Italien|Seine Löcher entstehen durch Gasblasen beim Reifen.
Aus welchem Land kommt Paella?|Spanien|Portugal|Mexiko|Italien|Das Reisgericht stammt aus der Region Valencia.
Welche Zutat macht Guacamole grün?|Avocado|Gurke|Spinat|Erbsen|Der Dip stammt aus Mexiko.
Welche Zutat gibt Chili die Schärfe?|Capsaicin|Koffein|Vanillin|Piperin|Milch hilft besser dagegen als Wasser. Piperin steckt im Pfeffer.
Welcher Stoff macht Kaffee zum Wachmacher?|Koffein|Theobromin|Nikotin|Taurin|Tee enthält es auch.
Woraus wird Sauerkraut gemacht?|Weißkohl|Rotkohl|Wirsing|Kohlrabi|Milchsäurebakterien machen es haltbar.
Welche Zutaten erlaubte das bayerische Reinheitsgebot von 1516?|Gerste, Hopfen, Wasser|Weizen, Zucker, Wasser|Hopfen, Honig, Wasser|Malz, Reis, Wasser|Die Hefe wurde damals noch nicht genannt.
Welches Obst hat besonders viel Kalium und ist krumm?|Banane|Apfel|Birne|Kiwi|Botanisch ist sie eine Beere.
Was ist ein Dürüm?|Dünnes, gerolltes Fladenbrot mit Füllung|Eine Suppe|Ein Milchgetränk|Eine Süßspeise|Das türkische Wort bedeutet „Rolle“.
Welches Getränk besteht aus Joghurt, Wasser und Salz?|Ayran|Kefir|Raki|Lassi mit Mango|Es ist in der Türkei sehr beliebt.
Wer darf keinen Honig bekommen?|Babys unter einem Jahr|Menschen über 60|Schulkinder|Sportler|Er kann Bakterien enthalten, die für Babys gefährlich sind.`},
{id:"computer",name:"Computer und Internet",farbe:"rot",text:`
Wofür steht WWW?|World Wide Web|World Web Wide|Wide World Web|Web World Wide|Es ist nur ein Teil des Internets.
Was ist ein Browser?|Ein Programm zum Ansehen von Webseiten|Ein Virenschutz|Eine Suchmaschine|Ein Drucker|Beispiele: Chrome, Firefox, Safari und Edge.
Wer gründete Microsoft mit?|Bill Gates|Steve Jobs|Mark Zuckerberg|Jeff Bezos|1975 zusammen mit Paul Allen.
Wer gründete Apple mit?|Steve Jobs|Bill Gates|Elon Musk|Larry Page|1976 mit Steve Wozniak und Ronald Wayne.
Wer gründete Amazon?|Jeff Bezos|Elon Musk|Jack Ma|Bill Gates|1994, anfangs als Buchhändler.
Wer gründete Facebook mit?|Mark Zuckerberg|Jack Dorsey|Larry Page|Steve Wozniak|2004 an der Universität Harvard.
In welchem Jahr stellte Apple das erste iPhone vor?|2007|2005|2010|2001|Steve Jobs zeigte es im Januar.
Welche Firma entwickelt Android?|Google|Apple|Microsoft|Nokia|Grundlage ist der Linux-Kern.
Wofür steht RAM?|Arbeitsspeicher|Festplatte|Bildschirm|Netzwerk|Beim Ausschalten geht sein Inhalt verloren.
Wie viele Gigabyte sind ein Terabyte?|1.000|100|10.000|10|So rechnen Hersteller. Manche Programme rechnen mit 1.024.
Was ist Phishing?|Betrug mit gefälschten Nachrichten, um Daten zu stehlen|Ein Computerspiel|Ein Speicherformat|Eine Programmiersprache|Klicke nie auf Links in verdächtigen Mails.
Was ist Zwei-Faktor-Anmeldung?|Anmeldung mit Passwort und zweitem Nachweis|Anmeldung mit zwei Geräten gleichzeitig|Zwei gleiche Passwörter|Zwei Benutzernamen|Zum Beispiel mit einem Code aus einer App.
Was macht ein sicheres Passwort aus?|Es ist lang und wird nur einmal benutzt|Es ist der eigene Name|Es ist überall gleich|Es ist kurz und leicht|Ein Passwort-Manager merkt sich viele davon.
Was bedeutet Open Source?|Der Programmcode ist offen einsehbar|Das Programm ist immer kostenpflichtig|Das Programm braucht kein Internet|Das Programm ist veraltet|Bekannte Beispiele sind Linux und Firefox.
Was ist eine IP-Adresse?|Die Adresse eines Geräts im Netzwerk|Die Postadresse einer Firma|Ein Passwort|Eine E-Mail-Adresse|Darüber finden Daten ihren Weg.
Was macht ein Router?|Er verbindet das Heimnetz mit dem Internet|Er druckt Dokumente|Er speichert Fotos|Er lädt Handys|Meist stellt er auch das WLAN bereit.
Wofür steht KI?|Künstliche Intelligenz|Kabel-Internet|Kommunikations-Index|Konto-Information|Englisch: AI, artificial intelligence.
Welches Dateiformat ist ein Bildformat?|JPG|MP3|DOCX|ZIP|MP3 ist Ton, DOCX ein Textdokument, ZIP ein Archiv.
Mit welcher Tastenkombination kopiert man unter Windows?|Strg + C|Strg + V|Strg + X|Strg + Z|V fügt ein, X schneidet aus, Z macht rückgängig.
Was war Bitcoin, als er 2009 startete?|Die erste Kryptowährung|Eine Bank|Ein Bezahldienst von Google|Eine Aktie|Der Erfinder nennt sich Satoshi Nakamoto.`}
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
