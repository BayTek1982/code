"""Baut die Szene und rendert.
python scene.py gelaende.npz zielordner start ende schritt [prozent] [samples]"""
import bpy, numpy as np, math, sys, os, time
from mathutils import Vector
npz,out,a,b,st=sys.argv[1:6]; a,b,st=int(a),int(b),int(st)
pct=int(sys.argv[6]) if len(sys.argv)>6 else 100; spp=int(sys.argv[7]) if len(sys.argv)>7 else 24
FPS=30; SHOT=160            # 3 Einstellungen zu 160 Bildern, je 15 Bilder Ueberblendung
d=np.load(npz); H=d['H']; L=float(d['L']); T=d['T']; N=H.shape[0]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def mesh(name,V,F):
    m=bpy.data.meshes.new(name); m.vertices.add(len(V)); m.vertices.foreach_set("co",V.astype('f4').ravel())
    m.loops.add(F.size); m.loops.foreach_set("vertex_index",F.astype('i4').ravel())
    m.polygons.add(len(F)); m.polygons.foreach_set("loop_start",np.arange(0,F.size,F.shape[1],dtype='i4'))
    m.update(calc_edges=True); o=bpy.data.objects.new(name,m); sc.collection.objects.link(o); return o
x=np.linspace(-L/2,L/2,N); X,Y=np.meshgrid(x,x); V=np.stack([X,Y,H],-1).reshape(-1,3)
i=np.arange(N*N).reshape(N,N); F=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
ter=mesh("terrain",V,F); ter.data.shade_smooth()
class NT:
    def __init__(s,t): s.n,s.l=t.nodes,t.links
    def put(s,q,sock):
        if isinstance(q,bpy.types.NodeSocket): s.l.new(q,sock)
        elif isinstance(q,tuple): sock.default_value=(*q,1) if len(sock.default_value)==4 else q
        else: sock.default_value=q
    def m(s,op,*v):
        k=s.n.new("ShaderNodeMath"); k.operation=op
        for j,q in enumerate(v): s.put(q,k.inputs[j])
        return k.outputs[0]
    def ss(s,v,lo,hi):
        k=s.n.new("ShaderNodeMapRange"); k.interpolation_type='SMOOTHSTEP'; s.l.new(v,k.inputs[0]); k.inputs[1].default_value=lo; k.inputs[2].default_value=hi; return k.outputs[0]
    def mix(s,f,p,q):
        k=s.n.new("ShaderNodeMix"); k.data_type='RGBA'; s.put(f,k.inputs[0]); s.put(p,k.inputs[6]); s.put(q,k.inputs[7]); return k.outputs[2]
    def noise(s,vec,scale,det=8,w=None):
        k=s.n.new("ShaderNodeTexNoise"); k.inputs["Detail"].default_value=det
        if w is not None: k.noise_dimensions='4D'
        k.inputs["Scale"].default_value=scale
        if vec: s.l.new(vec,k.inputs["Vector"])
        return k
def newmat(n):
    M=bpy.data.materials.new(n); M.use_nodes=True; return M,NT(M.node_tree),M.node_tree.nodes["Principled BSDF"]
def haze(M,t,b,mist=1.0):
    """Luftperspektive + Bodennebel direkt im Material (viel schneller als echtes Volumen)."""
    cd=t.n.new("ShaderNodeCameraData"); g=t.n.new("ShaderNodeNewGeometry"); s=t.n.new("ShaderNodeSeparateXYZ"); t.l.new(g.outputs["Position"],s.inputs[0])
    dist=cd.outputs["View Distance"]
    air=t.m('SUBTRACT',1,t.m('EXPONENT',t.m('MULTIPLY',dist,-.0075)))
    low=t.m('EXPONENT',t.m('MULTIPLY',t.m('MAXIMUM',s.outputs[2],0),-2.6))
    nz=t.noise(g.outputs["Position"],.45,2)
    gm=t.m('MULTIPLY',t.m('MULTIPLY',low,t.ss(nz.outputs[0],.38,.68)),t.m('MULTIPLY',t.ss(dist,5,22),.75*mist))
    fac=t.m('MINIMUM',t.m('ADD',air,gm),.93)
    e=t.n.new("ShaderNodeEmission"); t.put(t.mix(t.ss(s.outputs[0],-14,10),(1.0,.62,.34),(.46,.60,.86)),e.inputs[0]); e.inputs[1].default_value=.75
    ms=t.n.new("ShaderNodeMixShader"); t.l.new(fac,ms.inputs[0]); t.l.new(b.outputs[0],ms.inputs[1]); t.l.new(e.outputs[0],ms.inputs[2])
    t.l.new(ms.outputs[0],M.node_tree.nodes["Material Output"].inputs[0])
