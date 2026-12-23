/* Bereich 1: Karten & Orientierung */
{id:'himmelsrichtungen',area:'karten',title:'Himmelsrichtungen und Kompass',short:'Norden, Osten, Süden, Westen – und wie du sie findest.',
 steps:[
  {t:'Auf fast jeder Karte ist Norden oben und Süden unten. Norden und Süden liegen sich genau gegenüber.',d:7000},
  {t:'Osten liegt rechts, Westen links. Im Uhrzeigersinn heißt die Reihenfolge N – O – S – W. Merksatz: „Nie Ohne Seife Waschen“.',d:8500},
  {t:'Zwischen den vier Haupthimmelsrichtungen liegen die Nebenhimmelsrichtungen: Nordosten (NO), Südosten (SO), Südwesten (SW) und Nordwesten (NW).',d:8500},
  {t:'Die Sonne hilft dir beim Orientieren: Sie geht im Osten auf, steht mittags im Süden und geht im Westen unter. So ist es bei uns auf der Nordhalbkugel.',d:9500},
  {t:'Ein Kompass zeigt dir Norden. Seine Nadel ist ein kleiner Magnet und richtet sich nach dem Magnetfeld der Erde aus. Die rote Spitze zeigt nach Norden.',d:9000},
  {t:'Karte einnorden: Lege den Kompass auf die Karte und drehe die Karte, bis ihr Nordpfeil in dieselbe Richtung zeigt wie die Nadel. Jetzt passt die Karte zur Landschaft.',d:9500}
 ],
 merk:'Nie Ohne Seife Waschen – Norden, Osten, Süden, Westen im Uhrzeigersinn.',
 info:{was:'Himmelsrichtungen sagen dir, in welche Richtung etwas liegt. Es gibt vier Haupt- und vier Nebenhimmelsrichtungen.',
  wie:'Auf Karten ist Norden oben. Draußen helfen dir ein Kompass, der Stand der Sonne oder die Kompass-App im Handy.',
  bed:'Mit Himmelsrichtungen kannst du Wege beschreiben, Karten lesen und dich in fremder Umgebung zurechtfinden.',
  tipp:'Auf der Südhalbkugel steht die Sonne mittags im Norden. Und: Der magnetische Nordpol liegt nicht genau am geografischen Nordpol – der Kompass weicht deshalb etwas ab.'},
 draw(c,S,C,step){
  const cx=200,cy=140;
  if(step<=3){
   const k=1-.42*seg(S(3),0,.25);          // Windrose schrumpft für die Sonnenbahn
   const neb=seg(S(2),0,.4)*(1-seg(S(3),0,.2));
   c.save();c.translate(cx,cy);c.scale(k,k);
   const ring=seg(S(0),0,.25);
   c.globalAlpha=ring;circle(c,0,0,90,null,C.line,2);circle(c,0,0,4,C.ink);c.globalAlpha=1;
   if(neb>0){c.save();c.globalAlpha=neb;[['NO',1,-1],['SO',1,1],['SW',-1,1],['NW',-1,-1]].forEach(([t,sx,sy])=>{
     arrow(c,0,0,sx*48,sy*48,C.mut,2,8)});c.restore()}
   const n=seg(S(0),.1,.45),s=seg(S(0),.35,.7),o=seg(S(1),0,.3),w=seg(S(1),.2,.5);
   arrow(c,0,0,0,-90*n,C.red,4);arrow(c,0,0,0,90*s,C.ink,4);arrow(c,0,0,90*o,0,C.ink,4);arrow(c,0,0,-90*w,0,C.ink,4);
   c.restore();
   if(neb>0)[['NO',1,-1],['SO',1,1],['SW',-1,1],['NW',-1,-1]].forEach(([t,sx,sy])=>pill(c,cx+sx*62*k,cy+sy*62*k,t,C.mut,C,neb,11));
   const big=k>.8, lab=(a,b)=>big?a:b;
   pill(c,cx,cy-108*k,lab('N · Norden','N'),C.red,C,n,big?13:12);
   pill(c,cx,cy+108*k,lab('S · Süden','S'),C.ink,C,s,big?13:12);
   pill(c,cx+112*k+(big?18:0),cy,lab('O · Osten','O'),C.ink,C,o,big?13:12);
   pill(c,cx-112*k-(big?18:0),cy,lab('W · Westen','W'),C.ink,C,w,big?13:12);
   const ms=seg(S(1),.45,.7)*(1-seg(S(3),0,.15));
   pill(c,200,286,'Nie · Ohne · Seife · Waschen',C.ac,C,ms,12);
   if(step===3){const p=S(3),R=115;
    const arcA=seg(p,.15,.3);c.save();c.globalAlpha=arcA;c.setLineDash([4,6]);c.strokeStyle=C.gold;c.lineWidth=2;
    c.beginPath();c.arc(cx,cy,R,0,Math.PI);c.stroke();c.restore();
    const m=seg(p,.25,.75),a=m*Math.PI;           // Osten (0) → Süden → Westen (π)
    sun(c,cx+Math.cos(a)*R,cy+Math.sin(a)*R,10,C,arcA);
    pill(c,332,98,'Aufgang · Osten',C.gold,C,seg(p,.2,.3));
    pill(c,200,286,'Mittag · Süden',C.gold,C,seg(p,.45,.55));
    pill(c,68,98,'Untergang · Westen',C.gold,C,seg(p,.7,.8))}
  } else {
   const f=seg(S(4),0,.15), p5=S(5);
   const kc=1-.45*seg(p5,0,.2), r=95*kc, ccy=cy+8;
   if(step===5){                                    // Karte unter dem Kompass
    const rot=-.6*(1-seg(p5,.25,.65)), ma=seg(p5,.05,.25);
    c.save();c.globalAlpha=ma;c.translate(cx,ccy);c.rotate(rot);
    rr(c,-130,-90,260,180,10);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.lineWidth=2;c.stroke();
    c.strokeStyle=C.line;c.lineWidth=1;for(let x=-130;x<=130;x+=52){c.beginPath();c.moveTo(x,-90);c.lineTo(x,90);c.stroke()}
    for(let y=-90;y<=90;y+=45){c.beginPath();c.moveTo(-130,y);c.lineTo(130,y);c.stroke()}
    c.strokeStyle=C.blue;c.lineWidth=4;c.beginPath();c.moveTo(-130,40);c.bezierCurveTo(-60,10,-20,80,40,50);c.bezierCurveTo(80,30,100,-30,130,-50);c.stroke();
    c.fillStyle=C.green;c.globalAlpha*=.5;circle(c,-20,-52,20,C.green);c.globalAlpha=ma;
    arrow(c,-108,-40,-108,-80,C.red,3,9);c.fillStyle=C.red;c.font=`700 13px ${C.mono}`;c.textAlign='center';c.fillText('N',-108,-26);
    c.restore();
    pill(c,200,24,seg(p5,.65,.75)>0?'Karte eingenordet ✓':'Karte drehen …',seg(p5,.65,.75)>0?C.green:C.mut,C,ma);
   }
   c.save();c.globalAlpha=f;
   circle(c,cx,ccy,r+6,C.line);circle(c,cx,ccy,r,C.card,C.mut,2);
   for(let i=0;i<36;i++){const a=i*Math.PI/18,l=i%9===0?12:5;c.strokeStyle=i%9===0?C.ink:C.mut;c.lineWidth=i%9===0?2:1;
    c.beginPath();c.moveTo(cx+Math.sin(a)*(r-2),ccy-Math.cos(a)*(r-2));c.lineTo(cx+Math.sin(a)*(r-2-l*kc),ccy-Math.cos(a)*(r-2-l*kc));c.stroke()}
   c.fillStyle=C.mut;c.font=`700 ${Math.round(15*kc)+2}px ${C.mono}`;c.textAlign='center';c.textBaseline='middle';
   [['N',0],['O',90],['S',180],['W',270]].forEach(([t,d])=>{const a=d*Math.PI/180;c.fillStyle=t==='N'?C.red:C.mut;c.fillText(t,cx+Math.sin(a)*(r-28*kc),ccy-Math.cos(a)*(r-28*kc))});
   const q=S(4),wob=step===4?1.3*Math.exp(-4.5*q)*Math.cos(14*q):0;
   needle(c,cx,ccy,r*.62,wob,C);c.restore();
   if(step===4){pill(c,200,26,'Rote Spitze → Norden',C.red,C,seg(q,.45,.55));
    pill(c,200,276,'Die Erde wirkt wie ein großer Magnet',C.blue,C,seg(q,.6,.7),11)}
  }
 },
 quiz:[
  {q:'Wo geht die Sonne auf?',a:'Im Osten',o:['Im Westen','Im Süden','Im Norden'],e:'Die Sonne geht im Osten auf und im Westen unter.'},
  {q:'Wo steht die Sonne bei uns mittags?',a:'Im Süden',o:['Im Norden','Im Osten','Im Westen'],e:'Auf der Nordhalbkugel steht die Sonne mittags im Süden.'},
  {q:'Welche Himmelsrichtung liegt zwischen Süden und Westen?',a:'Südwesten',o:['Nordwesten','Südosten','Nordosten'],e:'Zwischen Süden und Westen liegt Südwesten (SW).'},
  {q:'Wohin zeigt die rote Spitze der Kompassnadel?',a:'Nach Norden',o:['Nach Süden','Nach Osten','Dorthin, wo du hinschaust'],e:'Die Nadel ist ein Magnet; ihre rote Spitze zeigt nach Norden.'},
  {q:'Was bedeutet „eine Karte einnorden“?',a:'Die Karte drehen, bis ihr Norden zum echten Norden zeigt',o:['Die Karte so falten, dass nur noch der nördliche Teil zu sehen ist','Auf der Karte den Nordpol suchen und mit einem Stift markieren','Die Karte so drehen, dass die Schrift gut zu lesen ist'],e:'Beim Einnorden drehst du die Karte, bis ihr Nordpfeil in dieselbe Richtung zeigt wie die Kompassnadel.'},
  {q:'Du gehst nach Norden und drehst dich nach rechts. Wohin gehst du jetzt?',a:'Nach Osten',o:['Nach Westen','Nach Süden','Nach Nordwesten'],e:'Im Uhrzeigersinn folgt auf Norden der Osten – rechts von Norden liegt Osten.'},
  {q:'Du schaust nach Osten. Was liegt hinter dir?',a:'Westen',o:['Süden','Norden','Nordosten'],e:'Osten und Westen liegen sich genau gegenüber.'},
  {q:'Auf der Südhalbkugel steht die Sonne mittags im …',a:'Norden',o:['Süden','Osten','Westen'],e:'Südlich des Äquators steht die Mittagssonne im Norden.'}
 ],
 gen:'richtung'
},
{id:'gradnetz',area:'karten',title:'Das Gradnetz: Breiten- und Längengrade',short:'Ein Netz aus gedachten Linien macht jeden Ort auffindbar.',
 steps:[
  {t:'Die Erde ist fast eine Kugel. Damit man jeden Ort auf ihr finden kann, legt man ein gedachtes Netz aus Linien über sie: das Gradnetz.',d:7500},
  {t:'Der Äquator teilt die Erde in die Nordhalbkugel und die Südhalbkugel. Er ist der Breitenkreis 0°.',d:7500},
  {t:'Parallel zum Äquator verlaufen die Breitenkreise. Man zählt sie bis 90° Nord am Nordpol und bis 90° Süd am Südpol.',d:8500},
  {t:'Die Längenkreise (Meridiane) laufen von Pol zu Pol. Der Nullmeridian (0°) führt durch Greenwich bei London.',d:8500},
  {t:'Vom Nullmeridian zählt man 180° nach Osten und 180° nach Westen. Breite und Länge zusammen ergeben die Koordinaten eines Ortes.',d:8500}
 ],
 merk:'Breitenkreise liegen quer wie die Sprossen einer Leiter, Längenkreise laufen der Länge nach von Pol zu Pol.',
 info:{was:'Das Gradnetz ist ein Netz aus gedachten Linien auf der Erde: Breitenkreise und Längenkreise.',
  wie:'Breitenkreise verlaufen parallel zum Äquator (0° bis 90° N oder S). Längenkreise laufen von Pol zu Pol (0° bis 180° O oder W).',
  bed:'Mit dem Gradnetz bekommt jeder Ort der Erde eine eindeutige Adresse – wichtig für Karten, Schiffe, Flugzeuge und GPS.',
  tipp:'Alle Längenkreise sind gleich lang. Die Breitenkreise werden zu den Polen hin immer kürzer – der Äquator ist der längste.'},
 draw(c,S,C,step){
  const cx=200,cy=150,r=110,a0=seg(S(0),0,.4);
  c.save();c.globalAlpha=a0;globe(c,cx,cy,r,C);c.restore();
  c.save();c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.clip();
  const lat=seg(S(2),0,.5);
  [30,60,-30,-60].forEach(d=>{const ph=d*Math.PI/180,y=cy-r*Math.sin(ph),w=r*Math.cos(ph);c.save();c.globalAlpha=lat;
   c.beginPath();c.ellipse(cx,y,w*lat,w*.12,0,0,Math.PI*2);c.strokeStyle=C.blue;c.lineWidth=1.5;c.stroke();c.restore()});
  const mer=seg(S(3),0,.5);
  [30,60].forEach(d=>{c.save();c.globalAlpha=mer;c.beginPath();c.ellipse(cx,cy,r*Math.sin(d*Math.PI/180),r*mer,0,0,Math.PI*2);c.strokeStyle=C.teal;c.lineWidth=1.5;c.stroke();c.restore()});
  if(mer>0)path(c,[[cx,cy-r*mer],[cx,cy+r*mer]],C.gold,3);
  const eq=seg(S(1),0,.4);if(eq>0)path(c,[[cx-r,cy],[cx-r+2*r*eq,cy]],C.red,3);
  c.restore();
  pill(c,350,cy,'Äquator 0°',C.red,C,seg(S(1),.3,.45));
  const hemi=seg(S(1),.45,.6)*(1-seg(S(2),0,.2));
  pill(c,cx,cy-45,'Nordhalbkugel',C.ink,C,hemi);pill(c,cx,cy+45,'Südhalbkugel',C.ink,C,hemi);
  [30,60].forEach((d,k)=>{const ph=d*Math.PI/180,x=cx+r*Math.cos(ph)+30,al=seg(S(2),.3+k*.1,.45+k*.1)*(1-seg(S(4),0,.2)*k);pill(c,x,cy-r*Math.sin(ph),d+'° N',C.blue,C,al,11);pill(c,x,cy+r*Math.sin(ph),d+'° S',C.blue,C,al,11)});
  circle(c,cx,cy-r,4,C.ink);circle(c,cx,cy+r,4,C.ink);
  pill(c,cx,cy-r-16,'Nordpol 90° N',C.ink,C,seg(S(2),.55,.7),11);
  pill(c,cx,cy+r+16,'Südpol 90° S',C.ink,C,seg(S(2),.55,.7)*(1-seg(S(3),.3,.4)),11);
  pill(c,cx,cy+r+16,'Nullmeridian 0° · Greenwich',C.gold,C,seg(S(3),.4,.55),11);
  if(mer>0){c.save();c.globalAlpha=mer;[30,60].forEach(d=>{const x=r*Math.sin(d*Math.PI/180);tag(c,cx+x,cy+22,d+'°O',C.teal,C);tag(c,cx-x,cy+22,d+'°W',C.teal,C)});c.restore()}
  const e5=seg(S(4),0,.4);
  if(e5>0){arrow(c,cx+66,cy-r-16,cx+66+100*e5,cy-r-16,C.teal,3,9);arrow(c,cx-66,cy-r-16,cx-66-100*e5,cy-r-16,C.teal,3,9)}
  pill(c,345,62,'Osten bis 180°',C.teal,C,seg(S(4),.35,.5),11);pill(c,55,62,'Westen bis 180°',C.teal,C,seg(S(4),.35,.5),11);
 },
 quiz:[
  {q:'Wie heißt der Breitenkreis 0°?',a:'Äquator',o:['Nullmeridian','Wendekreis','Polarkreis'],e:'Der Äquator ist der Breitenkreis 0° und teilt die Erde in Nord- und Südhalbkugel.'},
  {q:'Durch welchen Ort verläuft der Nullmeridian?',a:'Greenwich bei London',o:['Potsdam bei Berlin','Versailles bei Paris','Brooklyn in New York'],e:'Der Nullmeridian (0° Länge) führt durch die Sternwarte von Greenwich bei London.'},
  {q:'Wie viel Grad Breite hat der Nordpol?',a:'90° N',o:['180° N','0°','45° N'],e:'Die Breite zählt vom Äquator (0°) bis zu den Polen (90°).'},
  {q:'Welche Linien werden zu den Polen hin immer kürzer?',a:'Die Breitenkreise',o:['Die Längenkreise','Beide gleich','Keine'],e:'Breitenkreise werden zu den Polen kürzer; alle Längenkreise sind gleich lang.'},
  {q:'Bis zu wie viel Grad zählt man die Länge nach Osten?',a:'180°',o:['90°','360°','60°'],e:'Vom Nullmeridian zählt man 180° nach Osten und 180° nach Westen.'}
 ]
},
{id:'koordinaten',area:'karten',title:'Koordinaten ablesen – wo liegt Berlin?',short:'Breite und Länge ergeben die Adresse eines Ortes.',
 steps:[
  {t:'Koordinaten sind wie eine Adresse auf der Erde. Man nennt zuerst die Breite (Nord oder Süd), dann die Länge (Ost oder West).',d:7500},
  {t:'Suche Berlin. Gehe waagerecht zum linken Rand: Berlin liegt bei etwa 52,5° nördlicher Breite.',d:7500},
  {t:'Jetzt senkrecht nach unten zum Rand: Berlin liegt bei etwa 13,4° östlicher Länge.',d:7500},
  {t:'Zusammen: Berlin liegt bei 52,5° N, 13,4° O. Rom liegt bei 41,9° N, 12,5° O – also fast genau südlich von Berlin.',d:9000},
  {t:'Ein Grad wird in 60 Minuten geteilt. Statt 52,5° schreibt man deshalb oft 52° 30′ (52 Grad, 30 Minuten).',d:8000}
 ],
 merk:'Erst die Breite, dann die Länge: „Breit geht vor lang.“',
 info:{was:'Koordinaten geben die Lage eines Ortes im Gradnetz an: geografische Breite und geografische Länge.',
  wieT:'So geht’s',wie:'Vom Ort waagerecht zum Rand: Breite ablesen. Vom Ort senkrecht zum Rand: Länge ablesen. N/S und O/W nicht vergessen!',
  bed:'Mit Koordinaten findet jedes Navi, jedes Schiff und jedes Flugzeug sein Ziel – überall auf der Welt.',
  tipp:'Im Handy kannst du in der Karten-App lange auf einen Ort tippen – dann siehst du seine Koordinaten.'},
 draw(c,S,C,step){
  const X=l=>60+(l+10)*310/30, Y=b=>250-(b-35)*8.8;
  const g=seg(S(0),0,.4);c.save();c.globalAlpha=g;
  for(let l=-10;l<=20;l+=5){path(c,[[X(l),30],[X(l),250]],C.line,1);txt(c,X(l),266,Math.abs(l)+'°'+(l<0?'W':l>0?'O':''),C.mut,C,10)}
  for(let b=35;b<=60;b+=5){path(c,[[60,Y(b)],[370,Y(b)]],C.line,1);txt(c,32,Y(b),b+'°N',C.mut,C,10)}
  const cities=[['Berlin',13.4,52.5],['Rom',12.5,41.9],['Madrid',-3.7,40.4],['London',-0.1,51.5],['Paris',2.35,48.85]];
  cities.forEach(([n,l,b])=>{circle(c,X(l),Y(b),4,n==='Berlin'?C.red:C.ink);if(n==='London')txt(c,X(l)-8,Y(b)+5,n,C.ink,C,11,'right',600);else if(n==='Rom')txt(c,X(l)-13,Y(b)+1,n,C.ink,C,11,'right',600);else txt(c,X(l)+7,Y(b)-9,n,C.ink,C,11,'left',600)});
  c.restore();
  const bx=X(13.4),by=Y(52.5),s1=seg(S(1),0,.5),s2=seg(S(2),0,.5);
  if(s1>0){circle(c,bx,by,9*s1,null,C.red,2);dashed(c,[[bx,by],[bx-(bx-60)*s1,by]],C.red,2)}
  pill(c,60,by,'52,5° N',C.red,C,seg(S(1),.45,.6),11);
  if(s2>0)dashed(c,[[bx,by],[bx,by+(250-by)*s2]],C.red,2);
  pill(c,bx,238,'13,4° O',C.red,C,seg(S(2),.45,.6),11);
  pill(c,215,15,'Berlin: 52,5° N · 13,4° O',C.red,C,seg(S(3),0,.15)*(1-seg(S(4),0,.15)),11);
  const rx=X(12.5),ry=Y(41.9),s3=seg(S(3),.25,.6);
  if(s3>0){arrow(c,bx,by+10,bx+(rx-bx)*s3,by+10+(ry-by-20)*s3,C.gold,2.5,9);circle(c,rx,ry,9,null,C.gold,2)}
  pill(c,178,226,'Rom: 41,9° N · 12,5° O',C.gold,C,seg(S(3),.55,.7),11);
  pill(c,215,15,'52,5° = 52° 30′ (1° = 60′)',C.ac,C,seg(S(4),.1,.3),11);
 },
 quiz:[
  {q:'Was gibt man bei Koordinaten zuerst an?',a:'Die Breite',o:['Die Länge','Die Höhe','Die Zeitzone'],e:'Erst die Breite (N/S), dann die Länge (O/W).'},
  {q:'Rom liegt bei 41,9° N, 12,5° O, Berlin bei 52,5° N, 13,4° O. In welcher Richtung liegt Rom von Berlin aus?',a:'Fast genau im Süden',o:['Fast genau im Osten','Fast genau im Westen','Fast genau im Norden'],e:'Die Länge ist fast gleich, die Breite kleiner – also liegt Rom südlich.'},
  {q:'Wie schreibt man 52,5° in Grad und Minuten?',a:'52° 30′',o:['52° 50′','52° 5′','5° 25′'],e:'1° hat 60 Minuten. 0,5° sind also 30 Minuten.'},
  {q:'Welche Stadt liegt fast genau auf dem Nullmeridian?',a:'London',o:['Berlin','Rom','Madrid'],e:'Der Nullmeridian läuft durch Greenwich, einen Stadtteil von London.'}
 ],
 gen(){const b=pick([40,45,50,55]),l=pick([0,5,10,15]);const f=(b,l)=>`${b}° N, ${Math.abs(l)}° ${l<0?'W':'O'}`;
  const a=f(b,l),o=[...new Set([f(b+5>55?b-5:b+5,l),f(b,l+5>15?l-5:l+5),f(b,l===0?-5:-l),f(b-5<40?b+10:b-5,l)])].filter(x=>x!==a).slice(0,3);
  return{q:'Welche Koordinaten hat der rote Punkt?',a,o,e:`Waagerecht zum Rand: ${b}° N. Senkrecht zum Rand: ${Math.abs(l)}° ${l<0?'W':'O'}.`,
   pic:(c,C)=>{const X=x=>38+(x+5)*150/25,Y=y=>170-(y-35)*6;for(let x=-5;x<=20;x+=5){path(c,[[X(x),20],[X(x),170]],C.line,1);txt(c,X(x),184,Math.abs(x)+(x<0?'W':x>0?'O':''),C.mut,C,9)}
    for(let y=35;y<=60;y+=5){path(c,[[38,Y(y)],[188,Y(y)]],C.line,1);txt(c,18,Y(y),y+'N',C.mut,C,9)}circle(c,X(l),Y(b),6,C.red)}}}
},
{id:'massstab',area:'karten',title:'Der Maßstab: Strecken berechnen',short:'Wie weit ist es wirklich? Mit dem Maßstab rechnest du es aus.',
 steps:[
  {t:'Eine Karte ist eine verkleinerte Abbildung der Wirklichkeit. Der Maßstab sagt, wie stark verkleinert wurde – zum Beispiel 1 : 25.000.',d:8000},
  {t:'1 : 25.000 bedeutet: 1 cm auf der Karte sind 25.000 cm in Wirklichkeit. Das sind 250 m.',d:8000},
  {t:'Miss die Strecke auf der Karte mit dem Lineal: Von A nach B sind es 4 cm.',d:7000},
  {t:'Rechne: 4 cm × 25.000 = 100.000 cm. Das sind 1.000 m, also 1 km.',d:8500},
  {t:'Ein großer Maßstab (z. B. 1 : 5.000) zeigt eine kleine Fläche mit vielen Einzelheiten. Ein kleiner Maßstab (z. B. 1 : 1.000.000) zeigt eine große Fläche mit wenig Einzelheiten.',d:10000}
 ],
 merk:'Kartenstrecke × Maßstabszahl = echte Strecke. Dann umrechnen: cm ÷ 100 = m, m ÷ 1.000 = km.',
 info:{was:'Der Maßstab gibt an, wie stark eine Karte verkleinert ist, z. B. 1 : 25.000.',
  wieT:'So geht’s',wie:'Strecke auf der Karte in cm messen, mit der Maßstabszahl malnehmen und in m oder km umrechnen. Oder die Maßstabsleiste benutzen.',
  bed:'So weißt du, wie weit ein Weg wirklich ist – und wie lange du ungefähr brauchst.',
  tipp:'Trick: Bei 1 : 25.000 streichst du zwei Nullen und hast Meter pro cm: 250 m. Bei 1 : 100.000 sind es 1.000 m = 1 km pro cm.'},
 draw(c,S,C,step){
  if(step<4){
   const m=seg(S(0),0,.4);c.save();c.globalAlpha=m;
   rr(c,30,38,340,200,12);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.lineWidth=2;c.stroke();
   c.globalAlpha=m*.5;circle(c,300,90,26,C.green);circle(c,325,105,20,C.green);c.globalAlpha=m;
   c.strokeStyle=C.blue;c.lineWidth=5;c.beginPath();c.moveTo(30,215);c.bezierCurveTo(120,190,220,236,370,200);c.stroke();
   const A=[90,150],B=[310,150];
   c.fillStyle=C.ink;c.fillRect(A[0]-8,A[1]-6,16,12);path(c,[[A[0]-11,A[1]-6],[A[0],A[1]-16],[A[0]+11,A[1]-6]],null,0,true,C.ink);
   c.fillRect(B[0]-7,B[1]-8,14,14);path(c,[[B[0]-4,B[1]-8],[B[0],B[1]-26],[B[0]+4,B[1]-8]],null,0,true,C.ink);
   txt(c,A[0],A[1]+18,'A',C.ink,C,13);txt(c,B[0],B[1]+18,'B',C.ink,C,13);
   c.restore();
   pill(c,200,20,'Maßstab 1 : 25.000',C.ac,C,seg(S(0),.4,.55));
   const sb=seg(S(1),0,.4);if(sb>0){c.save();c.globalAlpha=sb;for(let i=0;i<4;i++){c.fillStyle=i%2?C.card:C.ink;c.fillRect(50+i*55,252,55,8)}c.strokeStyle=C.ink;c.strokeRect(50,252,220,8);
    ['0','250 m','500 m','750 m','1 km'].forEach((t,i)=>txt(c,50+i*55,276,t,C.mut,C,10));c.restore()}
   pill(c,355,256,'1 cm ≙ 250 m',C.ac,C,seg(S(1),.4,.55),10);
   const ru=seg(S(2),0,.5);if(ru>0){const y=182;c.save();rr(c,82,y-2,236*1,20,3);c.globalAlpha=.9*ru;c.fillStyle='#e2ad35';c.fill();c.globalAlpha=ru;
    for(let i=0;i<=40;i++){const x=90+i*5.5;if(x>90+220*ru)break;path(c,[[x,y-2],[x,y+(i%10===0?10:i%5===0?7:4)]],'#3a2a00',1)}
    for(let i=0;i<=4;i++)if(i*55<=220*ru)txt(c,90+i*55,y+13,String(i),'#3a2a00',C,9);c.restore()}
   pill(c,200,120,'4 cm',C.gold,C,seg(S(2),.5,.65)*(1-seg(S(3),0,.12)));
   pill(c,200,68,'4 cm × 25.000 = 100.000 cm',C.ac,C,seg(S(3),.1,.25),11);
   pill(c,200,96,'= 1.000 m = 1 km',C.ac,C,seg(S(3),.4,.55),11);
  } else {
   const a=seg(S(4),0,.3),b=seg(S(4),.3,.6);
   c.save();c.globalAlpha=a;rr(c,20,40,170,170,12);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.stroke();
   c.fillStyle=C.ink;c.fillRect(70,105,60,45);path(c,[[60,105],[100,75],[140,105]],null,0,true,C.red);
   c.fillStyle=C.card2;c.fillRect(95,128,12,22);c.fillRect(78,115,12,10);c.fillRect(112,115,12,10);
   c.globalAlpha=a*.6;circle(c,45,175,14,C.green);circle(c,160,170,16,C.green);c.globalAlpha=a;path(c,[[20,190],[190,190]],C.mut,6);c.restore();
   pill(c,105,226,'1 : 5.000',C.ac,C,a);pill(c,105,251,'großer Maßstab',C.ink,C,a,10);txt(c,105,273,'kleine Fläche,',C.mut,C,11,'center',700,a);txt(c,105,288,'viele Einzelheiten',C.mut,C,11,'center',700,a);
   c.save();c.globalAlpha=b;rr(c,210,40,170,170,12);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.stroke();
   c.strokeStyle=C.blue;c.lineWidth=2;c.beginPath();c.moveTo(215,180);c.bezierCurveTo(260,150,300,190,375,90);c.stroke();
   [[240,80],[300,70],[330,140],[260,130],[350,180],[230,190],[290,110]].forEach(([x,y])=>circle(c,x,y,3,C.ink));path(c,[[240,80],[300,70],[330,140]],C.mut,1);c.restore();
   pill(c,295,226,'1 : 1.000.000',C.ac,C,b);pill(c,295,251,'kleiner Maßstab',C.ink,C,b,10);txt(c,295,273,'große Fläche,',C.mut,C,11,'center',700,b);txt(c,295,288,'wenig Einzelheiten',C.mut,C,11,'center',700,b);
  }
 },
 quiz:[
  {q:'Was bedeutet der Maßstab 1 : 50.000?',a:'1 cm auf der Karte sind 500 m in Wirklichkeit',o:['1 cm auf der Karte sind 50 m in Wirklichkeit','1 cm auf der Karte sind 5 km in Wirklichkeit','1 cm auf der Karte sind 50 km in Wirklichkeit'],e:'50.000 cm = 500 m.'},
  {q:'Welche Karte zeigt mehr Einzelheiten?',a:'Eine Karte im Maßstab 1 : 5.000',o:['Eine Karte im Maßstab 1 : 1.000.000','Beide gleich viele','Das hängt vom Papier ab'],e:'Je kleiner die Maßstabszahl, desto größer der Maßstab – und desto mehr Einzelheiten.'},
  {q:'Wie viele Zentimeter hat ein Kilometer?',a:'100.000 cm',o:['1.000 cm','10.000 cm','1.000.000 cm'],e:'1 km = 1.000 m und 1 m = 100 cm, also 100.000 cm.'}
 ],
 gen(){const m=pick([10000,25000,50000,100000,200000]),cm=rnd(2,8),km=cm*m/100000;const F=v=>fmt(v,v%1?(v*10%1?2:1):0)+' km';
  const a=F(km),o=[...new Set([F(km*10),F(km/10),F(km*2),F(km/2)])].filter(x=>x!==a).slice(0,3);
  return{q:`Maßstab 1 : ${fmt(m)}. Auf der Karte misst du ${cm} cm. Wie lang ist die Strecke in Wirklichkeit?`,a,o,
   e:`${cm} cm × ${fmt(m)} = ${fmt(cm*m)} cm = ${fmt(cm*m/100)} m = ${a}.`}}
},
{id:'hoehenlinien',area:'karten',title:'Höhenlinien lesen',short:'Wie eine flache Karte Berge und Täler zeigt.',
 steps:[
  {t:'Ein Berg von der Seite: links ist er steil, rechts flach. Wie zeigt man so einen Berg auf einer flachen Karte?',d:7000},
  {t:'Stell dir vor, du schneidest den Berg alle 100 m waagerecht durch – wie eine Torte in Scheiben.',d:7500},
  {t:'Von oben gesehen werden die Schnittkanten zu Ringen. Das sind die Höhenlinien: Sie verbinden alle Punkte, die gleich hoch liegen.',d:9000},
  {t:'Liegen die Höhenlinien eng beieinander, ist der Hang steil. Liegen sie weit auseinander, ist er flach.',d:8000},
  {t:'Die Zahl an der Linie nennt die Höhe in Metern über dem Meeresspiegel. Der innerste Ring umschließt den Gipfel – hier 450 m.',d:8500}
 ],
 merk:'Eng = steil, weit = flach. Jede Höhenlinie verbindet Punkte gleicher Höhe.',
 info:{was:'Höhenlinien sind Linien auf einer Karte, die alle Punkte gleicher Höhe verbinden.',
  wie:'Geschlossene Ringe mit Zahlen daran (z. B. 100, 200, 300). Innen wird es höher. Abstand der Linien = Steilheit.',
  bed:'Du erkennst Berge, Täler und steile Hänge – wichtig beim Wandern, Radfahren und Planen von Straßen.',
  tipp:'Viele Karten färben die Höhen zusätzlich ein: Grün für tiefes Land, Gelb und Braun für Berge, Weiß für sehr hohe Gipfel.'},
 draw(c,S,C,step){
  const h=x=>x<60||x>340?0:x<150?450*(1-((150-x)/90)**2):450*(1-((x-150)/190)**2), Yp=v=>285-v*.25;
  const a=seg(S(0),0,.5);
  if(a>0){const pts=fn(x=>Yp(h(x)),20,20+360*a,90);c.save();path(c,[[20,285],...pts,[pts[pts.length-1][0],285]],null,0,true,C.green+'44');path(c,pts,C.green,3);c.restore();path(c,[[20,285],[380,285]],C.mut,1.5)}
  const lv=[100,200,300,400],cut=seg(S(1),0,.5);
  lv.forEach((L,i)=>{const y=Yp(L);if(cut>0){dashed(c,[[36,y],[36+344*cut,y]],C.ac,1.2);txt(c,8,y,String(L),C.mut,C,9,'left')}});
  const top=seg(S(2),0,.6);
  lv.forEach((L,i)=>{const q=Math.sqrt(1-L/450),xl=150-90*q,xr=150+190*q,cx=(xl+xr)/2,rx=(xr-xl)/2,ry=rx*.38,y=Yp(L);
   const t=seg(S(2),i*.12,i*.12+.35);if(t>0){c.save();c.globalAlpha=t;dashed(c,[[xl,y],[xl,80]],C.mut,1);dashed(c,[[xr,y],[xr,80]],C.mut,1);
    c.beginPath();c.ellipse(cx,80,rx,ry,0,0,Math.PI*2);c.strokeStyle=C.ac;c.lineWidth=2;c.stroke();c.restore()}
   const n=seg(S(4),.1+i*.08,.3+i*.08);if(n>0){c.save();c.globalAlpha=n;c.fillStyle=C.card;c.fillRect(xr-11,72,22,15);c.restore();txt(c,xr,80,String(L),C.ac,C,10)}});
  if(top>.5){txt(c,150,80,'▲',C.ink,C,12)}
  pill(c,150,16,'Gipfel 450 m',C.ac,C,seg(S(4),.5,.65),11);
  pill(c,80,150,'eng = steil',C.red,C,seg(S(3),.1,.3),11);pill(c,300,150,'weit = flach',C.green,C,seg(S(3),.4,.6),11);
  if(S(3)>0){const fo=1-seg(S(4),0,.15),t=seg(S(3),.1,.3)*fo;c.save();c.globalAlpha=t;path(c,[[72,80],[118,80]],C.red,3);c.restore();const u=seg(S(3),.4,.6)*fo;c.save();c.globalAlpha=u;path(c,[[215,80],[318,80]],C.green,3);c.restore()}
 },
 quiz:[
  {q:'Was verbindet eine Höhenlinie?',a:'Alle Punkte, die gleich hoch liegen',o:['Alle Gipfel eines Gebirges','Alle Orte mit gleichem Klima','Flüsse und Seen'],e:'Eine Höhenlinie verbindet Punkte gleicher Höhe über dem Meeresspiegel.'},
  {q:'Die Höhenlinien liegen sehr eng beieinander. Was bedeutet das?',a:'Der Hang ist steil',o:['Der Hang ist flach','Dort ist ein See','Dort ist ein Tal'],e:'Eng = steil, weit = flach.'},
  {q:'Ein Berg hat Höhenlinien bei 100, 200, 300 und 400 m. Wie hoch ist der Gipfel mindestens?',a:'Über 400 m',o:['Genau 100 m','Unter 300 m','1.000 m'],e:'Der Gipfel liegt innerhalb der 400-m-Linie, also höher als 400 m.'},
  {q:'Was bedeutet „ü. NHN“ hinter einer Höhenangabe?',a:'Über dem mittleren Meeresspiegel',o:['Über dem nächsten Nachbarort','Über dem Boden der Nordsee','Über dem Nullmeridian (0° Länge)'],e:'NHN heißt Normalhöhennull – das entspricht ungefähr dem mittleren Meeresspiegel. Früher schrieb man „ü. NN“ (Normalnull).'}
 ]
},
{id:'zeitzonen',area:'karten',title:'Zeitzonen: Warum es in New York früher ist',short:'Die Erde dreht sich – darum hat jeder Ort seine eigene Uhrzeit.',
 steps:[
  {t:'Die Erde dreht sich in 24 Stunden einmal um sich selbst. Die Seite zur Sonne hat Tag, die andere Nacht. Wir schauen von oben auf den Nordpol.',d:8500},
  {t:'360° geteilt durch 24 Stunden ergibt 15°. Alle 15° weiter nach Westen geht die Sonne eine Stunde später auf. So entstehen 24 Zeitzonen.',d:9000},
  {t:'Orte weiter im Osten sehen die Sonne früher. Ist in Berlin Mittag, geht in New York gerade erst die Sonne auf.',d:8500},
  {t:'Berlin hat die Mitteleuropäische Zeit (MEZ = UTC + 1), New York UTC − 5. Das sind 6 Stunden Unterschied: 12 Uhr in Berlin ist 6 Uhr in New York.',d:10000},
  {t:'Gegenüber vom Nullmeridian liegt bei etwa 180° die Datumsgrenze. Wer sie nach Westen überquert, springt einen Tag vor.',d:9000}
 ],
 merk:'15° Länge = 1 Stunde. Nach Osten: Uhr vorstellen. Nach Westen: Uhr zurückstellen.',
 info:{was:'Zeitzonen sind Gebiete mit derselben Uhrzeit. Die Erde ist in 24 Zeitzonen eingeteilt.',
  wieT:'So geht’s',wie:'Grundlage ist die Weltzeit UTC am Nullmeridian. Deutschland hat im Winter UTC + 1 (MEZ), im Sommer UTC + 2 (MESZ).',
  bed:'Ohne Zeitzonen wäre es in manchen Ländern mittags um 12 Uhr stockdunkel. So passt die Uhr zum Sonnenstand.',
  tipp:'Zeitzonengrenzen folgen oft Ländergrenzen. China hat trotz seiner Größe nur eine Zeitzone.'},
 draw(c,S,C,step){
  const cx=200,cy=150,r=95,a=seg(S(0),0,.3);
  c.save();c.globalAlpha=a;
  for(let i=-3;i<=3;i++)arrow(c,350,cy+i*22,cx+r+12,cy+i*22,C.gold,1.5,6);
  sun(c,372,cy,16,C);
  globe(c,cx,cy,r,C,C.card2);
  c.beginPath();c.arc(cx,cy,r,Math.PI/2,Math.PI*1.5);c.closePath();c.fillStyle='rgba(0,0,0,.38)';c.fill();
  circle(c,cx,cy,4,C.ink);c.restore();
  pill(c,cx+50,cy-58,'Tag',C.gold,C,seg(S(0),.3,.45)*(1-seg(S(2),0,.2)),11);pill(c,cx-50,cy-58,'Nacht',C.mut,C,seg(S(0),.3,.45)*(1-seg(S(2),0,.2)),11);
  const rot=seg(S(0),.4,.7);if(rot>0){c.save();c.strokeStyle=C.ink;c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,r+14,Math.PI*.95,Math.PI*.95-1.1*rot,true);c.stroke();
   const e=Math.PI*.95-1.1*rot;const ex=cx+Math.cos(e)*(r+14),ey=cy+Math.sin(e)*(r+14);arrow(c,ex+Math.sin(e)*-1,ey-Math.cos(e)*-1,ex+Math.sin(e)*8,ey-Math.cos(e)*8,C.ink,2.5,8);c.restore()}
  const sec=seg(S(1),0,.6);for(let i=0;i<24;i++){if(i/24>sec)break;const t=i*Math.PI/12;path(c,[[cx,cy],[cx+Math.cos(t)*r,cy+Math.sin(t)*r]],C.line,1)}
  pill(c,cx,24,'360° : 24 h = 15° pro Stunde',C.ac,C,seg(S(1),.5,.65)*(1-seg(S(3),0,.15)),11);
  const D=d=>[cx+Math.cos(d*Math.PI/180)*r*.8,cy+Math.sin(d*Math.PI/180)*r*.8];
  const be=D(0),ny=D(87),p2=seg(S(2),0,.3),p3=seg(S(2),.3,.6);
  if(p2>0){circle(c,be[0],be[1],6*p2,C.red)}pill(c,be[0]+10,be[1]-24,'Berlin · 12 Uhr',C.red,C,p2,11);
  if(p3>0){circle(c,ny[0],ny[1],6*p3,C.blue)}pill(c,ny[0],ny[1]+40,'New York · 6 Uhr',C.blue,C,p3,11);
  pill(c,cx,24,'MEZ = UTC+1 · New York = UTC−5',C.ac,C,seg(S(3),0,.2)*(1-seg(S(4),0,.15)),11);
  pill(c,cx-110,cy+70,'6 Stunden',C.ac,C,seg(S(3),.3,.45)*(1-seg(S(4),0,.15)),11);
  const g=seg(S(4),0,.4);if(g>0){const t0=13*Math.PI/180,t1=t0+Math.PI;path(c,[[cx,cy],[cx+Math.cos(t0)*r*g,cy+Math.sin(t0)*r*g]],C.gold,3);
   c.save();c.setLineDash([6,4]);path(c,[[cx,cy],[cx+Math.cos(t1)*r*g,cy+Math.sin(t1)*r*g]],C.red,3);c.restore()}
  pill(c,cx+40,cy+48,'0° Greenwich',C.gold,C,seg(S(4),.35,.5),10);
  pill(c,60,cy-50,'180° Datumsgrenze',C.red,C,seg(S(4),.45,.6),10);
 },
 quiz:[
  {q:'Um wie viel Grad dreht sich die Erde in einer Stunde?',a:'15°',o:['24°','10°','30°'],e:'360° : 24 Stunden = 15° pro Stunde.'},
  {q:'Wie viele Zeitzonen gibt es ungefähr?',a:'24',o:['12','36','360'],e:'Für jede Stunde des Tages eine: 24 Zeitzonen.'},
  {q:'Du fliegst von Berlin nach Osten. Was machst du mit der Uhr?',a:'Vorstellen',o:['Zurückstellen','Nichts','Um einen Tag zurückstellen'],e:'Im Osten geht die Sonne früher auf – die Uhr wird vorgestellt.'},
  {q:'Was passiert, wenn man die Datumsgrenze nach Westen überquert?',a:'Man springt einen Tag vor',o:['Man springt einen Tag zurück','Die Uhrzeit bleibt gleich','Man springt eine Stunde vor'],e:'Nach Westen über die Datumsgrenze: ein Tag vor (z. B. von Montag auf Dienstag).'}
 ],
 gen(){const cs=[['London',-1],['Moskau',2],['Dubai',3],['Tokio',8],['New York',-6],['Los Angeles',-9]];const[n,d]=pick(cs),h=rnd(6,20),f=x=>((x%24)+24)%24+' Uhr';
  const a=f(h+d),o=[...new Set([f(h-d),f(h+d+1),f(h+d-1),f(h+d+2)])].filter(x=>x!==a).slice(0,3);
  return{q:`In Berlin ist es ${h} Uhr (Winterzeit). Wie spät ist es in ${n}?`,a,o,e:`${n} liegt ${Math.abs(d)} Stunde${Math.abs(d)>1?'n':''} ${d>0?'vor':'hinter'} Berlin: ${h} ${d>0?'+':'−'} ${Math.abs(d)} = ${a}.`}}
},
{id:'kontinente',area:'karten',title:'Kontinente und Ozeane',short:'Sieben Kontinente, fünf Ozeane – der Blick auf die ganze Erde.',
 steps:[
  {t:'Die Erde ist ein blauer Planet: Rund 71 Prozent der Oberfläche sind Wasser, nur 29 Prozent sind Land.',d:8000},
  {t:'Die großen Landmassen heißen Kontinente. Meist zählt man sieben: Europa, Asien, Afrika, Nordamerika, Südamerika, Australien mit Ozeanien und die Antarktis.',d:9500},
  {t:'Asien ist mit Abstand der größte Kontinent, danach folgt Afrika. Europa ist der zweitkleinste, Australien der kleinste Kontinent.',d:9000},
  {t:'Europa und Asien hängen zusammen. Als Grenze gelten unter anderem das Uralgebirge und der Bosporus bei Istanbul. Beide zusammen nennt man Eurasien.',d:9500},
  {t:'Zwischen den Kontinenten liegen fünf Ozeane: Pazifik, Atlantik, Indischer Ozean, Südpolarmeer und Nordpolarmeer. Der Pazifik ist größer als alle Kontinente zusammen.',d:10000}
 ],
 merk:'7 Kontinente, 5 Ozeane. Größter Kontinent: Asien. Größter Ozean: Pazifik.',
 info:{was:'Kontinente (Erdteile) sind die großen zusammenhängenden Landmassen der Erde. Ozeane sind die großen Weltmeere dazwischen.',
  wie:'Suche zuerst Afrika in der Mitte der Karte. Nördlich davon liegt Europa, östlich Asien, westlich über dem Atlantik liegen Nord- und Südamerika.',
  bed:'Wer die Kontinente kennt, kann Länder, Klimazonen und Nachrichten aus aller Welt schnell einordnen.',
  tipp:'Auf flachen Weltkarten wirken Gebiete nahe den Polen zu groß. In Wirklichkeit ist Afrika rund 14-mal so groß wie Grönland.'},
 draw(c,S,C,step){
  const s=1.08,cx=200,cy=140,X=l=>cx+l*s,Y=b=>cy-b*s,o=seg(S(0),0,.3);
  c.save();c.globalAlpha=o;c.fillStyle='#1d4ed8';rr(c,4,36,392,204,10);c.fill();c.restore();
  const ord=['eu','as','af','na','sa','oz','an'];
  const oz=step===4?seg(S(4),0,.2):0;
  c.save();c.globalAlpha=o*(1-.55*oz);
  welt(c,cx,cy,s,k=>{if(step===0)return'#4d9a5a';if(step===1)return S(1)>ord.indexOf(k)*.11?KONT[k][1]:'#4d9a5a';
   if(step===2)return k==='as'||(k==='af'&&S(2)>.3)||(k==='eu'&&S(2)>.5)||(k==='oz'&&S(2)>.65)?KONT[k][1]:'#64748b';
   if(step===3)return k==='eu'||k==='as'?KONT[k][1]:'#64748b';return KONT[k][1]},'#0f172a');c.restore();
  if(step===0){const p=seg(S(0),.4,.8);c.fillStyle='#1d4ed8';c.fillRect(40,258,320*.71*p,24);c.fillStyle='#4d9a5a';c.fillRect(40+320*.71*p,258,320*.29*p,24);
   if(p>.95){txt(c,40+113,271,'71 % Wasser','#ffffff',C,12);txt(c,40+274,271,'29 % Land','#ffffff',C,12)}pill(c,200,20,'Der blaue Planet',C.blue,C,seg(S(0),.15,.3),12)}
  const L={eu:[8,73,'Europa'],as:[92,42,'Asien'],af:[20,4,'Afrika'],na:[-102,46,'Nordamerika'],sa:[-112,-18,'Südamerika'],oz:[134,-50,'Australien'],an:[0,-80,'Antarktis']};
  if(step===1){ord.forEach((k,i)=>{const[l,b,n]=L[k];pill(c,X(l),Y(b),n,C.ink,C,seg(S(1),i*.11,i*.11+.1),11)});pill(c,200,262,'7 Kontinente',C.ac,C,seg(S(1),.8,.9),13)}
  if(step===2){pill(c,X(92),Y(42),'1. Asien',C.ink,C,seg(S(2),.1,.2),12);pill(c,X(20),Y(4),'2. Afrika',C.ink,C,seg(S(2),.3,.4),12);pill(c,X(8),Y(73),'6. Europa',C.ink,C,seg(S(2),.5,.6),12);pill(c,X(134),Y(-50),'7. Australien',C.ink,C,seg(S(2),.65,.75),12);pill(c,200,262,'Rangfolge nach Fläche',C.mut,C,seg(S(2),.1,.2),11)}
  if(step===3){const u=seg(S(3),.25,.6);if(u>0)path(c,[[X(60),Y(69)],[X(60),Y(69-18*u)]],'#ffffff',4);if(S(3)>.5)circle(c,X(29),Y(41),5,'#ffffff','#0f172a',1.5);
   pill(c,X(10),Y(75),'Europa',C.blue,C,seg(S(3),.05,.2),12);pill(c,X(110),Y(42),'Asien',C.red,C,seg(S(3),.05,.2),12);pill(c,X(92),Y(75),'Ural',C.ink,C,seg(S(3),.35,.5),11);pill(c,X(-18),Y(30),'Bosporus',C.ink,C,seg(S(3),.5,.65),11);if(S(3)>.55)path(c,[[X(8),Y(34)],[X(26),Y(40)]],'#ffffff',1.5);pill(c,200,262,'Europa + Asien = Eurasien',C.ac,C,seg(S(3),.7,.85),12)}
  if(step===4){[['Pazifik',-140,2],['Atlantik',-32,24],['Indischer Ozean',76,-24],['Südpolarmeer',-10,-62],['Nordpolarmeer',0,84]].forEach(([n,l,b],i)=>pill(c,X(l),Y(b),n,C.blue,C,seg(S(4),.1+i*.13,.22+i*.13),11));pill(c,200,262,'5 Ozeane',C.ac,C,seg(S(4),.8,.9),13)}
 },
 quiz:[
  {q:'Welcher Kontinent ist der größte?',a:'Asien',o:['Afrika','Nordamerika','Europa'],e:'Asien ist mit rund 44 Millionen km² der größte Kontinent, danach folgt Afrika mit rund 30 Millionen km².'},
  {q:'Welcher Ozean ist der größte?',a:'Der Pazifik',o:['Der Atlantik','Der Indische Ozean','Das Nordpolarmeer'],e:'Der Pazifik ist größer als alle Kontinente zusammen.'},
  {q:'Wie viel Prozent der Erdoberfläche sind ungefähr Wasser?',a:'Etwa 71 Prozent',o:['Etwa 29 Prozent','Etwa 50 Prozent','Etwa 90 Prozent'],e:'Rund 71 Prozent sind Wasser, 29 Prozent sind Land.'},
  {q:'Welches Gebirge gilt als Grenze zwischen Europa und Asien?',a:'Der Ural',o:['Die Alpen','Der Himalaya','Die Anden'],e:'Der Ural verläuft in Russland von Norden nach Süden.'},
  {q:'Welcher Ozean liegt zwischen Europa und Nordamerika?',a:'Der Atlantik',o:['Der Pazifik','Der Indische Ozean','Das Südpolarmeer'],e:'Der Atlantik trennt Europa und Afrika von Nord- und Südamerika.'}
 ]
}
