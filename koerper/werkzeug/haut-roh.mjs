// Gibt die nackte Haut (Punkte .pos, Dreiecke .idx) aus frau.glb aus; Eingabe für person-bauen.py
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder as D} from 'meshoptimizer';import {readFileSync,writeFileSync} from 'fs';
await D.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':D});
const M='modelle/';
// Haut roh ausgeben
const roh=async(f,w,o)=>{const d=await io.read(f);const P=[],N=[],I=[];let b=0;for(const n of d.getRoot().listNodes()){const m=n.getMesh();if(!m)continue;if(!w(n))continue;const mt=n.getWorldMatrix();for(const p of m.listPrimitives()){const a=p.getAttribute('POSITION'),v=[];for(let i=0;i<a.getCount();i++){a.getElement(i,v);for(let c=0;c<3;c++)P.push(mt[c]*v[0]+mt[4+c]*v[1]+mt[8+c]*v[2]+mt[12+c])}for(const i of p.getIndices().getArray())I.push(i+b);b+=a.getCount()}}writeFileSync(o+'.pos',new Float32Array(P));writeFileSync(o+'.idx',new Uint32Array(I));console.log(o,b,I.length/3)};
const unter=(n,s)=>{let p=n;while(p){if(p.getName()===s)return true;p=p.getParentNode()}return false};
await roh(M+'frau.glb',n=>unter(n,'skin'),'frau');