# Gelaende
M,t,p=newmat("terrain"); p.inputs["Roughness"].default_value=.9; p.inputs["Specular IOR Level"].default_value=.2
g=t.n.new("ShaderNodeNewGeometry"); P=g.outputs["Position"]
sp=t.n.new("ShaderNodeSeparateXYZ"); t.l.new(P,sp.inputs[0]); sn=t.n.new("ShaderNodeSeparateXYZ"); t.l.new(g.outputs["Normal"],sn.inputs[0])
n1=t.noise(P,1.3,6).outputs[0]; n2=t.noise(P,9,5).outputs[0]; z=sp.outputs[2]; up=sn.outputs[2]
hn=t.m('ADD',z,t.m('MULTIPLY',t.m('SUBTRACT',n1,.5),2.2))
rock=t.mix(t.ss(n2,.3,.7),(.085,.075,.07),(.27,.235,.21))
rock=t.mix(t.ss(n1,.4,.65),rock,(.17,.15,.14))
grass=t.mix(t.ss(n2,.3,.7),(.03,.055,.015),(.12,.14,.04))
c=t.mix(t.m('MULTIPLY',t.ss(up,.6,.82),t.m('SUBTRACT',1,t.ss(hn,1.9,3.0))),rock,grass)
snow=t.m('MULTIPLY',t.ss(t.m('ADD',up,t.m('MULTIPLY',t.m('SUBTRACT',n2,.5),.35)),.42,.56),t.ss(hn,2.2,3.1))
c=t.mix(snow,c,(.88,.90,.94))
c=t.mix(t.ss(z,.09,.02),c,(.30,.28,.24)); t.l.new(c,p.inputs["Base Color"])
bp=t.n.new("ShaderNodeBump"); bp.inputs["Distance"].default_value=.05; t.put(t.m('SUBTRACT',.55,t.m('MULTIPLY',snow,.4)),bp.inputs["Strength"])
t.l.new(t.noise(P,16,5).outputs[0],bp.inputs["Height"]); t.l.new(bp.outputs[0],p.inputs["Normal"]); haze(M,t,p); ter.data.materials.append(M)
# Baeume: Tannen aus gezackten Kegelringen, als Instanzen
r=np.random.default_rng(1)
def tree(k,tiers,seg):
    vs=[];fs=[];R=np.random.default_rng(k)
    for q in range(tiers):
        f=q/tiers; z0=.12+.80*f; rad=.21*(1-f)**.85+.012; top=len(vs); vs.append((0,0,z0+.24*(1-.4*f)*8/tiers))
        ph=R.random()*6
        for s in range(seg*2):
            an=ph+s*math.pi/seg; rr=rad*((1.0+.25*R.random()) if s%2==0 else .5); vs.append((rr*math.cos(an),rr*math.sin(an),z0-(.05 if s%2==0 else -.02)*(1.2-f)))
        fs+=[(top,top+1+s,top+1+(s+1)%(seg*2)) for s in range(seg*2)]
    return np.array(vs),np.array(fs)
