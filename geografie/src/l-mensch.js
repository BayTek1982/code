/* Bereich 5: Mensch & Raum */
{id:'pyramide',area:'mensch',title:'Die Bevölkerungspyramide',short:'Wie alt sind die Menschen in einem Land?',
 steps:[
  {t:'Eine Bevölkerungspyramide zeigt, wie viele Menschen in jedem Alter in einem Land leben. Links stehen die Männer, rechts die Frauen.',d:8000},
  {t:'Unten stehen die Jüngsten, oben die Ältesten. Jeder Balken ist eine Altersgruppe von 5 Jahren. Je länger der Balken, desto mehr Menschen.',d:9000},
  {t:'Pyramidenform: viele Kinder, wenige alte Menschen. Die Bevölkerung wächst schnell – typisch für viele Länder in Afrika, zum Beispiel Niger.',d:9000},
  {t:'Glockenform: Junge und Mittelalte sind etwa gleich viele. Die Bevölkerung bleibt ungefähr gleich groß.',d:8000},
  {t:'Urnenform: wenige Kinder, viele Ältere. Die Bevölkerung altert und würde ohne Zuwanderung schrumpfen – so wie in Deutschland.',d:9000}
 ],
 merk:'Pyramide = wächst, Glocke = bleibt gleich, Urne = schrumpft und altert.',
 info:{was:'Eine Bevölkerungspyramide ist ein Diagramm, das den Altersaufbau einer Bevölkerung zeigt.',
  wieT:'So geht’s',wie:'Achte auf die Form: Ist der Sockel breit (viele Kinder) oder schmal? Wo ist der Balken am längsten?',
  bed:'Die Form zeigt, ob ein Land mehr Schulen braucht oder mehr Pflegeheime und wie sicher die Renten sind.',
  tipp:'Echte Pyramiden haben oft Dellen: Kriege oder geburtenschwache Jahre sieht man noch Jahrzehnte später als Einschnitte.'},
 draw(c,S,C,step){
  const pyr=i=>Math.exp(-i*.16),bell=i=>i<13?.78-.01*i:.66*Math.exp(-(i-12)*.38),urn=i=>i<13?.48+.031*i:.85*Math.exp(-(i-12)*.32);
  const m1=seg(S(3),0,.6),m2=seg(S(4),0,.6),g=seg(S(1),0,.8);
  const w=i=>{let v=pyr(i);if(step>=3)v=lerp(v,bell(i),m1);if(step>=4)v=lerp(bell(i),urn(i),m2);return v};
  const a=seg(S(0),0,.4);c.save();c.globalAlpha=a;path(c,[[200,262],[200,58]],C.line,1);path(c,[[50,262],[350,262]],C.mut,1.5);
  [0,20,40,60,80].forEach(age=>txt(c,200,262-(age/5)*10-5,String(age),C.mut,C,9));c.restore();
  pill(c,110,46,'Männer',C.blue,C,seg(S(0),.3,.45),11);pill(c,290,46,'Frauen',C.teal,C,seg(S(0),.45,.6),11);
  if(step>=1)for(let i=0;i<20;i++){const v=step===1?seg(g,i/20,i/20+.15):1;if(v<=0)continue;const ww=w(i)*140*v,y=262-(i+1)*10;
   c.fillStyle=C.blue;c.fillRect(189-ww,y+1,ww,8);c.fillStyle=C.teal;c.fillRect(211,y+1,ww,8)}
  pill(c,200,20,'Pyramide: wächst · z. B. Niger',C.ac,C,step===2?seg(S(2),.1,.25):0,11);
  pill(c,200,20,'Glocke: bleibt gleich',C.ac,C,step===3?seg(S(3),.5,.65):0,11);
  pill(c,200,20,'Urne: altert · z. B. Deutschland',C.ac,C,step===4?seg(S(4),.5,.65):0,11);
  pill(c,330,240,'viele Kinder',C.ink,C,step===2?seg(S(2),.4,.55):0,10);pill(c,340,112,'viele 55–70-Jährige',C.ink,C,step===4?seg(S(4),.7,.85):0,10);
 },
 quiz:[
  {q:'Was zeigt eine Bevölkerungspyramide?',a:'Wie viele Menschen in jedem Alter in einem Land leben',o:['Wie viel Geld die Menschen in einem Land im Jahr verdienen','Wie viele Menschen in den großen Städten eines Landes leben','Wie viele Menschen jedes Jahr in ein Land einwandern'],e:'Sie zeigt den Altersaufbau – getrennt nach Männern und Frauen.'},
  {q:'Ein Land hat eine echte Pyramidenform. Was bedeutet das?',a:'Viele Kinder, die Bevölkerung wächst',o:['Viele alte Menschen, die Bevölkerung schrumpft','Alle Altersgruppen sind gleich groß','Es gibt keine Kinder'],e:'Ein breiter Sockel bedeutet viele Kinder – die Bevölkerung wächst schnell.'},
  {q:'Welche Form hat der Altersaufbau in Deutschland heute?',a:'Urnenform',o:['Pyramidenform','Glockenform','Kreisform'],e:'Wenige Kinder und viele Ältere: Deutschlands Bevölkerung altert.'},
  {q:'Wofür braucht ein Land mit vielen alten Menschen besonders viel Geld?',a:'Für Renten, Pflege und Gesundheit',o:['Für viele neue Grundschulen','Für Spielplätze','Für Kindergärten'],e:'Eine alternde Bevölkerung braucht mehr Pflege, Ärzte und Renten.'}
 ]
},
{id:'stadt',area:'mensch',title:'Verstädterung: Städte wachsen',short:'Wie Städte entstehen und warum immer mehr Menschen dort leben.',
 steps:[
  {t:'Viele Städte beginnen klein: ein Marktplatz, eine Kirche, enge Gassen und eine Stadtmauer. Das ist heute die Altstadt.',d:8000},
  {t:'Mit der Industrialisierung kamen Fabriken, Bahnlinien und viele Arbeiter. Rund um die Altstadt wuchsen Wohnviertel und Industriegebiete.',d:9000},
  {t:'Heute ziehen viele Menschen an den Stadtrand ins Grüne. Dort entstehen Einfamilienhäuser und Einkaufszentren – die Stadt wächst ins Umland. Das heißt Suburbanisierung.',d:10000},
  {t:'1950 lebten nur rund 30 Prozent der Menschen in Städten. Heute sind es mehr als die Hälfte, etwa 57 Prozent. Bis 2050 sollen es fast 70 Prozent sein.',d:10000},
  {t:'Städte mit mehr als 10 Millionen Einwohnern heißen Megastädte. Die größte ist laut UN heute Jakarta mit rund 42 Millionen Menschen, danach folgen Dhaka und Tokio.',d:8000}
 ],
 merk:'Altstadt innen, Wohn- und Industrieviertel drumherum, ganz außen die Vororte.',
 info:{was:'Verstädterung bedeutet: Immer mehr Menschen leben in Städten, und Städte wachsen.',
  wie:'Neue Wohngebiete, Hochhäuser, mehr Verkehr und wachsende Vororte rund um die Städte.',
  bed:'Städte bieten Arbeit, Schulen und Krankenhäuser – haben aber auch Probleme wie Staus, hohe Mieten und Luftverschmutzung.',
  tipp:'In Deutschland leben rund drei Viertel der Menschen in Städten. Die größte Stadt ist Berlin mit fast 4 Millionen Einwohnern. Gut zu wissen: Die 57 Prozent folgen der bisherigen Zählweise der Länder. Die UN zählt seit 2025 auch anders: 45 Prozent leben in großen Städten, 36 Prozent in kleineren Städten und Vororten, 19 Prozent auf dem Land.'},
 draw(c,S,C,step){
  if(step<3){const cx=150,cy=150,rnd=k=>((Math.sin(k*91.7)*43758.5)%1+1)%1;
   const o=seg(S(2),0,.6);if(o>0){c.save();c.globalAlpha=o;for(let k=0;k<6;k++){const a=k*Math.PI/3+.3;path(c,[[cx+Math.cos(a)*40,cy+Math.sin(a)*40],[cx+Math.cos(a)*128,cy+Math.sin(a)*128]],C.mut,2)}
    for(let k=0;k<60;k++){const a=rnd(k)*Math.PI*2,r=88+rnd(k+100)*36;c.fillStyle=C.ink;c.fillRect(cx+Math.cos(a)*r-3,cy+Math.sin(a)*r-3,6,6)}
    c.fillStyle=C.blue;c.fillRect(cx+95,cy-110,30,20);c.restore()}
   const m=seg(S(1),0,.6);if(m>0){c.save();c.globalAlpha=m;for(let x=-80;x<=80;x+=14)for(let y=-80;y<=80;y+=14){const r=Math.hypot(x,y);if(r>44&&r<82){c.fillStyle=C.mut;c.fillRect(cx+x-5,cy+y-5,10,10)}}
    [[cx+55,cy+5],[cx+68,cy+30],[cx+50,cy-30]].forEach(([x,y])=>{c.fillStyle=C.orange;c.fillRect(x-8,y-6,16,12);c.fillRect(x+4,y-14,4,8)});
    path(c,[[0,cy+60],[cx,cy+60],[400,cy-40]],C.ink,2.5);c.restore()}
   const a=seg(S(0),0,.5);c.save();c.globalAlpha=a;circle(c,cx,cy,40,null,C.gold,2);for(let k=0;k<18;k++){const an=rnd(k+7)*Math.PI*2,r=12+rnd(k+30)*22;c.fillStyle=C.gold;c.fillRect(cx+Math.cos(an)*r-3,cy+Math.sin(an)*r-3,6,6)}
   c.fillStyle=C.card2;c.fillRect(cx-8,cy-8,16,16);txt(c,cx,cy,'✝',C.ink,C,12);c.restore();
   pill(c,315,90,'Altstadt',C.gold,C,seg(S(0),.4,.55),11);pill(c,320,130,'Wohnviertel',C.mut,C,seg(S(1),.4,.55),10);pill(c,320,160,'Industrie · Bahn',C.orange,C,seg(S(1),.5,.65),10);
   pill(c,325,200,'Vororte',C.ink,C,seg(S(2),.45,.6),10);pill(c,325,230,'Einkaufszentrum',C.blue,C,seg(S(2),.55,.7),10);pill(c,200,20,'Suburbanisierung',C.ac,C,seg(S(2),.7,.85),11);
  } else {
   const B=[['1950',30],['heute',57],['2050',68]],al=step===4?1-seg(S(4),0,.15):1;
   c.save();c.globalAlpha=al;path(c,[[50,250],[350,250]],C.mut,1.5);c.save();c.setLineDash([5,5]);path(c,[[50,250-100],[350,250-100]],C.red,1.5);c.restore();txt(c,352,150,'50 %',C.red,C,9,'left');
   B.forEach(([y,p],i)=>{const v=seg(S(3),i*.2,i*.2+.35),h=p*2*v,x=95+i*105;c.fillStyle='#d99a1c';c.fillRect(x-28,250-h,56,h);txt(c,x,266,y,C.mut,C,11);if(v>.9)txt(c,x,240-h,p+' %',C.ink,C,13)});c.restore();
   pill(c,200,24,'Anteil der Menschen in Städten',C.ink,C,seg(S(3),0,.15)*(1-seg(S(4),0,.15)),10);
   pill(c,200,34,'Megastadt: über 10 Mio. Einwohner',C.ac,C,seg(S(4),.1,.25),11);
   if(step===4)[['Jakarta',41.9],['Dhaka',36.6],['Tokio',33.4],['Delhi',30.2],['Shanghai',29.6]].forEach(([n,m],i)=>{const v=seg(S(4),.2+i*.1,.4+i*.1);if(v<=0)return;const y=78+i*38;
    txt(c,92,y,n,C.ink,C,12,'right',700,v);c.fillStyle='#d99a1c';c.fillRect(102,y-11,m*4.6*v,22);if(v>.9)txt(c,110+m*4.6,y,Math.round(m)+' Mio.',C.ink,C,12,'left')});
   txt(c,200,274,'Großraum, Zählung der UN 2025',C.mut,C,11,'center',700,step===4?seg(S(4),.75,.9):0);
  }
 },
 quiz:[
  {q:'Welcher Teil der Weltbevölkerung lebt heute ungefähr in Städten?',a:'Etwas mehr als die Hälfte',o:['Etwas weniger als ein Viertel','Ungefähr jeder zehnte Mensch','Fast alle Menschen der Erde'],e:'Nach der bisherigen Zählweise sind es rund 57 Prozent.'},
  {q:'Was ist eine Megastadt?',a:'Eine Stadt mit mehr als 10 Millionen Einwohnern',o:['Eine Stadt mit mehr als 100.000 Einwohnern','Eine Hauptstadt','Eine Stadt mit Hochhäusern'],e:'Ab 10 Millionen Einwohnern spricht man von einer Megastadt.'},
  {q:'Wie nennt man es, wenn Menschen aus der Stadt in die Vororte ziehen?',a:'Suburbanisierung',o:['Industrialisierung','Globalisierung','Erosion'],e:'Die Stadt wächst dabei ins Umland – das heißt Suburbanisierung.'},
  {q:'Welcher Teil einer Stadt ist meist der älteste?',a:'Die Altstadt rund um Markt und Kirche',o:['Das Einkaufszentrum am Stadtrand','Das Industriegebiet','Die Neubausiedlung'],e:'Die Altstadt ist der historische Kern, oft mit Marktplatz, Kirche und Resten der Stadtmauer.'}
 ]
},
{id:'landwirtschaft',area:'mensch',title:'Landwirtschaft in verschiedenen Klimazonen',short:'Was wo wächst – und warum.',
 steps:[
  {t:'Was Bauern anbauen, hängt vor allem vom Klima ab: von Wärme, Regen und davon, wie lange im Jahr Pflanzen wachsen können.',d:8000},
  {t:'In den Tropen wächst das ganze Jahr etwas. Auf großen Plantagen werden Bananen, Kaffee, Kakao und Ölpalmen angebaut.',d:8500},
  {t:'In den Subtropen sind die Sommer heiß und trocken. Oliven, Zitronen, Orangen und Wein gedeihen gut. Oft müssen die Felder bewässert werden.',d:8500},
  {t:'In der gemäßigten Zone, also auch bei uns, wachsen Weizen, Mais, Kartoffeln und Raps. Dazu kommt Viehhaltung für Milch und Fleisch.',d:8500},
  {t:'In der kalten Zone ist die Wachstumszeit zu kurz für Ackerbau. Die Menschen leben von Rentierzucht, Jagd und Fischfang.',d:8000}
 ],
 merk:'Das Klima bestimmt, was wächst: Bananen in den Tropen, Oliven in den Subtropen, Weizen bei uns, Rentiere im hohen Norden.',
 info:{was:'Landwirtschaft ist der Anbau von Pflanzen und die Haltung von Tieren zur Erzeugung von Nahrung und Rohstoffen.',
  wie:'Achte auf die Klimazone: Temperatur, Niederschlag und Länge der Wachstumszeit bestimmen, was angebaut wird.',
  bed:'Viele unserer Lebensmittel kommen aus anderen Klimazonen – Bananen, Kaffee und Kakao wachsen bei uns nicht.',
  tipp:'Mit Gewächshäusern und Bewässerung kann man das Klima teilweise „austricksen“ – das kostet aber viel Energie und Wasser.'},
 draw(c,S,C,step){
  const R=[['Kalte Zone','#60a5fa',30,4,[['🦌','Rentiere'],['🐟','Fisch'],['🏹','Jagd']]],['Gemäßigte Zone','#22c55e',85,3,[['🌾','Weizen'],['🌽','Mais'],['🥔','Kartoffeln'],['🐄','Vieh']]],
   ['Subtropen','#f59e0b',140,2,[['🫒','Oliven'],['🍋','Zitrus'],['🍇','Wein'],['💧','Bewässerung']]],['Tropen','#ef4444',195,1,[['🍌','Bananen'],['☕','Kaffee'],['🍫','Kakao'],['🌴','Ölpalme']]]];
  const a=seg(S(0),0,.6);
  R.forEach(([n,col,y,k,items],i)=>{const v=seg(a,i*.15,i*.15+.4);if(v<=0)return;c.save();c.globalAlpha=.22*v;c.fillStyle=col;rr(c,20,y,360,50,10);c.fill();c.restore();
   pill(c,64,y+25,n,C.ink,C,v,10);
   const s=seg(S(k),0,.6);items.forEach(([e,l],j)=>{const q=seg(s,j*.2,j*.2+.4);if(q<=0)return;emo(c,153+j*64,y+17,e,21,q);txt(c,153+j*64,y+39,l,C.ink,C,10.5,'center',600,q)})});
  pill(c,200,14,'Pol',C.mut,C,a,10);pill(c,200,264,'Äquator',C.mut,C,a,10);
  pill(c,200,288,'Klima → Anbau',C.ac,C,seg(S(0),.6,.75),10);
 },
 quiz:[
  {q:'In welcher Klimazone wachsen Bananen, Kaffee und Kakao?',a:'In den Tropen',o:['In der gemäßigten Zone','In der kalten Zone','In den Subtropen'],e:'Diese Pflanzen brauchen ganzjährig Wärme und viel Regen.'},
  {q:'Warum gibt es in der kalten Zone kaum Ackerbau?',a:'Die Wachstumszeit ist zu kurz',o:['Es gibt dort zu viel Sonne','Der Boden ist zu fruchtbar','Es regnet zu viel'],e:'Der Sommer ist zu kurz und zu kühl – Pflanzen können nicht ausreifen.'},
  {q:'Was wird typischerweise in der gemäßigten Zone angebaut?',a:'Weizen, Mais und Kartoffeln',o:['Bananen, Kakao und Kaffee','Oliven, Datteln und Zitronen','Ölpalmen, Ananas und Reis'],e:'In Mitteleuropa wachsen vor allem Getreide, Kartoffeln, Raps und Zuckerrüben.'},
  {q:'Warum müssen Felder in den Subtropen oft bewässert werden?',a:'Weil die Sommer heiß und trocken sind',o:['Weil es immer regnet','Weil es zu kalt ist','Weil die Pflanzen Salzwasser brauchen'],e:'Im heißen, trockenen Sommer fehlt Regen – ohne Bewässerung vertrocknen viele Pflanzen.'}
 ]
},
{id:'treibhaus',area:'mensch',title:'Der Treibhauseffekt',short:'Warum die Erde warm bleibt – und warum sie wärmer wird.',
 steps:[
  {t:'Sonnenstrahlen gelangen durch die Lufthülle der Erde, die Atmosphäre, bis zum Boden und erwärmen ihn.',d:7500},
  {t:'Die warme Erde gibt Wärmestrahlung zurück in Richtung Weltall ab.',d:7000},
  {t:'Treibhausgase wie Kohlendioxid (CO₂), Methan und Wasserdampf halten einen Teil dieser Wärme zurück – wie das Glas eines Gewächshauses. Ohne diesen natürlichen Treibhauseffekt wäre es auf der Erde im Mittel −18 °C kalt statt +15 °C.',d:12000},
  {t:'Autos, Kraftwerke, Fabriken und das Abholzen von Wäldern bringen viel mehr Treibhausgase in die Luft. Es wird mehr Wärme zurückgehalten: Die Erde erwärmt sich.',d:9500},
  {t:'Die Folgen: Gletscher schmelzen, der Meeresspiegel steigt, Hitzewellen und Starkregen nehmen zu. Seit etwa 1850 ist es weltweit bereits um rund 1,4 °C wärmer geworden.',d:10500}
 ],
 merk:'Natürlicher Treibhauseffekt = lebenswichtig. Zusätzliche Treibhausgase = Klimawandel.',
 info:{was:'Der Treibhauseffekt ist die Erwärmung der Erde, weil Gase in der Atmosphäre Wärmestrahlung zurückhalten.',
  wie:'Steigende Temperaturen, schrumpfende Gletscher, mehr Wetterextreme – gemessen an Wetterstationen auf der ganzen Welt.',
  bed:'Ohne ihn gäbe es kein Leben auf der Erde. Zu viel davon verändert aber das Klima mit großen Folgen für Mensch und Natur.',
  tipp:'Der wichtigste vom Menschen verursachte Treibhausgas-Ausstoß ist CO₂ aus Kohle, Erdöl und Erdgas.'},
 draw(c,S,C,step){
  c.fillStyle='#4d7c0f';c.fillRect(0,250,400,50);
  const n=step>=3?28+28*seg(S(3),0,.6):28;c.save();c.globalAlpha=.25;c.fillStyle=C.blue;c.fillRect(0,70,400,45);c.restore();
  for(let i=0;i<n;i++){const x=(i*73)%400+((i*17)%13),y=76+((i*37)%34);circle(c,x,y,2.6,i>=28?C.red:C.mut)}
  txt(c,392,64,'Atmosphäre',C.mut,C,9,'right');
  sun(c,40,32,16,C);
  const dim=step===4?1-.8*seg(S(4),0,.12):1;c.save();c.globalAlpha=dim;
  const s0=seg(S(0),0,.6);[[70,40,150],[90,48,200],[110,56,250]].forEach(([x,y,x2])=>{if(s0>0)arrow(c,x,y,x+(x2-x)*s0,y+(248-y)*s0,C.gold,2.5,8)});
  pill(c,110,276,'Sonnenstrahlen',C.gold,C,seg(S(0),.5,.65)*(1-seg(S(2),0,.15)),10);
  const wave=(x,y0,y1,col,t)=>{if(t<=0)return;const pts=fn(y=>x+5*Math.sin(y/6),y0,y0+(y1-y0)*t,40).map(([y,xx])=>[xx,y]);path(c,pts,col,2.2);const e=pts[pts.length-1];arrow(c,e[0],e[1]-(y1>y0?6:-6),e[0],e[1],col,2.2,7)};
  const s1=seg(S(1),0,.6);[240,280,320].forEach((x,i)=>wave(x,246,i===1&&step>=2?118:20,C.red,s1));
  pill(c,290,276,'Wärmestrahlung',C.red,C,seg(S(1),.5,.65)*(1-seg(S(2),0,.15)),10);
  const s2=seg(S(2),.1,.5);wave(285,118,240,C.red,s2);
  const s3=seg(S(3),.2,.6);wave(255,112,240,C.red,s3);wave(318,112,240,C.red,s3);c.restore();
  pill(c,200,264,'Treibhausgase halten Wärme zurück',C.red,C,seg(S(2),.4,.55)*(1-seg(S(4),0,.12)),10);
  const T=step<2?15:step===2?lerp(-18,15,seg(S(2),.5,.8)):15+3*seg(S(3),.3,.8);
  c.save();rr(c,364,140,12,100,6);c.fillStyle=C.card;c.fill();c.strokeStyle=C.mut;c.stroke();const lv=(T+20)/40*96;c.fillStyle=C.red;c.fillRect(367,238-lv,6,lv);circle(c,370,244,8,C.red);c.restore();
  if(step>=2)pill(c,370,127,step>=3?'wärmer ↑':(T<0?'−':'+')+Math.abs(Math.round(T))+' °C',C.red,C,step>=3?1:seg(S(2),.5,.6),10);
  pill(c,200,288,'ohne: −18 °C · mit: +15 °C',C.ink,C,step===2?seg(S(2),.75,.9):0,10);
  if(step>=3){emo(c,40,236,'🏭',20,seg(S(3),0,.2));emo(c,80,240,'🚗',18,seg(S(3),.1,.3));emo(c,120,236,'🪓',16,seg(S(3),.2,.4))}
  pill(c,200,288,'mehr CO₂ → wärmer',C.red,C,step===3?seg(S(3),.5,.65):0,11);
  [['Gletscher schmelzen',150],['Meeresspiegel steigt',175],['mehr Hitze & Starkregen',200],['seit 1850: rund 1,4 °C wärmer',225]].forEach(([t,y],i)=>pill(c,130,y-10,t,i===3?C.red:C.ink,C,step===4?seg(S(4),.1+i*.15,.25+i*.15):0,10));
 },
 quiz:[
  {q:'Wie warm wäre es auf der Erde im Mittel ohne den natürlichen Treibhauseffekt?',a:'Etwa −18 °C',o:['Etwa +30 °C','Etwa +15 °C','Etwa 0 °C'],e:'Ohne Treibhausgase wäre es im Mittel etwa −18 °C kalt – mit ihnen sind es etwa +15 °C.'},
  {q:'Welches Gas trägt am meisten zum vom Menschen verursachten Klimawandel bei?',a:'Kohlendioxid (CO₂)',o:['Sauerstoff (O₂)','Stickstoff (N₂)','Wasserstoff (H₂)'],e:'CO₂ entsteht vor allem beim Verbrennen von Kohle, Erdöl und Erdgas.'},
  {q:'Was ist eine Folge der Erderwärmung?',a:'Der Meeresspiegel steigt',o:['Die Gletscher wachsen','Es gibt keine Hitzewellen mehr','Die Tage werden länger'],e:'Schmelzendes Eis und sich ausdehnendes warmes Wasser lassen den Meeresspiegel steigen.'},
  {q:'Was machen Treibhausgase in der Atmosphäre?',a:'Sie halten einen Teil der Wärmestrahlung der Erde zurück',o:['Sie lassen fast keine Sonnenstrahlen bis zum Boden durch','Sie kühlen die Erde ab, indem sie Wärme ins All leiten','Sie verbrauchen den Sauerstoff, den wir zum Atmen brauchen'],e:'Wie das Glas eines Gewächshauses halten sie Wärme zurück.'}
 ]
},
{id:'fussabdruck',area:'mensch',title:'Nachhaltigkeit: Der ökologische Fußabdruck',short:'Wie viel Erde brauchen wir – und wie viel haben wir?',
 steps:[
  {t:'Der ökologische Fußabdruck misst, wie viel Fläche der Erde nötig ist, um alles herzustellen, was ein Mensch verbraucht – und um seinen Müll und sein CO₂ aufzunehmen.',d:9500},
  {t:'Er setzt sich aus vier großen Bereichen zusammen: Ernährung, Wohnen und Energie, Mobilität und Konsum.',d:8000},
  {t:'Man misst ihn in globalen Hektar (gha). Gerecht verteilt stehen jedem Menschen etwa 1,5 gha zur Verfügung. Ein Mensch in Deutschland braucht im Durchschnitt etwa 4 gha.',d:9500},
  {t:'Würden alle Menschen so leben wie wir in Deutschland, bräuchte die Menschheit fast drei Erden. Wir haben aber nur eine.',d:8500},
  {t:'Nachhaltig leben heißt: nur so viel verbrauchen, wie die Natur wieder herstellen kann. Weniger Fleisch, Rad und Bus statt Auto, Dinge länger nutzen – jeder Schritt zählt.',d:10000}
 ],
 merk:'Nachhaltig = nicht mehr verbrauchen, als nachwachsen kann.',
 info:{was:'Der ökologische Fußabdruck ist ein Maß für den Verbrauch an Natur – angegeben in globalen Hektar (gha). Ein gha ist ein Hektar (100 m × 100 m) mit weltweit durchschnittlich fruchtbarem Boden.',
  wie:'Online-Rechner fragen nach Essen, Wohnen, Reisen und Einkaufen und berechnen daraus deinen Fußabdruck.',
  bed:'Er zeigt, dass reiche Länder viel mehr verbrauchen, als ihnen gerecht zustehen würde.',
  tipp:'Der „Erdüberlastungstag“ zeigt jedes Jahr, ab wann die Menschheit mehr verbraucht hat, als die Erde in einem Jahr erneuern kann – er liegt schon im Sommer. Die Zahlen hier sind gerundet.'},
 draw(c,S,C,step){
  if(step<=1){const a=seg(S(0),0,.5);c.save();c.globalAlpha=a;c.translate(200,165);c.rotate(-.12);
   c.beginPath();c.ellipse(0,20,58,88,0,0,Math.PI*2);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.green;c.lineWidth=3;c.stroke();
   [[-40,-82,12],[-18,-96,13],[6,-100,13],[28,-94,12],[46,-80,10]].forEach(([x,y,r])=>circle(c,x,y,r,C.card2,C.green,3));
   const b=seg(S(1),0,.7);if(b>0){c.save();c.beginPath();c.ellipse(0,20,55,85,0,0,Math.PI*2);c.clip();
    [['#22c55e',-65],['#f59e0b',-22],['#3b82f6',20],['#ef4444',62]].forEach(([col,y],i)=>{const v=seg(b,i*.2,i*.2+.3);c.globalAlpha=v;c.fillStyle=col;c.fillRect(-60,y,120,43)});c.restore()}
   c.restore();
   [['Ernährung',C.green,100],['Wohnen & Energie',C.gold,143],['Mobilität',C.blue,185],['Konsum',C.red,228]].forEach(([t,col,y],i)=>pill(c,i%2?325:75,y+5,t,col,C,seg(S(1),.2+i*.15,.35+i*.15),10));
   pill(c,200,20,'Wie viel Erde brauche ich?',C.ac,C,seg(S(0),.5,.65)*(1-seg(S(1),0,.15)),11);
  } else if(step===2){const a=seg(S(2),0,.4),b=seg(S(2),.35,.75);
   txt(c,30,100,'Verfügbar pro Mensch',C.ink,C,11,'left');c.fillStyle=C.green;c.fillRect(30,112,98*a,26);if(a>.9)txt(c,138,125,'1,5 gha',C.green,C,13,'left');
   txt(c,30,180,'Deutschland pro Kopf',C.ink,C,11,'left');c.fillStyle=C.red;c.fillRect(30,192,262*b,26);if(b>.9)txt(c,302,205,'4,0 gha',C.red,C,13,'left');
   pill(c,200,40,'1 Hektar = 100 m × 100 m',C.mut,C,seg(S(2),.75,.9),10);
  } else if(step===3){const a=seg(S(3),0,.8);[110,200,290].forEach((x,i)=>{const v=seg(a,i*.3,i*.3+.35);if(v<=0)return;c.save();c.globalAlpha=v;
    if(i===2){c.beginPath();c.rect(x-40,110,56,82);c.clip()}circle(c,x,150,38,'#2563eb');circle(c,x-12,140,14,'#16a34a');circle(c,x+14,162,10,'#16a34a');c.restore()});
   pill(c,200,232,'fast 3 Erden nötig – wir haben nur eine',C.red,C,seg(S(3),.7,.85),11);
  } else {
   [['🥗 weniger Fleisch',90],['🚲 Rad und Bus statt Auto',125],['🔧 Dinge reparieren und länger nutzen',160],['💡 Strom und Heizung sparen',195]].forEach(([t,y],i)=>pill(c,200,y,t,C.green,C,seg(S(4),.1+i*.15,.25+i*.15),11));
   pill(c,200,40,'Nachhaltig leben',C.ac,C,seg(S(4),0,.15),13);
  }
 },
 quiz:[
  {q:'Was misst der ökologische Fußabdruck?',a:'Wie viel Fläche der Erde ein Mensch für seinen Lebensstil braucht',o:['Wie viele Kilometer ein Mensch in seinem Leben zu Fuß geht','Wie viele Bäume in einem Land für jeden Menschen stehen','Wie viel Müll ein Mensch in einem Jahr in die Tonne wirft'],e:'Er misst den Verbrauch an Natur in globalen Hektar.'},
  {q:'Wie viele Erden bräuchte die Menschheit ungefähr, wenn alle so leben würden wie in Deutschland?',a:'Fast drei',o:['Eine halbe','Genau eine','Zehn'],e:'4 geteilt durch 1,5 sind rund 2,7: So viele Erden wären nötig.'},
  {q:'Was bedeutet „nachhaltig“?',a:'Nicht mehr verbrauchen, als die Natur wieder herstellen kann',o:['Vorräte anlegen und möglichst viel auf einmal kaufen','Nur im Winter Energie sparen und im Sommer nicht','Alte Dinge schnell wegwerfen und durch neue ersetzen'],e:'Nachhaltigkeit heißt, die Natur so zu nutzen, dass auch künftige Generationen gut leben können.'},
  {q:'Welche Handlung verkleinert deinen ökologischen Fußabdruck?',a:'Mit dem Rad statt mit dem Auto fahren',o:['Mit dem Flugzeug in den Urlaub reisen','Jeden Tag Fleisch und Wurst essen','Jedes Jahr ein neues Handy kaufen'],e:'Radfahren verursacht kaum CO₂ – das verkleinert den Fußabdruck.'}
 ]
},
{id:'globalisierung',area:'mensch',title:'Globalisierung: Die Reise eines T-Shirts',short:'Warum deine Kleidung oft weiter gereist ist als du.',
 steps:[
  {t:'Globalisierung heißt: Länder auf der ganzen Welt sind durch Handel, Verkehr und Internet eng verbunden. Ein T-Shirt zeigt, wie das funktioniert.',d:9000},
  {t:'Am Anfang steht die Baumwolle. Sie wächst zum Beispiel in Indien. In China wird sie zu Garn gesponnen und zu Stoff verarbeitet.',d:9500},
  {t:'Genäht wird das T-Shirt oft in Bangladesch. Dort sind die Löhne sehr niedrig, darum lassen viele Firmen dort produzieren.',d:9000},
  {t:'Mit dem Containerschiff geht es durch den Suezkanal nach Europa, zum Beispiel nach Hamburg. Die Reise dauert mehrere Wochen.',d:9000},
  {t:'Globalisierung bringt günstige Waren und Arbeitsplätze. Sie hat aber auch Nachteile: schlechte Arbeitsbedingungen, lange Transportwege und viel CO₂.',d:9500}
 ],
 merk:'Globalisierung = weltweite Verbindung von Handel, Verkehr und Menschen – mit Vorteilen und Nachteilen.',
 info:{was:'Globalisierung ist die zunehmende Verflechtung der Welt: bei Waren, Geld, Informationen, Kultur und Reisen.',
  wie:'Schau auf das Etikett in deiner Kleidung oder auf die Rückseite deines Handys: Dort steht oft, wo es hergestellt wurde.',
  bed:'Was in einem Land passiert, wirkt sich auf andere aus – zum Beispiel wenn ein wichtiger Hafen oder Kanal gesperrt ist.',
  tipp:'Achte auf Siegel wie Fairtrade oder den Grünen Knopf und trage Kleidung lange. Der Weg im Video ist ein typisches Beispiel, andere T-Shirts nehmen andere Wege.'},
 draw(c,S,C,step){
  if(step===4){const V=['günstige Waren','Arbeitsplätze','Austausch und Wissen'],N=['niedrige Löhne','lange Transportwege','viel CO₂ und Müll'];
   pill(c,102,50,'+ Vorteile',C.green,C,seg(S(4),0,.12),13);pill(c,298,50,'− Nachteile',C.red,C,seg(S(4),.35,.47),13);
   path(c,[[200,36],[200,230]],C.line,2);
   V.forEach((t,i)=>pill(c,102,96+i*42,t,C.green,C,seg(S(4),.08+i*.08,.2+i*.08),11));N.forEach((t,i)=>pill(c,298,96+i*42,t,C.red,C,seg(S(4),.43+i*.08,.55+i*.08),11));
   emo(c,200,258,'👕',38,seg(S(4),0,.15));return}
  const z=step===0?0:step===1?seg(S(1),0,.2):1, s=lerp(1.08,2.35,z), cx=lerp(200,200-62*2.35,z), cy=lerp(140,134+28*2.35,z),X=l=>cx+l*s,Y=b=>cy-b*s;
  const o=seg(S(0),0,.3);c.save();rr(c,4,36,392,204,10);c.clip();c.globalAlpha=o;c.fillStyle='#1d4ed8';c.fillRect(0,0,400,300);welt(c,cx,cy,s,()=>'#5b8a5f','#1e3a2a');
  const li=(P,t,col,w=3)=>{if(t<=0)return;const n=P.length-1,k=t*n,i=Math.min(n-1,Math.floor(k)),q=P.slice(0,i+1).map(([l,b])=>[X(l),Y(b)]);q.push([X(lerp(P[i][0],P[i+1][0],k-i)),Y(lerp(P[i][1],P[i+1][1],k-i))]);path(c,q,col,w);return q[q.length-1]};
  if(step===0){const H=[[10,51],[-74,41],[-46,-23],[121,31],[78,20],[140,36],[151,-34],[28,-26]];H.forEach(([l,b],i)=>{if(i){const t=seg(S(0),.25+i*.06,.45+i*.06);if(t>0){const a=H[0],pts=[];for(let k=0;k<=20;k++){const u=k/20*t;pts.push([lerp(X(a[0]),X(l),u),lerp(Y(a[1]),Y(b),u)-30*Math.sin(u*Math.PI)])}path(c,pts,'#fde047',2)}}circle(c,X(l),Y(b),4,'#ffffff')})}
  const IN=[78,21],CN=[116,31],BD=[90,23.7],HH=[10,53.5];
  if(step>=1){const e=li([IN,[97,30],CN],seg(S(1),.45,.75),'#fde047');if(e&&S(1)<.8)circle(c,e[0],e[1],5,'#fff')}
  if(step>=2)li([CN,[104,26],BD],seg(S(2),.1,.4),'#fb923c');
  let e;if(step>=3){e=li([BD,[89,16],[82,4],[72,8],[54,13],[44,11.8],[39,19],[33,29],[32.3,31.5],[20,35.5],[11,38],[0,37],[-7,35.8],[-10.5,40],[-6,48.5],[1.5,50.7],[7,54],HH],seg(S(3),.05,.85),'#ffffff',2.5)}
  if(step>=1)[[IN,1,.3],[CN,1,.65],[BD,2,.35],[HH,3,.8]].forEach(([p,k,a])=>{const v=seg(S(k),a,a+.1);if(v>0)circle(c,X(p[0]),Y(p[1]),6*v,C.red,'#fff',2)});
  c.restore();
  if(e)emo(c,e[0],e[1]-10,'🚢',22,S(3)<.88?1:0);
  if(step===0){pill(c,200,20,'Die Welt ist vernetzt',C.ac,C,seg(S(0),.3,.45),12);emo(c,200,268,'👕',34,seg(S(0),.6,.75))}
  if(step>=1){pill(c,X(70),Y(12),'Indien',C.ink,C,step===1?seg(S(1),.3,.4):step===2?1-seg(S(2),0,.1):0,11);pill(c,X(116),Y(40),'China',C.ink,C,step===1?seg(S(1),.65,.75):step===2?1:0,11);pill(c,X(98),Y(13),'Bangladesch',C.ink,C,step===2?seg(S(2),.35,.45):0,11);
   pill(c,X(9),Y(62),'Hamburg',C.ink,C,step===3?seg(S(3),.8,.9):0,11);pill(c,X(47),Y(33),'Suezkanal',C.ink,C,step===3?seg(S(3),.4,.5):0,11)}
  if(step===1){pill(c,110,264,'🌱 Baumwolle',C.ac,C,seg(S(1),.3,.4),12);pill(c,290,264,'🧵 Garn und Stoff',C.ac,C,seg(S(1),.65,.75),12)}
  if(step===2)pill(c,200,264,'🪡 Nähen: niedrige Löhne',C.ac,C,seg(S(2),.45,.6),12);
  if(step===3)pill(c,200,264,'🚢 mehrere Wochen auf See',C.ac,C,seg(S(3),.3,.45),12);
 },
 quiz:[
  {q:'Was bedeutet Globalisierung?',a:'Die Länder der Welt sind immer enger miteinander verbunden',o:['Die Erde erwärmt sich durch immer mehr Treibhausgase','Immer mehr Menschen ziehen vom Land in die großen Städte','Alle Länder der Welt schließen sich zu einem Staat zusammen'],e:'Handel, Verkehr und Internet verbinden Länder und Menschen weltweit.'},
  {q:'Warum lassen viele Firmen Kleidung in Bangladesch nähen?',a:'Weil die Löhne dort sehr niedrig sind',o:['Weil dort die meisten Käufer wohnen','Weil es dort keine anderen Berufe gibt','Weil der Weg nach Europa so kurz ist'],e:'Niedrige Löhne machen die Produktion billig – oft zum Nachteil der Arbeiterinnen und Arbeiter.'},
  {q:'Welcher Kanal verkürzt den Seeweg von Asien nach Europa?',a:'Der Suezkanal',o:['Der Panamakanal','Der Nord-Ostsee-Kanal','Der Mittellandkanal'],e:'Der Suezkanal in Ägypten verbindet das Rote Meer mit dem Mittelmeer. Ohne ihn müssten Schiffe um Afrika herum fahren.'},
  {q:'Was ist ein Nachteil der Globalisierung?',a:'Lange Transportwege verursachen CO₂',o:['Es gibt weniger Waren zu kaufen','Länder handeln kaum noch miteinander','Nachrichten verbreiten sich langsamer'],e:'Schiffe, Flugzeuge und Lkw stoßen auf den langen Wegen viel CO₂ aus.'}
 ]
}
