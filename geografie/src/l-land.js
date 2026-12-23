/* Bereich 4: Landschaften & Gewässer */
{id:'fluss',area:'land',title:'Ein Fluss: vom Oberlauf zur Mündung',short:'Wie ein Fluss sein Tal formt – von der Quelle bis zum Meer.',
 steps:[
  {t:'Ein Fluss beginnt an der Quelle, oft im Gebirge, und fließt bis zur Mündung ins Meer. So sieht sein Weg von der Seite aus: oben steil, unten flach.',d:8500},
  {t:'Im Oberlauf ist das Gefälle groß und das Wasser schnell. Der Fluss gräbt sich tief in den Boden ein (Tiefenerosion). Es entsteht ein V-Tal.',d:9000},
  {t:'Im Mittellauf wird das Gefälle kleiner. Der Fluss trägt Sand und Kies mit und verbreitert sein Tal. Es entsteht ein Sohlental mit flachem Talboden.',d:9000},
  {t:'Im Unterlauf gibt es kaum noch Gefälle, das Wasser fließt langsam. Der Fluss schlängelt sich in großen Schleifen (Mäandern) und lagert Sand und Schlamm ab.',d:9500},
  {t:'An der Mündung trifft der Fluss aufs Meer. Lagert er viel Material ab, entsteht ein Delta wie beim Nil. Spült das Meer alles weg, entsteht eine Trichtermündung wie bei der Elbe.',d:10000}
 ],
 merk:'Oberlauf = schnell und V-Tal, Mittellauf = Sohlental, Unterlauf = langsam und Mäander.',
 info:{was:'Ein Fluss ist ein fließendes Gewässer von der Quelle bis zur Mündung. Er wird in Ober-, Mittel- und Unterlauf eingeteilt.',
  wie:'Achte auf die Talform: tief und eng (V-Tal), breit mit flachem Boden (Sohlental) oder weite Ebene mit Schleifen.',
  bed:'Flüsse formen Landschaften, liefern Wasser und sind wichtige Verkehrswege. Viele Städte liegen an Flüssen.',
  tipp:'Der längste Fluss Deutschlands ist der Rhein, der längste Fluss der Welt der Nil (je nach Messung auch der Amazonas).'},
 draw(c,S,C,step){
  const yp=x=>275-95*Math.exp(-(x-20)/80);
  c.fillStyle='#2563eb';c.fillRect(335,266,65,34);
  const a=seg(S(0),0,.5);if(a>0){const pts=fn(yp,20,20+320*a,80);path(c,[[20,290],...pts,[pts[pts.length-1][0],290]],null,0,true,'#7a6450');path(c,pts,'#3b82f6',3)}
  pill(c,55,168,'Quelle',C.blue,C,seg(S(0),.2,.35)*(1-seg(S(1),0,.15)),11);pill(c,362,248,'Mündung',C.blue,C,seg(S(0),.5,.65)*(1-seg(S(4),0,.15)),11);
  const sec=[[20,120,'Oberlauf',1,70],[120,240,'Mittellauf',2,200],[240,335,'Unterlauf',3,322]];
  sec.forEach(([x0,x1,n,k,px])=>{const v=seg(S(k),0,.3);if(v<=0)return;c.save();c.globalAlpha=v;path(c,fn(yp,x0,x1,30),C.gold,5);c.restore();pill(c,px,150,n,C.gold,C,v,11)});
  const box=(x,k)=>{const v=seg(S(k),.15,.4);if(v<=0)return 0;c.save();c.globalAlpha=v;rr(c,x,20,110,90,10);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.stroke();c.restore();return v};
  let v=box(20,1);if(v){c.save();c.globalAlpha=v;path(c,[[28,34],[67,98],[83,98],[122,34],[122,104],[28,104]],null,0,true,'#7a6450');path(c,[[64,94],[86,94],[83,98],[67,98]],null,0,true,'#3b82f6');c.restore();pill(c,75,124,'V-Tal',C.ink,C,v,10)}
  v=box(145,2);if(v){c.save();c.globalAlpha=v;path(c,[[153,34],[180,92],[220,92],[247,34],[247,104],[153,104]],null,0,true,'#7a6450');c.fillStyle='#3b82f6';c.fillRect(185,87,30,5);c.restore();pill(c,200,124,'Sohlental',C.ink,C,v,10)}
  v=box(270,3);if(v){c.save();c.globalAlpha=v;c.fillStyle='#4d7c0f';rr(c,272,22,106,86,8);c.fill();path(c,fn(y=>325+26*Math.sin((y-24)/13),24,106,60).map(([y,x])=>[x,y]),'#3b82f6',5);c.restore();pill(c,325,124,'Mäander',C.ink,C,v,10)}
  pill(c,300,190,'Delta (Nil)',C.blue,C,seg(S(4),.2,.35),11);pill(c,300,218,'Trichtermündung (Elbe)',C.blue,C,seg(S(4),.45,.6),10);
  if(step===1){for(let i=0;i<3;i++){const t=(S(1)*3+i/3)%1,x=25+90*t;circle(c,x,yp(x)-6,2.5,'#bfdbfe')}}
 },
 quiz:[
  {q:'Welche Talform entsteht typischerweise im Oberlauf?',a:'Ein V-Tal',o:['Ein U-Tal','Ein Delta','Eine Trichtermündung'],e:'Im Oberlauf gräbt sich der schnelle Fluss tief ein – es entsteht ein V-Tal.'},
  {q:'Wie nennt man die Schleifen eines Flusses im Unterlauf?',a:'Mäander',o:['Moränen','Deltas','Wasserfälle'],e:'Im flachen Unterlauf schlängelt sich der Fluss in Mäandern.'},
  {q:'Was entsteht, wenn ein Fluss an der Mündung viel Material ablagert?',a:'Ein Delta',o:['Ein V-Tal','Ein Gletscher','Ein Vulkan'],e:'Das abgelagerte Material bildet ein verzweigtes Delta – wie beim Nil.'},
  {q:'Wo fließt ein Fluss am schnellsten?',a:'Im Oberlauf',o:['Im Unterlauf','An der Mündung','Überall gleich'],e:'Im Oberlauf ist das Gefälle am größten – das Wasser fließt am schnellsten.'}
 ]
},
{id:'gletscher',area:'land',title:'Gletscher und Eiszeit',short:'Wie Eis ganze Täler formt.',
 steps:[
  {t:'Fällt in den Bergen mehr Schnee, als im Sommer schmilzt, wird er über viele Jahre zu Eis gepresst. So entsteht ein Gletscher.',d:8500},
  {t:'Das Eis ist so schwer, dass es langsam talabwärts fließt – je nach Gletscher wenige Zentimeter bis einige Meter am Tag.',d:8000},
  {t:'Der Gletscher schleift den Untergrund ab und nimmt Gestein mit. Aus einem V-Tal wird so ein breites U-Tal.',d:8500},
  {t:'Am Ende des Gletschers, der Gletscherzunge, schmilzt das Eis. Das mitgeführte Gestein bleibt als Wall liegen: die Moräne.',d:8500},
  {t:'In der letzten Eiszeit reichten Gletscher aus Skandinavien bis nach Norddeutschland. Sie hinterließen Seen, Hügel und große Felsbrocken, die Findlinge.',d:9500}
 ],
 merk:'Schnee → Firn → Eis. Gletscher formen U-Täler und hinterlassen Moränen.',
 info:{was:'Ein Gletscher ist eine große Masse aus Eis, die sich langsam bewegt.',
  wie:'Typisch sind U-förmige Täler, Moränenwälle und Gletscherseen – z. B. in den Alpen.',
  bed:'Gletscher sind riesige Süßwasserspeicher. Durch den Klimawandel schmelzen sie schnell.',
  tipp:'Die Seen in Mecklenburg-Vorpommern und Brandenburg sind Spuren der Eiszeit – genauso wie die Findlinge auf vielen Feldern.'},
 draw(c,S,C,step){
  const ys=x=>60+x*.5316;
  path(c,[[0,ys(0)],[380,ys(380)],[400,ys(380)],[400,300],[0,300]],C.ink,1,true,'#6b5a4a');
  const xt=40+220*seg(S(0),.1,.9);
  if(xt>45){const top=fn(x=>ys(x)-22*Math.min(1,(xt-x)/40),20,xt,40),bot=fn(ys,xt,20,20);path(c,[...top,...bot],'#93c5fd',1.5,true,'#dbeafe')}
  if(S(0)>0&&step===0){for(let i=0;i<12;i++){const t=(S(0)*2+i/12)%1;txt(c,20+(i*29)%140,10+t*60,'❄',C.ink,C,10)}}
  pill(c,290,30,'Schnee → Firn → Eis',C.blue,C,seg(S(0),.4,.55)*(1-seg(S(2),0,.15)),11);
  if(step>=1){const f=seg(S(1),0,.3);for(let i=0;i<4;i++){const t=((step===1?S(1):1)*2+i/4)%1,x=40+(xt-60)*t;c.save();c.globalAlpha=f;arrow(c,x,ys(x)-11,x+18,ys(x+18)-11,C.blue,2,6);c.restore()}}
  pill(c,120,150,'fließt talabwärts',C.blue,C,seg(S(1),.3,.45),11);
  const b=seg(S(2),0,.3);if(b>0){const m=seg(S(2),.3,.8);c.save();c.globalAlpha=b;rr(c,252,18,132,96,10);c.fillStyle=C.card2;c.fill();c.strokeStyle=C.line;c.stroke();
   const pts=fn(x=>{const q=Math.abs((x-262)/56-1);return 30+74*lerp(1-q,1-Math.pow(q,6),m)},262,374,60);
   path(c,[...pts,[374,110],[262,110]],null,0,true,'#7a6450');c.restore()}
  pill(c,318,128,'V-Tal → U-Tal',C.ink,C,seg(S(2),.5,.65),10);
  const mo=seg(S(3),0,.5);if(mo>0){c.save();c.globalAlpha=mo;for(let i=0;i<4;i++)circle(c,xt+6+i*7,ys(xt+6+i*7)-4-(i%2)*3,6,'#a8a29e');c.restore();
   const w=seg(S(3),.3,.8);if(w>0)path(c,fn(x=>ys(x)+2+3*Math.sin(x/6),xt+30,xt+30+(380-xt-30)*w,30),'#3b82f6',3)}
  pill(c,250,250,'Moräne',C.ink,C,seg(S(3),.4,.55),11);pill(c,350,290,'Schmelzwasser',C.blue,C,seg(S(3),.7,.85),10);
  const fi=seg(S(4),.4,.6);if(fi>0){c.save();c.globalAlpha=fi;circle(c,345,ys(345)-9,10,'#9ca3af');c.restore()}
  pill(c,120,200,'Eiszeit: Eis bis Norddeutschland',C.blue,C,seg(S(4),0,.2),10);pill(c,120,226,'Seen · Hügel · Findlinge',C.ink,C,seg(S(4),.3,.45),10);
 },
 quiz:[
  {q:'Welche Talform hinterlässt ein Gletscher?',a:'Ein U-Tal',o:['Ein V-Tal','Ein Delta','Einen Krater'],e:'Der Gletscher schleift das Tal breit aus – es entsteht ein U-Tal.'},
  {q:'Wie heißt der Wall aus Gestein, den ein Gletscher an seinem Ende hinterlässt?',a:'Moräne',o:['Mäander','Düne','Deich'],e:'Das mitgeführte Gestein bleibt als Moräne liegen.'},
  {q:'Was sind Findlinge?',a:'Große Felsbrocken, die Gletscher mitgebracht haben',o:['Glühende Gesteinsbrocken, die ein Vulkan ausgeworfen hat','Steine aus dem Weltall, die auf der Erde eingeschlagen sind','Felsen, die das Meer bei Sturm an Land gespült hat'],e:'Findlinge wurden vom Eis aus Skandinavien bis nach Norddeutschland transportiert.'},
  {q:'Wie entsteht Gletschereis?',a:'Schnee wird über viele Jahre zusammengepresst',o:['Meerwasser gefriert im Winter an der Küste','Regen gefriert in einer Nacht an den Felsen','Grundwasser steigt auf und gefriert im Tal'],e:'Aus Schnee wird Firn und schließlich festes Gletschereis.'}
 ]
},
{id:'gezeiten',area:'land',title:'Ebbe und Flut',short:'Warum das Meer zweimal am Tag kommt und geht.',
 steps:[
  {t:'An der Nordsee steigt und fällt das Wasser zweimal am Tag. Steigt es, nennt man das Flut. Fällt es, heißt es Ebbe. Zusammen sind das die Gezeiten.',d:9000},
  {t:'Schuld ist vor allem der Mond. Seine Anziehungskraft zieht das Wasser auf der ihm zugewandten Seite der Erde zu einem Flutberg.',d:8500},
  {t:'Auf der Gegenseite entsteht ein zweiter Flutberg, weil Erde und Mond um einen gemeinsamen Schwerpunkt kreisen. Dazwischen ist das Wasser niedrig.',d:9000},
  {t:'Die Erde dreht sich unter den beiden Flutbergen hindurch. Darum kommt an jedem Ort etwa alle 12 Stunden und 25 Minuten Hochwasser.',d:9000},
  {t:'Stehen Sonne, Erde und Mond in einer Linie (bei Neumond und Vollmond), verstärken sich die Kräfte: Springflut. Stehen sie im rechten Winkel, gibt es eine schwache Nippflut.',d:10500}
 ],
 merk:'Zweimal Flut, zweimal Ebbe pro Tag – der Mond zieht das Wasser an.',
 info:{was:'Gezeiten (Tiden) sind das regelmäßige Steigen und Fallen des Meeresspiegels.',
  wie:'Bei Ebbe fällt an der Nordsee das Wattenmeer trocken, bei Flut ist es wieder überspült.',
  bed:'Die Gezeiten bestimmen, wann Schiffe in Häfen fahren können und wann man durchs Watt wandern darf.',
  tipp:'Wattwanderungen nur mit Führung und Gezeitenkalender! Das Wasser kommt schneller zurück, als man denkt.'},
 draw(c,S,C,step){
  if(step===0){const p=S(0),lv=212+28*Math.cos(p*Math.PI*4);
   path(c,[[0,270],[400,160],[400,300],[0,300]],null,0,true,'#d6b46a');
   const xi=(270-lv)/110*400;c.save();c.globalAlpha=.85;path(c,[[0,lv],[xi,lv],[0,270]],null,0,true,'#2563eb');c.restore();
   c.fillStyle=C.ink;c.fillRect(60,150,4,120);for(let h=160;h<=260;h+=20){path(c,[[64,h],[72,h]],C.ink,1.5)}
   pill(c,250,40,lv<212?'Flut':'Ebbe',lv<212?C.blue:C.gold,C,seg(p,.05,.15),13);
   pill(c,250,70,'2 × Flut und 2 × Ebbe am Tag',C.mut,C,seg(p,.5,.65),10);return}
  const ex=170,ey=150;
  let ma=0,amp=1,sunA=0;if(step===4){ma=-Math.PI/2*seg(S(4),.55,.85);amp=1.35-0.75*seg(S(4),.55,.85);sunA=seg(S(4),0,.2)}
  const b1=step===1?seg(S(1),.2,.6):1,both=step===1?0:(step===2?seg(S(2),0,.5):1);
  c.save();c.translate(ex,ey);c.rotate(ma);c.beginPath();
  const rx=62+16*amp*(b1*(1-both)*.6+both),off=step===1?10*b1:0;
  c.ellipse(off,0,rx,58-3*amp*both,0,0,Math.PI*2);c.fillStyle='#3b82f6';c.fill();c.restore();
  circle(c,ex,ey,52,'#16a34a');c.save();c.globalAlpha=.5;circle(c,ex-12,ey-10,20,'#4d7c0f');circle(c,ex+15,ey+18,14,'#4d7c0f');c.restore();
  const mr=175-60*(step===4?seg(S(4),.55,.85):0),mx=ex+mr*Math.cos(ma),my=ey+mr*Math.sin(ma);circle(c,mx,my,14,'#cbd5e1');
  pill(c,mx,my+30,'Mond',C.mut,C,1,10);
  if(step===1){const v=seg(S(1),.3,.5);c.save();c.globalAlpha=v;for(let i=-1;i<=1;i++)arrow(c,ex+92,ey+i*14,mx-22,my+i*6,C.mut,1.5,6);c.restore();pill(c,ex+130,ey-40,'Anziehung',C.mut,C,v,10)}
  pill(c,ex+100,ey-70,'Flutberg',C.blue,C,step===1?seg(S(1),.5,.65):step<4?1:0,10);
  pill(c,ex-100,ey-70,'2. Flutberg',C.blue,C,step===2?seg(S(2),.4,.55):step===3?1:0,10);
  pill(c,ex,ey-88,'Niedrigwasser',C.gold,C,step===2?seg(S(2),.6,.75):0,10);
  if(step===3){const ph=-Math.PI*2*S(3),px=ex+52*Math.cos(ph),py=ey+52*Math.sin(ph),hi=Math.cos(ph)**2>.5;
   circle(c,px,py,6,C.red);pill(c,ex,24,hi?'Hochwasser':'Niedrigwasser',hi?C.blue:C.gold,C,1,12);pill(c,ex+120,280,'etwa alle 12 h 25 min',C.mut,C,seg(S(3),.2,.35),10)}
  if(step===4){c.save();c.globalAlpha=sunA;sun(c,26,ey,15,C);c.restore();
   const sp=1-seg(S(4),.5,.6),np=seg(S(4),.8,.9);pill(c,230,24,'Springflut: alle in einer Linie',C.blue,C,sunA*sp,10);pill(c,250,280,'Nippflut: rechter Winkel',C.gold,C,np,10)}
 },
 quiz:[
  {q:'Wie oft gibt es an der Nordsee ungefähr Hochwasser?',a:'Zweimal am Tag',o:['Einmal am Tag','Einmal in der Woche','Nur bei Sturm'],e:'Etwa alle 12 Stunden und 25 Minuten kommt das Hochwasser – also rund zweimal täglich.'},
  {q:'Was verursacht hauptsächlich die Gezeiten?',a:'Die Anziehungskraft des Mondes',o:['Der starke Wind über dem Meer','Die Strömungen im Erdmantel','Die Wärme des Meerwassers'],e:'Vor allem der Mond zieht das Wasser an und erzeugt die Flutberge.'},
  {q:'Wann ist der Tidenhub besonders groß (Springflut)?',a:'Wenn Sonne, Erde und Mond in einer Linie stehen',o:['Wenn der Mond nicht zu sehen ist, weil Wolken da sind','Wenn Sonne und Mond im rechten Winkel stehen','Immer im Sommer'],e:'Bei Neumond und Vollmond verstärken sich die Kräfte von Sonne und Mond.'},
  {q:'Wie heißt das Fallen des Wassers?',a:'Ebbe',o:['Flut','Brandung','Strömung'],e:'Steigendes Wasser = Flut, fallendes Wasser = Ebbe.'}
 ]
},
{id:'wueste',area:'land',title:'Wüsten: Wie sie entstehen',short:'Warum es an den Wendekreisen kaum regnet.',
 steps:[
  {t:'Am Äquator erhitzt die Sonne die Luft stark. Die warme Luft steigt auf, kühlt ab und regnet sich aus – hier wächst der Regenwald.',d:8500},
  {t:'Die nun trockene Luft strömt in großer Höhe nach Norden und Süden.',d:7000},
  {t:'Etwa bei den Wendekreisen sinkt sie wieder ab. Absinkende Luft erwärmt sich und nimmt Feuchtigkeit auf, statt sie abzugeben. Wolken lösen sich auf: Es regnet kaum.',d:10000},
  {t:'So liegen die großen Wüsten in der Nähe der Wendekreise, zum Beispiel die Sahara. Am Boden strömt die Luft als Passatwind zurück zum Äquator.',d:9000},
  {t:'Wüsten entstehen auch im Regenschatten von Gebirgen oder weit weg vom Meer, wie die Wüste Gobi. Typisch sind weniger als 250 mm Regen im Jahr und große Unterschiede zwischen Tag und Nacht.',d:10500}
 ],
 merk:'Aufsteigende Luft bringt Regen, absinkende Luft bringt Trockenheit.',
 info:{was:'Eine Wüste ist ein Gebiet mit sehr wenig Niederschlag und kaum Pflanzen.',
  wie:'Sand-, Kies- oder Felswüste; tagsüber oft sehr heiß, nachts kalt. Auch die Antarktis gilt wegen der Trockenheit als Wüste.',
  bed:'Menschen und Tiere müssen sich an Wassermangel anpassen – z. B. mit Oasen, Bewässerung oder Wanderungen.',
  tipp:'Nur etwa ein Fünftel der Sahara ist Sandwüste. Der größte Teil besteht aus Fels und Geröll.'},
 draw(c,S,C,step){
  const fade=step===4?1-.6*seg(S(4),0,.2):1;
  c.fillStyle='#7a6450';c.fillRect(20,250,360,30);
  txt(c,200,266,'Äquator','#ffffff',C,12);txt(c,335,266,'≈ 23° N','#ffffff',C,12);txt(c,65,266,'≈ 23° S','#ffffff',C,12);
  c.save();c.globalAlpha=fade;
  const r=seg(S(0),0,.5);if(r>0){[185,200,215].forEach(x=>arrow(c,x,240,x,240-150*r,C.red,2.5,8))}
  const t=seg(S(0),.3,.6);if(t>0){cloud(c,200,92,20,'#cbd5e1',t);if(step===0)for(let i=0;i<8;i++){const q=(S(0)*4+i/8)%1;path(c,[[175+i*7,112+q*40],[173+i*7,118+q*40]],'#60a5fa',1.6)}}
  const tr=seg(S(0),.5,.8);if(tr>0)[150,175,225,250].forEach(x=>{circle(c,x,236,10*tr,'#16a34a')});
  const h=seg(S(1),0,.6);if(h>0){arrow(c,220,62,220+100*h,62,C.mut,2.5,8);arrow(c,180,62,180-100*h,62,C.mut,2.5,8)}
  const d=seg(S(2),0,.6);if(d>0){arrow(c,335,72,335,72+160*d,C.orange,2.5,8);arrow(c,65,72,65,72+160*d,C.orange,2.5,8)}
  const ds=seg(S(3),0,.5);if(ds>0){[[310,8],[340,12],[365,7],[40,8],[70,12],[95,7]].forEach(([x,hh])=>{c.save();c.globalAlpha=ds*fade;c.beginPath();c.ellipse(x,250,20,hh,0,Math.PI,0);c.fillStyle='#e9c46a';c.fill();c.restore()})}
  const pa=seg(S(3),.3,.7);if(pa>0){arrow(c,315,240,315-80*pa,240,C.gold,2.5,8);arrow(c,85,240,85+80*pa,240,C.gold,2.5,8)}
  c.restore();
  pill(c,200,140,'aufsteigende Luft · Regen',C.red,C,seg(S(0),.6,.75)*(1-seg(S(1),0,.15)),10);
  pill(c,200,36,'trockene Höhenluft',C.mut,C,seg(S(1),.5,.65)*(1-seg(S(4),0,.15)),10);
  pill(c,335,150,'sinkt ab: kein Regen',C.orange,C,seg(S(2),.5,.65)*(1-seg(S(4),0,.15)),10);
  pill(c,335,200,'Sahara',C.gold,C,seg(S(3),.4,.55)*(1-seg(S(4),0,.15)),11);pill(c,200,222,'Passat',C.gold,C,seg(S(3),.6,.75)*(1-seg(S(4),0,.15)),10);
  pill(c,200,110,'Regenschatten von Gebirgen',C.ink,C,seg(S(4),.15,.3),10);pill(c,200,140,'weit weg vom Meer (Gobi)',C.ink,C,seg(S(4),.35,.5),10);pill(c,200,170,'unter 250 mm Regen im Jahr',C.ac,C,seg(S(4),.55,.7),10);
 },
 quiz:[
  {q:'Warum regnet es an den Wendekreisen so wenig?',a:'Dort sinkt trockene Luft ab und erwärmt sich',o:['Dort weht nie Wind','Dort ist die Sonne zu schwach','Dort gibt es keine Wolken am Himmel, weil Berge fehlen'],e:'Absinkende Luft erwärmt sich und nimmt Feuchtigkeit auf – Wolken lösen sich auf.'},
  {q:'Wie viel Niederschlag fällt in einer Wüste typischerweise?',a:'Weniger als 250 mm im Jahr',o:['Mehr als 2.000 mm im Jahr','Etwa 800 mm im Jahr','Genau 550 mm im Jahr'],e:'Wüsten erhalten meist weniger als 250 mm Niederschlag pro Jahr.'},
  {q:'Wie heißt der Wind, der am Boden von den Wendekreisen zum Äquator weht?',a:'Passat',o:['Föhn','Monsun','Mistral'],e:'Die Passatwinde wehen beständig in Richtung Äquator.'},
  {q:'Welche Wüste ist entstanden, weil sie sehr weit vom Meer entfernt liegt?',a:'Die Wüste Gobi',o:['Die Sahara','Die Namib','Die Antarktis'],e:'Die Gobi liegt mitten in Asien – feuchte Meeresluft erreicht sie kaum.'}
 ]
},
{id:'regenwald',area:'land',title:'Der tropische Regenwald: Stockwerkbau',short:'Ein Wald in Stockwerken – vom dunklen Boden bis zu den Baumriesen.',
 steps:[
  {t:'Im tropischen Regenwald ist es das ganze Jahr warm, etwa 25 °C, und es regnet fast jeden Tag. Die Pflanzen wachsen in Stockwerken übereinander.',d:8500},
  {t:'Ganz unten liegt die Krautschicht. Hier kommen nur etwa 1 bis 2 Prozent des Sonnenlichts an. Es ist dunkel, warm und feucht.',d:8500},
  {t:'Darüber folgt die Strauchschicht mit Sträuchern, Farnen und jungen Bäumen bis etwa 15 m Höhe.',d:7500},
  {t:'In 30 bis 40 m Höhe bilden die Baumkronen ein dichtes Kronendach. Es schluckt das meiste Licht. Hier leben die meisten Tiere.',d:8500},
  {t:'Einzelne Urwaldriesen ragen bis 60 m hoch heraus. Der Boden selbst ist nährstoffarm: Die Nährstoffe stecken in den Pflanzen. Wird gerodet, ist der Boden schnell ausgelaugt.',d:10500}
 ],
 merk:'Krautschicht – Strauchschicht – Kronendach – Urwaldriesen: je höher, desto heller.',
 info:{was:'Der tropische Regenwald wächst rund um den Äquator und ist das artenreichste Ökosystem der Erde.',
  wie:'Immergrüne Bäume, viele Stockwerke, Lianen und Pflanzen, die auf Bäumen wachsen. Die größten Regenwälder liegen am Amazonas, im Kongobecken und in Südostasien.',
  bed:'Regenwälder speichern riesige Mengen CO₂, beeinflussen das Klima und sind Heimat von über der Hälfte aller Tier- und Pflanzenarten.',
  tipp:'Durch Rodung für Weiden, Soja- und Palmölplantagen gehen jedes Jahr große Flächen verloren.'},
 draw(c,S,C,step){
  const Y=m=>270-m*3.75;
  c.fillStyle='#5b4636';c.fillRect(40,270,360,30);
  const a=seg(S(0),0,.3);c.save();c.globalAlpha=a;path(c,[[40,Y(0)],[40,Y(60)]],C.mut,1.5);[0,15,30,45,60].forEach(m=>{path(c,[[36,Y(m)],[44,Y(m)]],C.mut,1.5);txt(c,32,Y(m),m+' m',C.mut,C,9,'right')});c.restore();
  if(step===0)for(let i=0;i<16;i++){const t=(S(0)*3+i/16)%1;path(c,[[60+i*21,20+t*230],[58+i*21,28+t*230]],'#60a5fa',1.5)}
  const k=seg(S(1),0,.5);if(k>0)for(let x=55;x<390;x+=14){const h=5+((x*7)%6);path(c,[[x-5,270],[x,270-h*k*1.4],[x+5,270]],null,0,true,'#4d7c0f')}
  const s=seg(S(2),0,.5);if(s>0)[70,120,175,230,290,345].forEach((x,i)=>{const hh=(8+(i%3)*3)*s;c.fillStyle='#5b4636';c.fillRect(x-1.5,Y(hh),3,hh*3.75);circle(c,x,Y(hh),10+4*(i%2),'#3f8f3a')});
  const kr=seg(S(3),0,.5);if(kr>0){[90,150,210,270,330,375].forEach((x,i)=>{const hh=(30+(i%3)*4)*kr;c.fillStyle='#4a3a2c';c.fillRect(x-3,Y(hh),6,hh*3.75)});
   for(let x=70;x<=390;x+=26)circle(c,x,Y(33*kr)-4*Math.sin(x),20*kr,'#166534')}
  const u=seg(S(4),0,.45);if(u>0)[[120,58],[300,55]].forEach(([x,m])=>{const hh=m*u;c.fillStyle='#4a3a2c';c.fillRect(x-4,Y(hh),8,(hh-33)*3.75+4);c.beginPath();c.ellipse(x,Y(hh),34*u,14*u,0,0,Math.PI*2);c.fillStyle='#15803d';c.fill()});
  const li=seg(S(3),.6,.8);if(li>0){c.save();c.globalAlpha=li;arrow(c,385,30,385,250,C.gold,2,8);c.restore();tag(c,376,44,'100 %',C.gold,C,11,'right');tag(c,376,232,'1 %',C.gold,C,11,'right')}
  pill(c,300,30,'≈ 25 °C · fast täglich Regen',C.ac,C,seg(S(0),.3,.45)*(1-seg(S(3),.4,.6)),10);
  pill(c,250,252,'Krautschicht · 1–2 % Licht',C.green,C,seg(S(1),.4,.55),10);
  pill(c,300,205,'Strauchschicht bis 15 m',C.green,C,seg(S(2),.4,.55),10);
  pill(c,215,110,'Kronendach 30–40 m',C.green,C,seg(S(3),.4,.55),10);
  pill(c,210,40,'Urwaldriesen bis 60 m',C.green,C,seg(S(4),.35,.5),10);pill(c,220,288,'Boden: nährstoffarm',C.gold,C,seg(S(4),.6,.75),10);
 },
 quiz:[
  {q:'Wie viel Sonnenlicht erreicht ungefähr den Boden des Regenwaldes?',a:'Etwa 1 bis 2 Prozent',o:['Etwa 20 bis 30 Prozent','Etwa 50 bis 60 Prozent','Etwa 80 bis 90 Prozent'],e:'Das dichte Kronendach schluckt fast das ganze Licht.'},
  {q:'In welchem Stockwerk leben die meisten Tiere des Regenwaldes?',a:'Im Kronendach',o:['In der Krautschicht','Im Boden','In den Flüssen'],e:'Im Kronendach gibt es Licht, Blüten und Früchte – hier leben die meisten Tierarten.'},
  {q:'Warum ist der Boden nach einer Rodung schnell unfruchtbar?',a:'Die Nährstoffe steckten in den Pflanzen',o:['Nach der Rodung regnet es dort viele Jahre nicht mehr','Der Boden wird ohne Bäume sofort viel zu kalt','Die Tiere fressen alle Samen und Wurzeln im Boden'],e:'Der Regenwaldboden ist nährstoffarm – mit den Pflanzen verschwinden die Nährstoffe.'},
  {q:'Wie hoch können Urwaldriesen werden?',a:'Etwa 60 m',o:['Etwa 10 m','Etwa 200 m','Etwa 3 m'],e:'Einzelne Baumriesen überragen das Kronendach und erreichen rund 60 m.'}
 ]
},
{id:'deutschland',area:'land',title:'Deutschlands Landschaften',short:'Vier Großlandschaften von der Küste bis zu den Alpen.',
 steps:[
  {t:'Deutschland steigt von Norden nach Süden an. Man unterscheidet vier Großlandschaften: Norddeutsches Tiefland, Mittelgebirge, Alpenvorland und Alpen.',d:9500},
  {t:'Ganz im Norden liegt das Norddeutsche Tiefland mit den Küsten von Nordsee und Ostsee. Es ist flach und wurde von Gletschern der Eiszeit geformt.',d:9500},
  {t:'Südlich davon folgen die Mittelgebirge, zum Beispiel Harz, Eifel, Rhön und Schwarzwald. Sie sind sehr alt und durch Erosion abgerundet.',d:9500},
  {t:'Das Alpenvorland liegt zwischen der Donau und den Alpen: ein hügeliges Land mit vielen Seen, zum Beispiel dem Chiemsee.',d:9000},
  {t:'Ganz im Süden liegen die Alpen, ein junges Hochgebirge mit steilen Gipfeln. Der höchste Berg Deutschlands ist die Zugspitze mit 2.962 m.',d:9500}
 ],
 merk:'Von Nord nach Süd: Tiefland – Mittelgebirge – Alpenvorland – Alpen.',
 info:{was:'Großlandschaften sind große Gebiete mit ähnlicher Höhe und Oberflächenform. Deutschland hat vier davon.',
  wie:'Auf einer Karte mit Höhenfarben ist das Tiefland grün, die Mittelgebirge sind gelb bis braun und die Alpen dunkelbraun.',
  bed:'Die Landschaft bestimmt, wo Landwirtschaft, Tourismus, Windkraft oder Wintersport möglich sind.',
  tipp:'Der höchste Berg der deutschen Mittelgebirge ist der Feldberg im Schwarzwald mit 1.493 m. Die Grenzen in der Animation sind vereinfacht.'},
 draw(c,S,C,step){
  const o=seg(S(0),0,.25),COL=['#4d9a3f','#c79a3a','#8fae4a','#8a5a34'],N=['Tiefland','Mittelgebirge','Alpenvorland','Alpen'];
  const hot=k=>step===0?seg(S(0),.25+k*.15,.4+k*.15):step===k+1?1:.28;
  c.save();c.globalAlpha=o;const{X,Y}=deutschland(c,14,20,29);c.fillStyle=C.card2;c.fill();c.save();deutschland(c,14,20,29);c.clip();
  // vereinfachte Grenzen: Breite links → rechts
  for(let k=0;k<4;k++){c.globalAlpha=o*hot(k);glBand(c,X,Y,k,COL[k])}
  c.restore();c.globalAlpha=o;deutschland(c,14,20,29);c.strokeStyle=C.mut;c.lineWidth=1.5;c.stroke();c.restore();
  const pt=(l,b,n,k,dx=0,al='left')=>{const v=step===k?seg(S(k),.25,.4):0;if(v<=0)return;c.save();c.globalAlpha=v;circle(c,X(l),Y(b),3.5,C.ink,C.card,1);c.restore();tag(c,X(l)+(al==='left'?8:-8),Y(b)+dx,n,C.ink,C,11,al,v)};
  pt(8.6,54.0,'Nordsee',1,-14,'right');pt(12.3,54.25,'Ostsee',1,-10);pt(10,53.55,'Hamburg',1);pt(13.4,52.5,'Berlin',1,0,'right');
  pt(10.6,51.8,'Harz',2);pt(6.9,50.3,'Eifel',2);pt(10,50.5,'Rhön',2);pt(8,47.9,'Schwarzwald',2,-10);
  pt(12.45,47.88,'Chiemsee',3);pt(11.57,48.14,'München',3,-14,'right');pt(10.98,47.42,'Zugspitze',4,-14);
  // Profil Nord → Süd
  const x0=216,x1=392,by=214,h=u=>u<.36?3+1.5*Math.sin(u*40):u<.68?6+30*Math.abs(Math.sin((u-.36)*29.4))**.7:u<.84?16+3*Math.sin(u*50):16+92*Math.sin(Math.min(1,(u-.84)/.12)*Math.PI/2)*(.72+.28*Math.abs(Math.sin(u*70)));
  const p=seg(S(0),.2,.8),Bd=[0,.36,.68,.84,1];
  for(let k=0;k<4;k++){const a=Bd[k],b=Math.min(Bd[k+1],p);if(b<=a)continue;c.save();c.globalAlpha=step===0?1:step===k+1?1:.3;
   path(c,[[x0+(x1-x0)*a,by],...fn(u=>by-h(u),a,b,40).map(([u,y])=>[x0+(x1-x0)*u,y]),[x0+(x1-x0)*b,by]],null,0,true,COL[k]);c.restore()}
  path(c,[[x0,by],[x1,by]],C.mut,1.5);txt(c,x0,by+14,'Nord',C.mut,C,11,'left',700,o);txt(c,x1,by+14,'Süd',C.mut,C,11,'right',700,o);
  if(step===0)N.forEach((n,k)=>{const v=seg(S(0),.3+k*.15,.42+k*.15);pill(c,312,28+k*26,n,C.ink,C,v,11);c.save();c.globalAlpha=v;circle(c,240,28+k*26,7,COL[k]);c.restore()});
  else pill(c,304,40,N[step-1],C.ac,C,1,13);
  const T=['','flach · 0 bis 200 m','rund · bis 1.500 m','Hügel · 400 bis 800 m','steil · bis 2.962 m'];
  if(step)pill(c,304,70,T[step],C.mut,C,seg(S(step),.4,.55),11);
  pill(c,300,262,'Norden tief → Süden hoch',C.ac,C,step===0?seg(S(0),.85,.95):0,11);
 },
 quiz:[
  {q:'Welche Großlandschaft liegt ganz im Norden Deutschlands?',a:'Das Norddeutsche Tiefland',o:['Das süddeutsche Alpenvorland','Die deutschen Mittelgebirge','Die Alpen'],e:'Das Norddeutsche Tiefland reicht bis an die Küsten von Nordsee und Ostsee.'},
  {q:'Wie heißt der höchste Berg Deutschlands?',a:'Zugspitze',o:['Brocken','Feldberg','Watzmann'],e:'Die Zugspitze in den Alpen ist 2.962 m hoch.'},
  {q:'Warum sind die Mittelgebirge rund und nicht spitz?',a:'Sie sind sehr alt und wurden durch Erosion abgetragen',o:['Sie sind noch jung und wachsen erst seit kurzer Zeit','Sie bestehen aus Sand, den der Wind aufgeweht hat','Menschen haben die Gipfel für Straßen abgetragen'],e:'Wind, Wasser und Eis haben die Gipfel über viele Millionen Jahre abgerundet.'},
  {q:'Welches Gebirge gehört zu den deutschen Mittelgebirgen?',a:'Der Harz',o:['Der Ural','Die Pyrenäen','Die Karpaten'],e:'Der Harz mit dem Brocken (1.141 m) ist ein Mittelgebirge.'},
  {q:'Zwischen welchen beiden liegt das Alpenvorland?',a:'Zwischen Donau und Alpen',o:['Zwischen Nordsee und Elbe','Zwischen Harz und Ostsee','Zwischen Rhein und Eifel'],e:'Das Alpenvorland ist das hügelige Gebiet südlich der Donau.'}
 ]
}