M,t,p=newmat("tree"); p.inputs["Roughness"].default_value=.8; p.inputs["Specular IOR Level"].default_value=.2
oi=t.n.new("ShaderNodeAttribute"); oi.attribute_name="rnd"; t.l.new(t.mix(oi.outputs["Fac"],(.012,.032,.012),(.055,.085,.022)),p.inputs["Base Color"]); haze(M,t,p)
# Alle Baeume als ein festes Netz: der Aufbau faellt so nur einmal an, nicht pro Bild
T=T[T[:,1]>-19]; path=np.array([(.5,-19),(.4,-15),(-.9,-11),(-.4,-7),(-1.5,-4.5),(1,-2.2)])
near=np.min(np.hypot(T[:,None,0]-path[:,0],T[:,None,1]-path[:,1]),1)
for lod,(Q0,tiers,seg) in enumerate(((T[near<3.2],8,8),(T[(near>=3.2)&(near<8)],5,5),(T[near>=8],3,4))):
    kind=r.integers(0,4,len(Q0))
    for k in range(4):
        Q=Q0[kind==k]; n=len(Q)
        if not n: continue
        s_=r.uniform(.14,.30,n)*np.clip(1.15-Q[:,2]*.18,.6,1.15); an=r.uniform(0,6.28,n); tv,tf=tree(k+lod*9,tiers,seg)
        ca,sa=np.cos(an)[:,None],np.sin(an)[:,None]
        VV=np.stack([(tv[:,0]*ca-tv[:,1]*sa)*s_[:,None]+Q[:,:1],(tv[:,0]*sa+tv[:,1]*ca)*s_[:,None]+Q[:,1:2],tv[:,2]*s_[:,None]+Q[:,2:3]-.012],-1).reshape(-1,3)
        FF=(tf[None]+(np.arange(n)*len(tv))[:,None,None]).reshape(-1,3)
        ob=mesh(f"trees{lod}{k}",VV,FF); at=ob.data.attributes.new("rnd",'FLOAT','POINT'); at.data.foreach_set("value",np.repeat(r.random(n),len(tv)).astype('f4')); ob.data.materials.append(M)
print("trees",(near<3.2).sum(),((near>=3.2)&(near<8)).sum(),(near>=8).sum(),flush=True); del T,VV,FF,V,F
def clock(t,k):
    """Zeit aus der (gleichmaessigen) Kamerafahrt: jede andere Aenderung kostet pro Bild ~15 s Neuaufbau."""
    v=t.n.new("ShaderNodeVectorTransform"); v.vector_type='POINT'; v.convert_from='CAMERA'; v.convert_to='WORLD'; v.inputs[0].default_value=(0,0,0)
    q=t.n.new("ShaderNodeSeparateXYZ"); t.l.new(v.outputs[0],q.inputs[0]); return t.m('MULTIPLY',t.m('ADD',q.outputs[1],t.m('MULTIPLY',q.outputs[0],.8)),k)
# Wasser
wo=mesh("water",np.array([(-L/2,-L/2,0),(L/2,-L/2,0),(L/2,L/2,0),(-L/2,L/2,0)]),np.array([[0,1,2,3]]))
M,t,p=newmat("water"); p.inputs["Base Color"].default_value=(.006,.115,.12,1); p.inputs["Roughness"].default_value=.04
g=t.n.new("ShaderNodeNewGeometry"); wn=t.noise(g.outputs["Position"],22,3,w=0); t.l.new(clock(t,.65),wn.inputs["W"])
bp=t.n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value=.10; bp.inputs["Distance"].default_value=.012
t.l.new(wn.outputs[0],bp.inputs["Height"]); t.l.new(bp.outputs[0],p.inputs["Normal"]); haze(M,t,p,.55); wo.data.materials.append(M)
# Himmel mit Wolken
def skycol(t,dirn,off=None):
    s=t.n.new("ShaderNodeSeparateXYZ"); t.l.new(dirn,s.inputs[0]); zz=t.m('MAXIMUM',s.outputs[2],0)
    side=t.ss(s.outputs[0],-.9,.6)
    hor=t.mix(side,(1.0,.60,.30),(.78,.66,.62)); sky=t.mix(t.ss(zz,-.02,.55),hor,(.13,.27,.55)); sky=t.mix(t.ss(zz,.0,.22),hor,sky)
    dz=t.m('ADD',zz,.12); cb=t.n.new("ShaderNodeCombineXYZ"); t.l.new(t.m('DIVIDE',s.outputs[0],dz),cb.inputs[0]); t.l.new(t.m('DIVIDE',s.outputs[1],t.m('MULTIPLY',dz,.45)),cb.inputs[1])
    va=t.n.new("ShaderNodeVectorMath"); va.operation='ADD'; t.l.new(cb.outputs[0],va.inputs[0])
    if off is not None: t.l.new(off,va.inputs[1])
    cn=t.noise(va.outputs[0],.55,7); cl=t.m('MULTIPLY',t.ss(cn.outputs[0],.50,.74),t.ss(zz,.02,.16))
    sky=t.mix(t.m('MULTIPLY',cl,.85),sky,t.mix(side,(1.25,.80,.52),(1.0,.80,.74))); return sky
