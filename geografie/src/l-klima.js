/* Bereich 3: Klima & Wetter */
{id:'jahreszeiten',area:'klima',title:'Warum es Jahreszeiten gibt',short:'Die schiefe Erdachse macht Sommer und Winter.',
 steps:[
  {t:'Die Erde umkreist die Sonne in einem Jahr. Dabei ist ihre Achse um etwa 23,5° geneigt – und zeigt immer in dieselbe Richtung.',d:9000},
  {t:'Im Juni ist die Nordhalbkugel zur Sonne geneigt. Die Sonnenstrahlen treffen steil auf, die Tage sind lang: Bei uns ist Sommer.',d:8500},
  {t:'Im Dezember ist die Nordhalbkugel von der Sonne weggeneigt. Die Strahlen treffen flach auf, die Tage sind kurz: Bei uns ist Winter.',d:8500},
  {t:'Im März und im September sind beide Halbkugeln gleich zur Sonne gestellt. Tag und Nacht sind dann überall etwa gleich lang: die Tagundnachtgleiche.',d:9000},
  {t:'Auf der Südhalbkugel ist es genau umgekehrt: Wenn wir Sommer haben, ist in Australien Winter – und Weihnachten feiert man dort im Hochsommer.',d:8500}
 ],
 merk:'Nicht der Abstand zur Sonne macht die Jahreszeiten, sondern die schiefe Erdachse.',
 info:{was:'Jahreszeiten sind Frühling, Sommer, Herbst und Winter – mit unterschiedlicher Wärme und Tageslänge.',
  wie:'Im Sommer steht die Sonne mittags hoch und die Tage sind lang. Im Winter steht sie tief und die Tage sind kurz.',
  bed:'Die Jahreszeiten bestimmen, wann Pflanzen wachsen, wann geerntet wird und wie Tiere leben.',
  tipp:'Im Januar ist die Erde der Sonne sogar am nächsten – und trotzdem ist bei uns Winter. Der Abstand ist also nicht der Grund.'},
 draw(c,S,C,step){
  const cx=200,cy=150,P=t=>[cx+150*Math.cos(t),cy-60*Math.sin(t)]; // von Norden gesehen: gegen den Uhrzeigersinn
  const o=seg(S(0),0,.2);c.save();c.globalAlpha=o;c.setLineDash([4,6]);c.beginPath();c.ellipse(cx,cy,150,60,0,0,Math.PI*2);c.strokeStyle=C.mut;c.lineWidth=1.5;c.stroke();c.restore();
  sun(c,cx,cy,24,C,o);
  const earth=(t,al=1)=>{if(al<=0)return;const[x,y]=P(t),ts=Math.atan2(cy-y,cx-x);c.save();c.globalAlpha*=al;circle(c,x,y,18,'#2563eb');
   c.beginPath();c.arc(x,y,18,ts+Math.PI/2,ts+Math.PI*1.5);c.closePath();c.fillStyle='rgba(0,0,0,.5)';c.fill();
   const ax=-.4,ay=-.92;path(c,[[x-ax*26,y-ay*26],[x+ax*26,y+ay*26]],C.ink,2);circle(c,x+ax*26,y+ay*26,3,C.red);
   path(c,[[x-.92*18,y+.4*18],[x+.92*18,y-.4*18]],'#93c5fd',1.2);c.restore()};
  if(step===0||step===2||step===3)for(const t of [.8,2.35,3.95,5.5]){const[x,y]=P(t),[u,v]=P(t+.12);c.save();c.globalAlpha=o*.9;arrow(c,x,y,u,v,C.mut,2,8);c.restore()}
  if(step===0){const t=seg(S(0),.2,.95)*Math.PI*2;earth(t,o);pill(c,cx,24,'Erdachse 23,5° geneigt',C.ac,C,seg(S(0),.3,.45),11)}
  if(step===1){earth(0);pill(c,345,82,'21. Juni',C.gold,C,seg(S(1),.1,.25),11);pill(c,340,220,'Sommer bei uns',C.red,C,seg(S(1),.3,.45),11);
   const r=seg(S(1),.1,.4);if(r>0)for(let i=-1;i<=1;i++)arrow(c,cx+30,cy+i*8,cx+30+90*r,cy+i*8,C.gold,1.5,6)}
  if(step===2){const t=seg(S(2),0,.4)*Math.PI;earth(t);pill(c,60,82,'21. Dezember',C.gold,C,seg(S(2),.4,.55),11);pill(c,62,220,'Winter bei uns',C.blue,C,seg(S(2),.5,.65),11)}
  if(step===3){const a=seg(S(3),0,.3);earth(Math.PI*1.5,a);earth(Math.PI*.5,a);pill(c,285,68,'September',C.gold,C,seg(S(3),.3,.45),11);pill(c,275,234,'März',C.gold,C,seg(S(3),.2,.35),11);
   pill(c,cx,24,'Tag und Nacht gleich lang',C.ac,C,seg(S(3),.5,.65),11)}
  if(step===4){earth(0);earth(Math.PI);pill(c,345,82,'Juni',C.gold,C,1,11);pill(c,60,82,'Dezember',C.gold,C,1,11);
   pill(c,330,222,'Australien: Winter',C.blue,C,seg(S(4),.2,.35),10);pill(c,70,222,'Australien: Sommer',C.red,C,seg(S(4),.4,.55),10);
   pill(c,cx,24,'Südhalbkugel: umgekehrt!',C.ac,C,seg(S(4),.1,.25),11)}
 },
 quiz:[
  {q:'Was ist der Hauptgrund für die Jahreszeiten?',a:'Die geneigte Erdachse',o:['Der wechselnde Abstand zur Sonne','Der Mond','Die Wolken'],e:'Die um 23,5° geneigte Achse lässt die Sonnenstrahlen je nach Jahreszeit steiler oder flacher auftreffen.'},
  {q:'Welche Jahreszeit ist in Australien, wenn bei uns Sommer ist?',a:'Winter',o:['Sommer','Frühling','Es gibt dort keine Jahreszeiten'],e:'Auf der Südhalbkugel sind die Jahreszeiten genau umgekehrt.'},
  {q:'Wann sind Tag und Nacht überall etwa gleich lang?',a:'Im März und im September',o:['Im Juni und im Dezember','Nur am 1. Januar','Nie'],e:'An der Tagundnachtgleiche (um den 20. März und 23. September) sind Tag und Nacht gleich lang.'},
  {q:'Um wie viel Grad ist die Erdachse ungefähr geneigt?',a:'23,5°',o:['45°','90°','5°'],e:'Die Erdachse ist um etwa 23,5° gegen die Senkrechte geneigt.'}
 ]
},
{id:'klimazonen',area:'klima',title:'Die Klimazonen der Erde',short:'Vom heißen Äquator bis zu den eisigen Polen.',
 steps:[
  {t:'Die Sonne erwärmt die Erde ungleich. Am Äquator treffen ihre Strahlen steil auf, an den Polen sehr flach. Flache Strahlen verteilen sich auf eine größere Fläche – dort wird es weniger warm.',d:10000},
  {t:'Rund um den Äquator liegen die Tropen. Hier ist es das ganze Jahr heiß, oft auch feucht – es gibt keine Jahreszeiten wie bei uns.',d:8500},
  {t:'Danach folgen die Subtropen: heiße Sommer und milde Winter. Hier liegen viele Wüsten und das Mittelmeer. Am Mittelmeer sind die Sommer trocken, in Ostasien dagegen feucht.',d:8500},
  {t:'In der gemäßigten Zone gibt es vier deutliche Jahreszeiten. Hier liegt auch Deutschland.',d:7500},
  {t:'Rund um die Pole liegt die kalte Zone (Polarzone): lange, eisige Winter und kurze, kühle Sommer.',d:7500}
 ],
 merk:'Vom Äquator zu den Polen: Tropen – Subtropen – gemäßigte Zone – kalte Zone.',
 info:{was:'Klimazonen sind breite Gürtel um die Erde mit ähnlichem Klima.',
  wie:'Sie verlaufen ungefähr parallel zu den Breitenkreisen und wiederholen sich auf Nord- und Südhalbkugel.',
  bed:'Die Klimazone bestimmt, welche Pflanzen wachsen, welche Tiere leben und wie Menschen wohnen und Landwirtschaft betreiben.',
  tipp:'Die Grenzen sind nicht scharf: Gebirge, Meeresströmungen und die Entfernung zum Meer verändern das Klima zusätzlich.'},
 draw(c,S,C,step){
  const cx=240,cy=150,r=115,Y=l=>cy-r*Math.sin(l*Math.PI/180);
  globe(c,cx,cy,r,C);
  const Z=[[0,23.5,'#ef4444','Tropen',1],[23.5,40,'#f59e0b','Subtropen',2],[40,60,'#22c55e','Gemäßigte Zone',3],[60,90,'#60a5fa','Kalte Zone',4]];
  c.save();c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.clip();
  Z.forEach(([lo,hi,col,n,k])=>{const v=seg(S(k),0,.4);if(v<=0)return;c.save();c.globalAlpha=.6*v;c.fillStyle=col;c.fillRect(cx-r,Y(hi),2*r,Y(lo)-Y(hi));c.fillRect(cx-r,Y(-lo),2*r,Y(-hi)-Y(-lo));c.restore()});
  c.restore();path(c,[[cx-r,cy],[cx+r,cy]],C.ink,1);
  const ry=seg(S(0),.1,.5)*(1-seg(S(1),0,.2));
  if(ry>0){c.save();c.globalAlpha=ry;[[cy-12,cy+12],[Y(62),Y(50)]].forEach(([a,b])=>{for(let i=0;i<3;i++){const y=a+(b-a)*i/2,x=cx-Math.sqrt(r*r-(y-cy)**2);arrow(c,20,y,x,y,C.gold,1.5,6)}
    const a1=Math.asin((cy-a)/r),a2=Math.asin((cy-b)/r);c.beginPath();c.arc(cx,cy,r,Math.PI+a1,Math.PI+a2,a1>a2);c.strokeStyle=C.red;c.lineWidth=6;c.stroke()});c.restore()}
  pill(c,70,cy+30,'steil → viel Wärme',C.red,C,ry*seg(S(0),.5,.6),10);pill(c,70,Y(70)-6,'flach → wenig Wärme',C.blue,C,ry*seg(S(0),.65,.75),10);
  const L=[[12,126],[32,92],[50,64],[75,36]];
  Z.forEach(([lo,hi,col,n,k],i)=>{const v=seg(S(k),.3,.5);if(v<=0)return;const lat=L[i][0],py=L[i][1],gx=cx-r*Math.cos(lat*Math.PI/180)+6,gy=Y(lat);
   c.save();c.globalAlpha=v;path(c,[[64+(n.length*6.9+16)/2,py],[gx,gy]],col,2.5);c.restore();pill(c,64,py,n,C.ink,C,v,10)});
  const d=seg(S(3),.5,.7);if(d>0){circle(c,cx+18,Y(51),4,C.ink);pill(c,350,Y(51)-10,'Deutschland',C.ink,C,d,10)}
  txt(c,cx+r+8,cy,'0°',C.mut,C,10,'left');
 },
 quiz:[
  {q:'In welcher Klimazone liegt Deutschland?',a:'In der gemäßigten Zone',o:['In den Tropen','In den Subtropen','In der kalten Zone'],e:'Deutschland liegt in der gemäßigten Zone mit vier Jahreszeiten.'},
  {q:'Warum ist es an den Polen kälter als am Äquator?',a:'Die Sonnenstrahlen treffen dort viel flacher auf',o:['Die Pole sind viel weiter von der Sonne entfernt als der Äquator','Über den Polen hängen das ganze Jahr besonders dichte Wolken','Der Mond verdeckt an den Polen die meiste Zeit die Sonne'],e:'Flache Strahlen verteilen die gleiche Energie auf eine größere Fläche.'},
  {q:'Wo ist es das ganze Jahr heiß und es gibt keine Jahreszeiten wie bei uns?',a:'In den Tropen',o:['In der gemäßigten Zone','In der kalten Zone','In den Subtropen'],e:'In den Tropen um den Äquator ist es ganzjährig heiß.'},
  {q:'In welcher Zone liegen das Mittelmeer und viele große Wüsten?',a:'In den Subtropen',o:['In den Tropen','In der kalten Zone','In der gemäßigten Zone'],e:'Die Subtropen haben heiße Sommer und milde Winter – hier liegen z. B. das Mittelmeer und große Teile der Sahara.'}
 ]
},
{id:'klimadiagramm',area:'klima',title:'Ein Klimadiagramm lesen',short:'Temperatur und Niederschlag eines Ortes auf einen Blick.',
 steps:[
  {t:'Ein Klimadiagramm zeigt das Klima eines Ortes über ein ganzes Jahr. Unten stehen die Monate von Januar bis Dezember.',d:7500},
  {t:'Die rote Linie zeigt die Durchschnittstemperatur in °C (linke Achse). In Berlin ist der Juli mit etwa 19 °C am wärmsten.',d:8500},
  {t:'Die blauen Säulen zeigen den Niederschlag in mm (rechte Achse). 1 mm bedeutet 1 Liter Regen auf einem Quadratmeter.',d:8500},
  {t:'Oben stehen meist die Jahreswerte: Berlin hat im Mittel rund 10 °C und etwa 550 mm Niederschlag im Jahr.',d:8000},
  {t:'Wichtig: 10 °C auf der linken Achse entsprechen 20 mm auf der rechten. Liegen die Säulen über der roten Linie, ist der Monat feucht (humid). Liegt die Linie darüber, ist er trocken (arid).',d:11000}
 ],
 merk:'Rote Linie = Temperatur, blaue Säulen = Niederschlag. Säulen über der Linie = humid.',
 info:{was:'Ein Klimadiagramm zeigt die durchschnittliche Temperatur und den Niederschlag eines Ortes für jeden Monat.',
  wieT:'So geht’s',wie:'1. Ort und Lage lesen. 2. Wärmsten und kältesten Monat suchen. 3. Feuchte und trockene Monate erkennen. 4. Klimazone zuordnen.',
  bed:'Mit Klimadiagrammen kann man Orte vergleichen und sagen, welche Pflanzen dort wachsen oder wann man am besten reist.',
  tipp:'Die Werte sind Durchschnitte über 30 Jahre – das Wetter an einem einzelnen Tag kann ganz anders sein. Die Zahlen hier sind gerundet.'},
 draw(c,S,C,step){
  const T=[1,2,5,10,14,17,19,19,15,10,5,2],N=[42,33,40,37,54,60,55,58,45,37,44,46];
  const X=i=>62+i*25,Y=t=>250-(t+10)*4.2;
  const a=seg(S(0),0,.4);c.save();c.globalAlpha=a;path(c,[[50,Y(-10)],[350,Y(-10)]],C.mut,1.5);path(c,[[50,Y(40)],[50,Y(-10)]],C.red,1.5);path(c,[[350,Y(40)],[350,Y(-10)]],C.blue,1.5);
  for(let t=-10;t<=40;t+=10){txt(c,44,Y(t),String(t),C.red,C,10,'right');if(t>=0)txt(c,356,Y(t),String(t*2),C.blue,C,10,'left');path(c,[[50,Y(t)],[350,Y(t)]],C.line,.8)}
  'JFMAMJJASOND'.split('').forEach((m,i)=>txt(c,X(i),262,m,C.mut,C,10));txt(c,30,23,'°C',C.red,C,11);txt(c,368,23,'mm',C.blue,C,11);c.restore();
  const b=seg(S(2),0,.7);N.forEach((n,i)=>{const v=seg(b,i/12,i/12+.2);if(v<=0)return;const h=(n/2)*4.2*v;c.fillStyle='rgba(37,99,235,.75)';c.fillRect(X(i)-7,Y(0)-h,14,h)});
  const r=seg(S(1),0,.7);if(r>0){const n=Math.max(1,Math.ceil(11*r));const pts=T.slice(0,n+1).map((t,i)=>[X(i),Y(t)]);path(c,pts,C.red,3);pts.forEach(p=>circle(c,p[0],p[1],2.5,C.red))}
  pill(c,X(6),Y(19)-18,'Juli · 19 °C',C.red,C,seg(S(1),.6,.75)*(1-seg(S(2),0,.12)),10);
  pill(c,200,16,'Berlin · 52° N · 9,9 °C · 551 mm',C.ink,C,seg(S(3),0,.25),11);
  pill(c,200,40,'10 °C ≙ 20 mm',C.ac,C,seg(S(4),.1,.25),10);pill(c,200,64,'Säulen über der Linie → humid',C.blue,C,seg(S(4),.45,.6),10);
 },
 quiz:[
  {q:'Was zeigt die rote Linie in einem Klimadiagramm?',a:'Die durchschnittliche Temperatur',o:['Den Niederschlag im Monat','Die Zahl der Sonnenstunden','Die mittlere Windstärke'],e:'Rote Linie = Temperatur in °C, blaue Säulen = Niederschlag in mm.'},
  {q:'Was bedeutet 1 mm Niederschlag?',a:'1 Liter Wasser auf einem Quadratmeter',o:['1 Liter Wasser auf einem ganzen Hausdach','1 Zentimeter Schnee auf einer Wiese','1 Tropfen Wasser auf einem Quadratmeter'],e:'1 mm Niederschlag = 1 Liter pro Quadratmeter.'},
  {q:'In einem Monat liegt die Temperaturlinie über den Niederschlagssäulen. Wie nennt man diesen Monat?',a:'Arid (trocken)',o:['Humid (feucht)','Tropisch','Polar'],e:'Liegt die Temperaturkurve über den Säulen, verdunstet mehr Wasser als fällt – der Monat ist arid.'},
  {q:'Das Klimadiagramm zeigt Kairo (Ägypten). Wie ist das Klima dort?',a:'Heiß und das ganze Jahr trocken',o:['Kalt und das ganze Jahr feucht','Mild und im Sommer sehr nass','Eisig und im Winter viel Schnee'],e:'Die Temperatur ist hoch, fast kein Niederschlag – alle Monate sind arid. Kairo liegt in der Wüste.',
   pic:(c,C)=>{const T=[14,15,18,22,25,27,28,28,26,23,19,15],N=[5,4,3,1,0,0,0,0,0,1,3,6],X=i=>30+i*13,Y=t=>170-(t+10)*2.8;
    path(c,[[24,170],[184,170]],C.mut,1);for(let t=0;t<=40;t+=10){path(c,[[24,Y(t)],[184,Y(t)]],C.line,.6);txt(c,18,Y(t),String(t),C.red,C,8,'right')}
    N.forEach((n,i)=>{const h=n/2*2.8;c.fillStyle='rgba(37,99,235,.8)';c.fillRect(X(i)-4,Y(0)-h,8,h)});path(c,T.map((t,i)=>[X(i),Y(t)]),C.red,2.5);
    txt(c,100,16,'Kairo · 22 °C · 23 mm',C.ink,C,10);'JFMAMJJASOND'.split('').forEach((m,i)=>txt(c,X(i),182,m,C.mut,C,8))}}
 ]
},
{id:'wasserkreislauf',area:'klima',title:'Der Wasserkreislauf',short:'Verdunstung, Wolken, Regen – und wieder von vorn.',
 steps:[
  {t:'Die Sonne erwärmt das Wasser im Meer. Es verdunstet und steigt als unsichtbarer Wasserdampf auf.',d:7500},
  {t:'Oben ist die Luft kälter. Der Wasserdampf kühlt ab und bildet winzige Tröpfchen: Es entstehen Wolken. Das nennt man Kondensation.',d:8500},
  {t:'Der Wind treibt die Wolken über das Land. Am Gebirge steigen sie auf, die Tropfen werden größer und fallen als Regen oder Schnee: Niederschlag.',d:9000},
  {t:'Das Wasser fließt in Bächen und Flüssen zurück ins Meer. Ein Teil versickert im Boden und wird zu Grundwasser.',d:8500},
  {t:'Dann beginnt alles von vorn. Das Wasser der Erde wird immer wieder verwendet – es ist ein ewiger Kreislauf.',d:7500}
 ],
 merk:'Verdunstung → Kondensation → Niederschlag → Abfluss → wieder Verdunstung.',
 info:{was:'Der Wasserkreislauf ist der ständige Weg des Wassers zwischen Meer, Luft und Land.',
  wie:'Du siehst ihn überall: aufsteigender Dampf, Wolken, Regen, Bäche und Flüsse.',
  bed:'Er versorgt das Land mit Süßwasser – für Pflanzen, Tiere und Menschen.',
  tipp:'Das Wasser, das du heute trinkst, war vielleicht schon einmal in einer Wolke über dem Pazifik – oder im Trinkwasser eines Dinosauriers.'},
 draw(c,S,C,step){
  sun(c,48,44,18,C);
  c.fillStyle='#2563eb';c.fillRect(0,215,175,85);
  path(c,[[170,232],[240,200],[300,118],[345,175],[400,185],[400,300],[170,300]],null,0,true,'#5b7a3a');
  path(c,[[285,140],[300,118],[316,140],[300,134]],null,0,true,'#f1f5f9');
  const v=S(0)>0?seg(S(0),0,.6):0;if(v>0&&step<=1){[60,100,140].forEach((x,i)=>{const pts=fn(y=>x+5*Math.sin(y/7+i),205,205-70*v,20).map(([y,xx])=>[xx,y]);path(c,pts,'#93c5fd',2)})}
  pill(c,100,250,'Verdunstung',C.ink,C,seg(S(0),.5,.65)*(1-seg(S(3),0,.15)),11);
  const cl=seg(S(1),0,.5),mv=seg(S(2),0,.4),cx=lerp(105,295,mv),cy=lerp(100,78,mv);
  cloud(c,cx,cy,22*Math.max(cl,0),'#e2e8f0',cl);
  pill(c,105,148,'Kondensation',C.ink,C,seg(S(1),.45,.6)*(1-seg(S(2),0,.2)),11);
  if(S(2)>.4&&step<4){for(let i=0;i<14;i++){const t=(S(2)*4+i/14)%1,x=cx-30+(i*37)%60;path(c,[[x,cy+20+50*t],[x-3,cy+28+50*t]],'#93c5fd',2)}}
  pill(c,370,52,'Niederschlag',C.blue,C,seg(S(2),.45,.6),11);
  const rv=seg(S(3),0,.6);if(rv>0){const pts=fn(x=>{const t=(300-x)/130;return 140+92*t+8*Math.sin(x/9)},300,300-130*rv,40);path(c,pts,'#3b82f6',4)}
  pill(c,240,180,'Fluss → Meer',C.blue,C,seg(S(3),.5,.65),10);
  const gw=seg(S(3),.4,.8);if(gw>0){c.save();c.setLineDash([5,5]);arrow(c,320,255,320-140*gw,270,'#93c5fd',2,8);c.restore()}
  pill(c,300,285,'Grundwasser',C.blue,C,seg(S(3),.7,.85),10);
  const k=seg(S(4),0,.5);if(k>0){c.save();c.globalAlpha=k;c.setLineDash([6,6]);c.beginPath();c.ellipse(200,165,150,95,0,Math.PI*1.1,Math.PI*1.1+Math.PI*2*k);c.strokeStyle=C.gold;c.lineWidth=2.5;c.stroke();c.restore()}
  pill(c,200,24,'Ein ewiger Kreislauf',C.gold,C,seg(S(4),.5,.65),12);
 },
 quiz:[
  {q:'Wie heißt es, wenn Wasser durch Wärme zu Wasserdampf wird?',a:'Verdunstung',o:['Kondensation','Niederschlag','Versickerung'],e:'Bei der Verdunstung wird flüssiges Wasser zu unsichtbarem Wasserdampf.'},
  {q:'Wie entstehen Wolken?',a:'Wasserdampf kühlt ab und bildet winzige Tröpfchen',o:['Rauch steigt aus Schornsteinen auf und sammelt sich','Der Wind bläst feinen Staub in große Höhe','Wellen schleudern Wassertropfen weit nach oben'],e:'Das nennt man Kondensation: Aus Dampf werden wieder kleine Wassertröpfchen.'},
  {q:'Was passiert mit Regenwasser, das im Boden versickert?',a:'Es wird zu Grundwasser',o:['Es verschwindet für immer','Es wird zu Salz','Es wird zu Erdöl'],e:'Versickertes Wasser sammelt sich als Grundwasser – daraus gewinnen wir viel Trinkwasser.'},
  {q:'Welcher Begriff fasst Regen, Schnee und Hagel zusammen?',a:'Niederschlag',o:['Verdunstung','Luftdruck','Kondensation'],e:'Alles Wasser, das aus der Luft auf die Erde fällt, heißt Niederschlag.'}
 ]
},
{id:'foehn',area:'klima',title:'Steigungsregen und Föhn',short:'Warum es vor dem Gebirge regnet und dahinter warm ist.',
 steps:[
  {t:'Wind trifft auf ein Gebirge und muss aufsteigen. Die Seite, die dem Wind zugewandt ist, heißt Luv. Die abgewandte Seite heißt Lee.',d:8000},
  {t:'Beim Aufsteigen kühlt die Luft ab: um etwa 1 °C pro 100 m. Aus 20 °C am Fuß werden 10 °C in 1.000 m Höhe.',d:8500},
  {t:'Jetzt kondensiert der Wasserdampf: Wolken bilden sich und es regnet auf der Luvseite. Das ist Steigungsregen. Die Luft kühlt nun nur noch um etwa 0,5 °C pro 100 m ab – oben in 3.000 m hat sie 0 °C.',d:11000},
  {t:'Auf der Leeseite sinkt die nun trockene Luft ab und erwärmt sich um 1 °C pro 100 m. Unten kommt sie mit 30 °C an: warm und trocken. Das ist der Föhn.',d:10000},
  {t:'Darum ist die Luvseite oft grün und feucht, die Leeseite trockener. Man spricht vom Regenschatten des Gebirges.',d:8000}
 ],
 merk:'Luv = Regen, Lee = Föhn. Hoch: −1 °C je 100 m (mit Wolken −0,5 °C), runter: +1 °C je 100 m.',
 info:{was:'Steigungsregen entsteht, wenn feuchte Luft an einem Gebirge aufsteigt. Der Föhn ist der warme, trockene Fallwind auf der anderen Seite.',
  wie:'Auf der Luvseite: dichte Wolken und Regen. Auf der Leeseite: klare Sicht, blauer Himmel, warmer Wind.',
  bed:'Der Föhn kann im Alpenvorland mitten im Winter für frühlingshafte Temperaturen sorgen – und Schnee schnell schmelzen lassen.',
  tipp:'Bei Föhn sieht man von München aus die Alpen zum Greifen nah. Manche Menschen bekommen davon Kopfschmerzen.'},
 draw(c,S,C,step){
  const Yh=h=>260-h/3000*190,XL=h=>50+150*h/3000,XR=h=>350-150*h/3000;
  const g4=seg(S(4),0,.5);
  c.fillStyle='#5b4636';c.fillRect(0,260,400,40);
  path(c,[[50,260],[200,70],[350,260]],C.ink,1.5,true,'#7a6450');
  if(g4>0){c.save();c.globalAlpha=g4;[[30,250],[80,236],[110,215],[60,250]].forEach(([x,y])=>{circle(c,x,y-10,11,'#16a34a');c.fillStyle='#5b4636';c.fillRect(x-2,y-2,4,10)});
   [[300,240],[340,252],[372,250]].forEach(([x,y])=>{circle(c,x,y,6,'#a3863a')});c.restore()}
  const w=seg(S(0),0,.3);if(w>0)arrow(c,0,240,40*w+5,240,C.ink,3,10);
  pill(c,95,282,'Luv',C.blue,C,seg(S(0),.3,.45),11);pill(c,305,282,'Lee',C.orange,C,seg(S(0),.45,.6),11);
  const up=seg(S(1),0,.6),wet=seg(S(2),0,.6),dn=seg(S(3),0,.6);
  const pt=h=>[XL(h)-14,Yh(h)-10],pr=h=>[XR(h)+14,Yh(h)-10];
  if(up>0)path(c,fn(h=>0,0,1000*up,20).map(([h])=>pt(h)),C.ink,2.5);
  if(wet>0)path(c,fn(h=>0,1000,1000+2000*wet,30).map(([h])=>pt(h)),C.ink,2.5);
  if(dn>0)path(c,fn(h=>0,3000,3000-3000*dn,40).map(([h])=>pr(h)),C.red,2.5);
  pill(c,30,214,'20 °C',C.ink,C,seg(S(1),0,.2),11);
  pill(c,60,186,'10 °C · 1.000 m',C.ink,C,seg(S(1),.55,.7),10);
  if(wet>0){for(let i=0;i<4;i++){const h=1300+i*480;if(h>1000+2000*wet+200)break;cloud(c,XL(h)-34,Yh(h)-18,12,'#cbd5e1',.95)}
   for(let i=0;i<10;i++){const t=(S(2)*4+i/10)%1,h=1200+(i*230)%1600,[x,y]=[XL(h)-40,Yh(h)];path(c,[[x,y+30*t],[x-2,y+30*t+6]],'#60a5fa',1.6)}}
  pill(c,200,46,'0 °C · 3.000 m',C.blue,C,seg(S(2),.6,.75),10);pill(c,75,120,'Steigungsregen',C.blue,C,seg(S(2),.35,.5),10);
  pill(c,368,214,'30 °C',C.red,C,seg(S(3),.6,.75),11);pill(c,320,120,'Föhn: warm & trocken',C.red,C,seg(S(3),.7,.85),10);
  pill(c,200,20,'Regenschatten hinter dem Gebirge',C.ac,C,seg(S(4),.4,.55),10);
 },
 quiz:[
  {q:'Wie heißt die Seite eines Gebirges, die dem Wind zugewandt ist?',a:'Luv',o:['Lee','Föhn','Gipfel'],e:'Luv ist die Wind-Seite, Lee die windabgewandte Seite.'},
  {q:'Um wie viel Grad kühlt trockene, aufsteigende Luft pro 100 m ab?',a:'Um etwa 1 °C',o:['Um etwa 10 °C','Gar nicht','Um etwa 0,1 °C'],e:'Trockene Luft kühlt beim Aufsteigen um etwa 1 °C je 100 m ab.'},
  {q:'Was ist der Föhn?',a:'Ein warmer, trockener Fallwind auf der Leeseite',o:['Ein kalter, feuchter Regenwind auf der Luvseite','Ein starker Sturm über dem offenen Meer','Ein beständiger Wind in Richtung Äquator'],e:'Die absinkende Luft erwärmt sich stark – der Föhn ist warm und trocken.'},
  {q:'Luft mit 20 °C steigt trocken von 0 auf 1.000 m. Wie warm ist sie dann?',a:'10 °C',o:['0 °C','15 °C','30 °C'],e:'1.000 m = 10 × 100 m, also 10 °C kälter: 20 − 10 = 10 °C.'}
 ]
}
