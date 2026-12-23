/* Bereich 2: Planet Erde */
{id:'schalenbau',area:'erde',title:'Der Schalenbau der Erde',short:'Kruste, Mantel, Kern – ein Blick ins Innere der Erde.',
 steps:[
  {t:'Die Erde ist aufgebaut wie ein Pfirsich: dünne Haut, dickes Fruchtfleisch, harter Kern. Schneiden wir ein Stück heraus.',d:7500},
  {t:'Außen liegt die Erdkruste. Sie ist nur 5 bis 70 km dick – im Vergleich zur ganzen Erde dünner als die Schale eines Apfels.',d:8500},
  {t:'Darunter liegt der Erdmantel aus heißem Gestein, das sich ganz langsam bewegt wie zäher Teig. Er reicht bis in 2.900 km Tiefe.',d:8500},
  {t:'Dann folgt der äußere Kern aus flüssigem Eisen und Nickel. Er reicht bis in 5.100 km Tiefe.',d:7500},
  {t:'Ganz innen liegt der innere Kern. Er ist über 5.000 °C heiß, bleibt aber wegen des riesigen Drucks fest. Bis zum Mittelpunkt sind es 6.371 km.',d:9000}
 ],
 merk:'Von außen nach innen: Kruste – Mantel – äußerer Kern – innerer Kern. Je tiefer, desto heißer.',
 info:{was:'Die Erde besteht aus Schalen: Erdkruste, Erdmantel, äußerer Kern und innerer Kern.',
  wie:'Niemand war je dort. Forscher messen, wie sich Erdbebenwellen im Inneren ausbreiten – daraus kennen sie den Aufbau.',
  bed:'Die Hitze im Inneren treibt die Bewegung der Erdplatten an – und damit Vulkane, Erdbeben und Gebirge.',
  tipp:'Das tiefste Bohrloch der Welt (Kola, Russland) ist rund 12 km tief – nicht einmal durch die Kruste hindurch.'},
 draw(c,S,C,step){
  const cx=135,cy=150,R=120,ang0=-Math.PI/2,o=seg(S(0),.2,.7),a1=ang0+o*Math.PI/2;
  circle(c,cx,cy,R,'#2563eb');c.save();c.globalAlpha=.55;circle(c,cx-40,cy-30,38,'#16a34a');circle(c,cx+30,cy+50,30,'#16a34a');circle(c,cx-50,cy+70,22,'#16a34a');c.restore();
  if(o>0){const L=[[R,'#8a6a48',1],[112,'#e2622b',2],[65,'#f59e0b',3],[24,'#fde047',4]];
   c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R+1,ang0,a1);c.closePath();c.fillStyle=C.card;c.fill();
   L.forEach(([r,col,k])=>{const v=k===1?1:seg(S(k),0,.3);if(v<=0)return;c.save();c.globalAlpha=v;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,ang0,a1);c.closePath();c.fillStyle=col;c.fill();c.restore()})}
  const P=(r,yy,txt1,col,k)=>{const v=seg(S(k),.25,.45);if(v<=0)return;const a=-Math.PI/4,px=cx+r*Math.cos(a),py=cy+r*Math.sin(a);
   c.save();c.globalAlpha=v;path(c,[[px,py],[272,yy]],C.ink,1.2);circle(c,px,py,3,C.ink);c.restore();pill(c,335,yy,txt1,col,C,v,11)};
  P(116,38,'Erdkruste · 5–70 km',C.ink,1);P(88,92,'Erdmantel · bis 2.900 km',C.orange,2);P(44,150,'Äußerer Kern · flüssig',C.gold,3);P(12,205,'Innerer Kern · fest',C.gold,4);
  pill(c,330,232,'über 5.000 °C',C.red,C,seg(S(4),.45,.6),11);
  const rr2=seg(S(4),.55,.85);if(rr2>0){const a=Math.PI*.75;arrow(c,cx,cy,cx+Math.cos(a)*R*rr2,cy+Math.sin(a)*R*rr2,'#ffffff',2.5,8)}
  pill(c,80,282,'6.371 km bis zur Mitte',C.ink,C,seg(S(4),.8,.95),11);
 },
 quiz:[
  {q:'Welche Schale der Erde ist die dünnste?',a:'Die Erdkruste',o:['Der Erdmantel','Der äußere Kern','Der innere Kern'],e:'Die Kruste ist nur 5 bis 70 km dick – die anderen Schalen sind Tausende Kilometer dick.'},
  {q:'Woraus besteht der äußere Kern?',a:'Aus flüssigem Eisen und Nickel',o:['Aus festem Granit und Basalt','Aus gefrorenem Wasser und Gas','Aus zähem Gestein und Sand'],e:'Der äußere Kern ist flüssig und besteht vor allem aus Eisen und Nickel.'},
  {q:'Warum ist der innere Kern fest, obwohl er so heiß ist?',a:'Wegen des riesigen Drucks',o:['Weil er kalt ist','Weil er aus Eis besteht','Weil er hohl ist'],e:'Der enorme Druck der darüberliegenden Schichten hält das Eisen fest.'},
  {q:'Wie weit ist es ungefähr bis zum Erdmittelpunkt?',a:'6.371 km',o:['637 km','63.710 km','12 km'],e:'Der mittlere Erdradius beträgt rund 6.371 km.'}
 ]
},
{id:'platten',area:'erde',title:'Plattentektonik: Die Erde in Bewegung',short:'Die Erdkruste besteht aus Platten, die wandern.',
 steps:[
  {t:'Die Erdkruste ist kein ganzes Stück. Sie ist in große Platten zerbrochen – wie die Schale eines gekochten Eis. Es gibt 7 große und viele kleine Platten.',d:8500},
  {t:'Die Platten liegen auf dem zähen Erdmantel. Hitze aus dem Inneren erzeugt darin Strömungen. Sie bewegen die Platten – nur wenige Zentimeter im Jahr.',d:9000},
  {t:'Wo Platten auseinanderdriften, steigt Magma auf und bildet neuen Meeresboden – zum Beispiel am Mittelatlantischen Rücken.',d:8500},
  {t:'Wo Platten zusammenstoßen, taucht die schwerere Platte unter die andere ab. Dort entstehen Tiefseegräben, Gebirge und Vulkane.',d:8500},
  {t:'Wo Platten aneinander vorbeigleiten, verhaken sie sich. Lösen sie sich ruckartig, bebt die Erde – wie an der San-Andreas-Verwerfung in Kalifornien.',d:9000}
 ],
 merk:'Auseinander – zusammen – aneinander vorbei: So bewegen sich Platten an ihren Grenzen.',
 info:{was:'Plattentektonik ist die Lehre von der Bewegung der Erdplatten.',
  wie:'An den Plattengrenzen häufen sich Erdbeben und Vulkane. Auf einer Weltkarte erkennt man die Grenzen daran sehr gut.',
  bed:'Die Plattenbewegung formt die Erde: Kontinente wandern, Ozeane öffnen sich, Gebirge wachsen.',
  tipp:'Vor rund 250 Millionen Jahren hingen alle Kontinente zu einem Superkontinent zusammen: Pangäa. Afrika und Südamerika passen noch heute wie Puzzleteile zusammen.'},
 draw(c,S,C,step){
  const man=seg(S(0),0,.3);c.save();c.globalAlpha=man;c.fillStyle='rgba(226,98,43,.28)';c.fillRect(20,122,360,150);c.restore();
  const cv=seg(S(1),0,.4);
  if(cv>0){c.save();c.globalAlpha=cv;[[85,195,58,1],[210,195,52,-1],[325,195,52,1]].forEach(([x,y,r,dir])=>{c.beginPath();c.ellipse(x,y,r,52,0,0,Math.PI*2);c.strokeStyle=C.orange;c.lineWidth=2;c.setLineDash([5,5]);c.stroke();c.setLineDash([]);
    arrow(c,x+dir*12,y-52,x-dir*12,y-52,C.orange,2.5,8);arrow(c,x-dir*12,y+52,x+dir*12,y+52,C.orange,2.5,8)});c.restore()}
  pill(c,200,284,'Strömungen im Erdmantel',C.orange,C,seg(S(1),.35,.5)*(1-seg(S(4),0,.15)),11);
  const dv=seg(S(2),0,.4),cg=seg(S(3),0,.5),sp=dv*8;
  const col='#8a6a48';
  path(c,[[20,100],[148-sp,100],[148-sp,122],[20,122]],C.ink,1.5,true,col);
  const dip=cg;path(c,[[152+sp,100],[262,100],[262+40*dip,100+52*dip],[262+30*dip,108+52*dip],[248,122],[152+sp,122]],C.ink,1.5,true,col);
  path(c,[[268,100],[380,100],[380,122],[268,122]],C.ink,1.5,true,'#6b5640');
  if(cg>0){path(c,[[290,100],[325,100-38*cg],[360,100]],C.ink,1.5,true,'#6b5640');circle(c,325,100-38*cg,3*cg,'#ff5a1f')}
  if(dv>0){path(c,[[150-sp,122],[150,100+8*(1-dv)],[150+sp,122]],null,0,true,'#ff5a1f');arrow(c,120,90,95,90,C.ink,2.5,8);arrow(c,180,90,205,90,C.ink,2.5,8)}
  pill(c,150,62,'auseinander',C.red,C,seg(S(2),.35,.5),11);pill(c,150,38,'neuer Meeresboden',C.mut,C,seg(S(2),.45,.6),10);
  if(cg>0){arrow(c,370,90,345,90,C.ink,2.5,8)}
  pill(c,300,38,'zusammen: abtauchen',C.red,C,seg(S(3),.45,.6),11);pill(c,330,140,'Vulkan · Gebirge',C.mut,C,seg(S(3),.55,.7)*(1-seg(S(4),0,.15)),10);
  const tf=seg(S(4),0,.3);if(tf>0){c.save();c.globalAlpha=tf;rr(c,110,150,180,110,14);c.fillStyle=C.card;c.fill();c.strokeStyle=C.line;c.stroke();
   const sh=8*Math.sin(S(4)*30)*seg(S(4),.4,.6)*(1-seg(S(4),.7,.8));
   c.fillStyle=col;c.fillRect(130,170,140,36);c.fillStyle='#6b5640';c.fillRect(130,206,140,36);path(c,[[130,206],[270,206]],C.red,2.5);
   arrow(c,215+sh,188,165+sh,188,C.ink,3,9);arrow(c,185-sh,224,235-sh,224,C.ink,3,9);c.restore()}
  pill(c,200,282,'aneinander vorbei: Erdbeben',C.red,C,seg(S(4),.3,.45),11);
  pill(c,200,18,'Erdkruste = viele Platten',C.ink,C,seg(S(0),.3,.5)*(1-seg(S(2),0,.15)),11);
 },
 quiz:[
  {q:'Wie schnell bewegen sich Erdplatten ungefähr?',a:'Wenige Zentimeter pro Jahr',o:['Mehrere Meter pro Tag','Einige Kilometer pro Jahr','Gar nicht'],e:'Erdplatten wandern etwa so schnell, wie Fingernägel wachsen: wenige Zentimeter pro Jahr.'},
  {q:'Was treibt die Platten an?',a:'Strömungen im heißen Erdmantel',o:['Die Wellen und Gezeiten im Meer','Starke Winde in der Atmosphäre','Die Anziehungskraft des Mondes'],e:'Wärme aus dem Erdinneren erzeugt Strömungen im Mantel, die die Platten mitziehen.'},
  {q:'Was passiert, wo zwei Platten auseinanderdriften?',a:'Magma steigt auf und bildet neuen Meeresboden',o:['Die Gesteinsschichten falten sich zu einem Gebirge','Eine Platte taucht unter die andere Platte ab','Das Meer trocknet aus und wird zur Wüste'],e:'Am Mittelatlantischen Rücken entsteht so ständig neuer Ozeanboden.'},
  {q:'Wie hieß der Superkontinent, zu dem alle Kontinente einst gehörten?',a:'Pangäa',o:['Atlantis','Eurasien','Gondwana-Land'],e:'Vor rund 250 Millionen Jahren bildeten alle Kontinente zusammen Pangäa.'}
 ]
},
{id:'vulkan',area:'erde',title:'Wie ein Vulkan entsteht',short:'Von der Magmakammer bis zum Ausbruch.',
 steps:[
  {t:'Tief unter einem Vulkan liegt eine Magmakammer. Darin ist Magma: geschmolzenes Gestein, über 1.000 °C heiß.',d:7500},
  {t:'Magma ist leichter als das feste Gestein ringsum. Es steigt durch einen Kanal nach oben: den Schlot.',d:7500},
  {t:'Wird der Druck zu groß, bricht der Vulkan aus. Aus dem Krater fließt Lava – so heißt das Magma, sobald es an der Oberfläche ist.',d:8500},
  {t:'Dazu kommen Asche, Gase und Gesteinsbrocken. Sie werden oft kilometerhoch in die Luft geschleudert.',d:8000},
  {t:'Lava und Asche lagern sich nach jedem Ausbruch Schicht für Schicht ab. So wächst ein Schichtvulkan wie der Ätna immer höher.',d:8500}
 ],
 merk:'Magma unter der Erde, Lava an der Oberfläche.',
 info:{was:'Ein Vulkan ist eine Stelle, an der Magma aus dem Erdinneren an die Oberfläche tritt.',
  wie:'Typisch ist ein Berg mit Krater an der Spitze. Viele Vulkane liegen an Plattengrenzen, z. B. rund um den Pazifik („Feuerring“).',
  bed:'Ausbrüche sind gefährlich – aber Vulkanasche macht den Boden sehr fruchtbar. Darum leben viele Menschen an Vulkanen.',
  tipp:'Auch in Deutschland gab es Vulkane: Die Maare in der Eifel sind mit Wasser gefüllte Vulkantrichter.'},
 draw(c,S,C,step){
  c.fillStyle='#5b4636';c.fillRect(0,230,400,70);
  const cone=[[40,230],[185,85],[215,85],[360,230]];path(c,cone,C.ink,1.5,true,'#7a6450');
  const ly=seg(S(4),0,.6);if(ly>0){c.save();c.beginPath();c.moveTo(40,230);c.lineTo(185,85);c.lineTo(215,85);c.lineTo(360,230);c.closePath();c.clip();c.globalAlpha=ly;
   for(let i=1;i<6;i++){const d=i*24;c.strokeStyle=i%2?'#a38a70':'#4a3a2c';c.lineWidth=7;c.beginPath();c.moveTo(40+d*1.2,230);c.lineTo(185+d*.15,85+d);c.lineTo(215-d*.15,85+d);c.lineTo(360-d*1.2,230);c.stroke()}c.restore()}
  const ch=seg(S(0),0,.4);c.save();c.globalAlpha=ch;c.beginPath();c.ellipse(200,268,62,18,0,0,Math.PI*2);c.fillStyle='#ff5a1f';c.fill();c.restore();
  pill(c,325,268,'Magmakammer',C.orange,C,seg(S(0),.4,.55),11);
  const up=seg(S(1),0,.7);c.fillStyle='#3b2e24';c.fillRect(195,85,10,168);if(up>0){c.fillStyle='#ff5a1f';c.fillRect(195,252-167*up,10,167*up)}
  pill(c,255,160,'Schlot',C.orange,C,seg(S(1),.4,.6)*(1-seg(S(2),0,.15)),11);
  const er=seg(S(2),0,.6);if(er>0){const L=(x0,y0,x1,y1)=>path(c,[[x0,y0],[x0+(x1-x0)*er,y0+(y1-y0)*er]],'#ff5a1f',7);
   L(188,88,110,175);L(212,88,300,190);L(205,88,250,140);
   for(let i=0;i<6;i++){const t=(S(2)*4+i/6)%1;circle(c,200+(i-2.5)*6*t,85-60*t*(1-t)*2.5,3,'#ffb020')}}
  pill(c,345,170,'Lava',C.red,C,seg(S(2),.5,.65),11);pill(c,250,70,'Krater',C.ink,C,seg(S(2),.1,.25)*(1-seg(S(3),0,.15)),11);
  const as=seg(S(3),0,.7);if(as>0){[[200,60,22],[175,40,20],[225,38,22],[200,22,24],[160,18,16],[245,16,18]].forEach(([x,y,r],i)=>{const k=seg(as,i*.1,i*.1+.4);if(k>0){c.save();c.globalAlpha=.85*k;circle(c,x,y,r*k,'#8b8f98');c.restore()}});
   for(let i=0;i<5;i++){const t=(S(3)*3+i/5)%1;circle(c,200+(i-2)*30*t,85-70*t+60*t*t,3,'#3b2e24')}}
  pill(c,330,32,'Asche · Gase · Gestein',C.mut,C,seg(S(3),.45,.6),11);
  pill(c,70,120,'Schichtvulkan',C.ac,C,seg(S(4),.5,.65),11);
 },
 quiz:[
  {q:'Wie heißt Magma, sobald es an der Erdoberfläche austritt?',a:'Lava',o:['Asche','Bims','Granit'],e:'Unter der Erde heißt es Magma, an der Oberfläche Lava.'},
  {q:'Wie heißt der Kanal, durch den Magma aufsteigt?',a:'Schlot',o:['Krater','Kamin der Erde','Magmakammer'],e:'Durch den Schlot steigt das Magma von der Magmakammer zum Krater.'},
  {q:'Warum leben viele Menschen trotz der Gefahr an Vulkanen?',a:'Der Boden ist durch Vulkanasche sehr fruchtbar',o:['An Vulkanen gibt es niemals starke Erdbeben','Das Klima ist dort das ganze Jahr über kühl','Vulkane brechen nur ein einziges Mal aus'],e:'Vulkanische Böden sind reich an Mineralstoffen und sehr fruchtbar.'},
  {q:'Wie entsteht ein Schichtvulkan?',a:'Lava und Asche lagern sich Schicht für Schicht ab',o:['Wind weht über viele Jahre Sand zu einem hohen Berg auf','Zwei Platten schieben alte Meeresschichten zusammen','Ein Gletscher schiebt Gestein und Geröll zu einem Wall'],e:'Jeder Ausbruch legt eine neue Schicht auf – der Berg wächst.'}
 ]
},
{id:'erdbeben',area:'erde',title:'Erdbeben und Tsunami',short:'Warum die Erde bebt und wie ein Tsunami entsteht.',
 steps:[
  {t:'Zwei Gesteinsblöcke verhaken sich an einer Bruchstelle. Sie werden in entgegengesetzte Richtungen gedrückt – über Jahre baut sich eine riesige Spannung auf.',d:8500},
  {t:'Plötzlich reißt das Gestein. Der Ort im Inneren heißt Erdbebenherd (Hypozentrum). Der Punkt genau darüber an der Oberfläche heißt Epizentrum.',d:9000},
  {t:'Vom Herd laufen Erdbebenwellen in alle Richtungen. Am Epizentrum sind die Erschütterungen meist am stärksten – Häuser können einstürzen.',d:8500},
  {t:'Ein Seismograf zeichnet die Wellen auf. Die Stärke gibt man als Magnitude an: Jede Stufe mehr bedeutet etwa 32-mal so viel Energie.',d:9000},
  {t:'Bebt der Meeresboden, hebt er das ganze Wasser darüber an. Es entsteht ein Tsunami. Im flachen Wasser an der Küste türmt er sich zu riesigen Wellen auf.',d:9500}
 ],
 merk:'Herd unten in der Tiefe, Epizentrum oben genau darüber.',
 info:{was:'Ein Erdbeben ist eine Erschütterung der Erde, meist durch ruckartige Bewegungen an Plattengrenzen.',
  wie:'Erdbeben häufen sich an Plattengrenzen, z. B. in Japan, Italien, der Türkei oder Kalifornien.',
  bed:'Starke Beben zerstören Häuser und Straßen. Erdbebensichere Bauweise und Frühwarnsysteme retten Leben.',
  tipp:'Bei einem Beben: unter einen stabilen Tisch, Kopf schützen, weg von Fenstern. An der Küste nach einem Beben sofort höher gelegene Orte aufsuchen.'},
 draw(c,S,C,step){
  if(step<4){
   const g=seg(S(0),0,.3),top=120;c.save();c.globalAlpha=g;c.fillStyle='#7a6450';c.fillRect(20,top,175,170);c.fillStyle='#6b5640';c.fillRect(205,top,175,170);c.restore();
   const st=seg(S(0),.2,.9),br=S(1)>0?1:0,off=br*14*seg(S(1),0,.15);
   if(g>0){const bend=br?0:st*12;c.save();c.globalAlpha=g;
    path(c,fn(x=>205+(x<200?bend*Math.exp(-(((x-200)/50)**2))-off/2:-bend*Math.exp(-(((x-200)/50)**2))+off/2),20,195,30),'#f5c542',4);
    path(c,fn(x=>205+(x<200?bend*Math.exp(-(((x-200)/50)**2))-off/2:-bend*Math.exp(-(((x-200)/50)**2))+off/2),205,380,30),'#f5c542',4);c.restore()}
   if(g>0){c.save();c.setLineDash([6,4]);path(c,[[200,top],[200,290]],C.red,2);c.restore()}
   if(st>0&&!br){arrow(c,110,260,110,260-40*st,C.ink,3,9);arrow(c,290,150,290,150+40*st,C.ink,3,9);pill(c,200,60,'Spannung baut sich auf',C.red,C,seg(S(0),.5,.65),11)}
   const hz=[200,240];if(S(1)>0){const k=seg(S(1),0,.2);txt(c,hz[0],hz[1],'✸',C.red,C,26*k);circle(c,200,top,5*k,C.red)}
   pill(c,300,250,'Hypozentrum (Herd)',C.red,C,seg(S(1),.3,.45),11);pill(c,330,top-14,'Epizentrum',C.red,C,seg(S(1),.5,.65)*(1-seg(S(3),0,.15)),11);
   if(S(2)>0){c.save();c.beginPath();c.rect(20,top,360,170);c.clip();for(let i=0;i<4;i++){const r=((S(2)*3+i/4)%1)*190;c.globalAlpha=1-r/190;circle(c,hz[0],hz[1],r,null,C.red,2)}c.restore()}
   const shake=S(2)>0&&step===2?3*Math.sin(S(2)*80):0;
   [[150,1],[200,1],[250,1]].forEach(([x])=>{c.fillStyle=C.ink;c.fillRect(x-10+shake,top-20,20,20);path(c,[[x-13+shake,top-20],[x+shake,top-31],[x+13+shake,top-20]],null,0,true,C.red)});
   const sg=seg(S(3),0,.8);if(S(3)>0){c.save();c.globalAlpha=seg(S(3),0,.15);rr(c,20,12,360,70,10);c.fillStyle=C.card;c.fill();c.strokeStyle=C.line;c.stroke();c.restore();
    const pts=fn(x=>{const u=(x-30)/340;const amp=u<.3?2:u<.4?6:u<.6?28*Math.exp(-(((u-.5)/.07)**2))+4:3;return 47+amp*Math.sin(x*1.3)},30,30+340*sg,200);path(c,pts,C.red,1.5)}
   pill(c,200,150,'+1 Magnitude ≈ 32 × Energie',C.ac,C,seg(S(3),.6,.75),11);
  } else {
   const p=S(4);c.fillStyle='#5b4636';path(c,[[0,260],[300,250],[340,170],[400,150],[400,300],[0,300]],null,0,true,'#7a6450');
   const sea=x=>x<340;const wx=40+300*seg(p,.15,.9),wh=10+60*seg(p,.5,.95);
   const surf=fn(x=>{const base=130;const w=wh*Math.exp(-(((x-wx)/(22+20*(1-seg(p,.5,.95))))**2));return base-w},0,345,120);
   c.save();c.globalAlpha=.75;path(c,[[0,260],...surf,[345,175],[300,250]],null,0,true,'#2563eb');c.restore();path(c,surf,'#93c5fd',2.5);
   const q=seg(p,0,.15);if(q>0){txt(c,70,255,'✸',C.red,C,24*q);pill(c,70,285,'Seebeben',C.red,C,q,11)}
   [[360,150],[380,145]].forEach(([x,y])=>{c.fillStyle=C.ink;c.fillRect(x-6,y-14,12,14)});
   pill(c,250,40,'Tsunami',C.red,C,seg(p,.6,.75),13);
  }
 },
 quiz:[
  {q:'Wie heißt der Punkt an der Oberfläche genau über dem Erdbebenherd?',a:'Epizentrum',o:['Hypozentrum','Krater','Magmakammer'],e:'Das Epizentrum liegt senkrecht über dem Herd (Hypozentrum).'},
  {q:'Womit zeichnet man Erdbebenwellen auf?',a:'Mit einem Seismografen',o:['Mit einem Barometer','Mit einem Kompass','Mit einem Thermometer'],e:'Der Seismograf misst und zeichnet die Erschütterungen auf.'},
  {q:'Ein Beben hat Magnitude 7, ein anderes 6. Wie viel mehr Energie setzt das stärkere ungefähr frei?',a:'Etwa 32-mal so viel',o:['Doppelt so viel','Genauso viel','1.000-mal so viel'],e:'Jede Stufe auf der Magnitudenskala bedeutet etwa 32-mal mehr Energie.'},
  {q:'Was solltest du an der Küste nach einem starken Erdbeben tun?',a:'Sofort höher gelegene Orte aufsuchen',o:['Am Strand auf die nächste Welle warten','Im Keller eines Hauses Schutz suchen','Mit einem Boot aufs Meer hinausfahren'],e:'Ein Tsunami kann wenige Minuten nach dem Beben die Küste erreichen.'}
 ]
},
{id:'gebirge',area:'erde',title:'Wie Gebirge entstehen',short:'Wenn Platten zusammenstoßen, falten sich Berge auf.',
 steps:[
  {t:'Im Meer lagern sich über Millionen Jahre Schichten aus Sand, Schlamm und Kalk ab. Sie werden zu Gestein gepresst.',d:8000},
  {t:'Zwei Erdplatten bewegen sich aufeinander zu und drücken die Gesteinsschichten von beiden Seiten zusammen.',d:7500},
  {t:'Die Schichten werfen sich auf wie ein Teppich, den man zusammenschiebt: Es entstehen Falten. So wächst ein Faltengebirge.',d:8500},
  {t:'So sind die Alpen entstanden: Die Afrikanische Platte schiebt sich gegen die Eurasische Platte. Darum findet man hoch in den Alpen versteinerte Meerestiere.',d:9500},
  {t:'Gleichzeitig tragen Wind, Wasser und Eis die Berge ab. Diese Abtragung heißt Erosion. Schieben die Platten nicht weiter nach, werden Gebirge mit der Zeit flacher.',d:9000}
 ],
 merk:'Druck von der Seite + Schichten aus dem Meer = Faltengebirge.',
 info:{was:'Ein Faltengebirge entsteht, wenn Gesteinsschichten durch Plattenbewegung zusammengeschoben und aufgefaltet werden.',
  wie:'Gefaltete, schräge oder gebogene Gesteinsschichten an Felswänden. Beispiele: Alpen, Himalaya, Anden.',
  bed:'Gebirge beeinflussen Wetter und Klima, sind Wasserspeicher und Lebensraum – und wachsen teils heute noch.',
  tipp:'Der Himalaya mit dem Mount Everest (8.849 m) wächst noch immer, weil Indien gegen Asien drückt – etwa einige Millimeter pro Jahr.'},
 draw(c,S,C,step){
  const cmp=seg(S(1),0,1)*.6+seg(S(2),0,.8)*.4, A=90*seg(S(2),0,.9)+10*seg(S(3),0,.6)-28*seg(S(4),.1,.8), sq=45*cmp;
  const f=u=>Math.exp(-(((u-.5)/.17)**2))+.45*Math.exp(-(((u-.18)/.1)**2))+.45*Math.exp(-(((u-.82)/.1)**2));
  const X0=20+sq,X1=380-sq,cols=['#92400e','#ca8a04','#a16207','#d97706','#b45309'],grow=seg(S(0),0,.8);
  const water=1-seg(S(1),0,.3);if(water>0){c.save();c.globalAlpha=.5*water;c.fillStyle='#2563eb';c.fillRect(20,90,360,190);c.restore()}
  for(let i=0;i<5;i++){const v=seg(grow,i*.18,i*.18+.25);if(v<=0)continue;const top=x=>280-16*(i+1)*1-A*f((x-X0)/(X1-X0))-(16*i)*cmp*.5;
   const bot=x=>i===0?280:280-16*i-A*f((x-X0)/(X1-X0))-(16*(i-1))*cmp*.5;
   const tp=fn(top,X0,X1,80),bp=fn(bot,X0,X1,80).reverse();c.save();c.globalAlpha=v;path(c,[...tp,...bp],null,0,true,cols[i]);path(c,tp,'rgba(0,0,0,.35)',1);c.restore()}
  if(S(0)>0&&S(0)<1){for(let i=0;i<8;i++){const t=(S(0)*3+i/8)%1;circle(c,40+i*45,100+90*t,2,'#e5d3b3')}}
  const pu=seg(S(1),0,.3)*(1-seg(S(4),0,.2));if(pu>0){c.save();c.globalAlpha=pu;arrow(c,X0-60,220,X0-8,220,C.ink,4,11);arrow(c,X1+60,220,X1+8,220,C.ink,4,11);c.restore()}
  pill(c,200,40,'Druck von beiden Seiten',C.red,C,seg(S(1),.3,.45)*(1-seg(S(2),.6,.75)),11);
  pill(c,200,40,'Falten → Faltengebirge',C.ac,C,seg(S(2),.65,.8)*(1-seg(S(3),0,.15)),11);
  pill(c,80,70,'Afrikanische Platte',C.ink,C,seg(S(3),.1,.25)*(1-seg(S(4),0,.15)),10);pill(c,320,70,'Eurasische Platte',C.ink,C,seg(S(3),.2,.35)*(1-seg(S(4),0,.15)),10);
  pill(c,200,24,'Alpen',C.ac,C,seg(S(3),.35,.5)*(1-seg(S(4),0,.15)),12);
  emo(c,200,200-A*.9,'🐚',18,seg(S(3),.55,.7));
  if(S(4)>0){for(let i=0;i<10;i++){const t=(S(4)*2+i/10)%1,side=i%2?1:-1;circle(c,200+side*(30+90*t),120+150*t*t,2,'#e5d3b3')}
   txt(c,120,60,'💨',C.ink,C,18);txt(c,290,60,'🌧️',C.ink,C,18)}
  pill(c,200,24,'Erosion: Wind · Wasser · Eis',C.blue,C,seg(S(4),.3,.45),11);
 },
 quiz:[
  {q:'Wie entsteht ein Faltengebirge?',a:'Platten schieben Gesteinsschichten zusammen',o:['Lava und Asche türmen sich nach vielen Ausbrüchen auf','Gletscher schieben über lange Zeit große Steine zusammen','Wind weht über Millionen Jahre Sand zu Bergen auf'],e:'Der Druck von der Seite faltet die Schichten auf.'},
  {q:'Warum findet man hoch in den Alpen versteinerte Meerestiere?',a:'Die Gesteine entstanden im Meer und wurden aufgefaltet',o:['Das Meer reichte in der Eiszeit bis zu den Gipfeln hinauf','Vögel haben die Tiere vom Meer in die Berge getragen','Gletscher haben die Tiere von der Nordsee mitgebracht'],e:'Die Schichten lagerten sich im Meer ab und wurden später zu Bergen gefaltet.'},
  {q:'Welche beiden Platten haben die Alpen aufgefaltet?',a:'Afrikanische und Eurasische Platte',o:['Pazifische und Nordamerikanische Platte','Indische und Australische Platte','Antarktische und Südamerikanische Platte'],e:'Afrika schiebt sich nach Norden gegen Eurasien.'},
  {q:'Was bedeutet Erosion?',a:'Abtragung von Gestein durch Wind, Wasser und Eis',o:['Auffaltung von Gestein durch zwei Erdplatten','Aufstieg von Magma durch den Schlot eines Vulkans','Entstehung von neuem Boden tief im Meer'],e:'Erosion trägt Gestein ab – Berge werden flacher.'}
 ]
}