wd=bpy.data.worlds.new("w"); sc.world=wd; wd.use_nodes=True; t=NT(wd.node_tree); bg=t.n["Background"]
tc=t.n.new("ShaderNodeTexCoord"); t.l.new(skycol(t,tc.outputs["Generated"]),bg.inputs[0]); bg.inputs[1].default_value=.85
# Sichtbarer Himmel: Kuppel mit ziehenden Wolken (nur Kamera + Spiegelung), Licht kommt vom festen Welt-Himmel
bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=140); dome=bpy.context.object
for q in ("visible_diffuse","visible_shadow","visible_transmission","visible_volume_scatter"): setattr(dome,q,False)
M,t,p=newmat("sky"); g=t.n.new("ShaderNodeNewGeometry"); nv=t.n.new("ShaderNodeVectorMath"); nv.operation='NORMALIZE'; t.l.new(g.outputs["Position"],nv.inputs[0])
cv=t.n.new("ShaderNodeCombineXYZ"); t.l.new(clock(t,.024),cv.inputs[0]); t.l.new(clock(t,.013),cv.inputs[1])
e=t.n.new("ShaderNodeEmission"); t.l.new(skycol(t,nv.outputs[0],cv.outputs[0]),e.inputs[0]); e.inputs[1].default_value=.85
t.l.new(e.outputs[0],M.node_tree.nodes["Material Output"].inputs[0]); M.cycles.emission_sampling='NONE'; dome.data.materials.append(M)
su=bpy.data.lights.new("sun",'SUN'); su.energy=8.5; su.color=(1,.66,.36); su.angle=.012; so=bpy.data.objects.new("sun",su); sc.collection.objects.link(so)
so.rotation_euler=(Vector((0,0,0))-Vector((-1,-.42,.40))).to_track_quat('-Z','Y').to_euler()
# Kamera: 3 Einstellungen (Start -> Ende, Blickpunkt Start -> Ende)
SH=[((.6,-19,4.6),(.3,-15.2,4.2),(.3,8,2.0),(.3,10,2.1),27),
    ((-.9,-11.5,.42),(-.4,-7.2,.55),(.6,12,2.6),(.6,13,2.8),30),
    ((-1.5,-4.5,2.2),(1.0,-2.2,3.1),(.5,15,4.3),(.5,15,4.6),32)]
cam=bpy.data.cameras.new("c"); co=bpy.data.objects.new("c",cam); sc.collection.objects.link(co); sc.camera=co; cam.clip_end=300
def ground(px,py): return H[int((py/L+.5)*(N-1)),int((px/L+.5)*(N-1))]
def setf(f):
    k=min(f//SHOT,2); u=(f-k*SHOT)/(SHOT-1); p0,p1,l0,l1,le=SH[k]; q=Vector(p0).lerp(Vector(p1),u); co.location=q; cam.lens=le
    co.rotation_euler=(Vector(l0).lerp(Vector(l1),u)-q).to_track_quat('-Z','Y').to_euler()
    
r=sc.render; r.engine='CYCLES'; r.use_persistent_data=True; cy=sc.cycles; cy.debug_bvh_type='DYNAMIC_BVH'
cy.samples=spp; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.05; cy.use_denoising=True; cy.max_bounces=3; cy.diffuse_bounces=1; cy.glossy_bounces=2; cy.caustics_reflective=False
r.resolution_x,r.resolution_y=1080,1920; r.resolution_percentage=pct; r.image_settings.file_format='PNG'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - High Contrast'; sc.view_settings.exposure=.35
for f in range(a,b,st):
    q=os.path.join(out,f"{f:04d}.png")
    if os.path.exists(q): continue
    t0=time.time(); setf(f); r.filepath=q[:-4]+".tmp.png"; bpy.ops.render.render(write_still=True); os.replace(r.filepath,q)
    print("FRAME",f,round(time.time()-t0,1),"clear",round(co.location.z-ground(*co.location[:2]),2),flush=True)
