import bpy,sys,math,random
which=sys.argv[-2];q=int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=q;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.render.resolution_x,S.render.resolution_y=(432,768) if q<40 else (1080,1920);S.render.image_settings.file_format='PNG';S.render.image_settings.color_depth='16';S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.threads_mode='AUTO';S.cycles.use_adaptive_sampling=True
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;wb=W.node_tree.nodes['Background']
def mat(n,col,rough=.4,metal=0,em=None,es=0,coat=0,sheen=0,noise=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=es
    if coat:b.inputs['Coat Weight'].default_value=coat
    if sheen:b.inputs['Sheen Weight'].default_value=sheen;b.inputs['Sheen Roughness'].default_value=.4
    if noise:
        nt=m.node_tree;tx=nt.nodes.new('ShaderNodeTexNoise');tx.inputs['Scale'].default_value=noise;tx.inputs['Detail'].default_value=8;bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.25;nt.links.new(tx.outputs['Fac'],bp.inputs['Height']);nt.links.new(bp.outputs['Normal'],b.inputs['Normal'])
    return m
def ob(m,mt=None,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1)):
    o=bpy.data.objects.new('o',m);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=sc
    if mt and not m.materials:m.materials.append(mt)
    return o
def prim(f,**k):
    f(**k);o=bpy.context.object;return o
def rbox(sx,sy,sz,r,mt,loc=(0,0,0),rot=(0,0,0),seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);b=o.modifiers.new('b','BEVEL');b.width=r;b.segments=seg;o.data.materials.append(mt);bpy.ops.object.shade_smooth();return o
def area(loc,rot,sx,sy,col,p):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.color=col;l.energy=p;o=bpy.data.objects.new('a',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;return o
def spot(loc,tgt,ang,col,p,rad=.1,blend=.4):
    from mathutils import Vector
    l=bpy.data.lights.new('s','SPOT');l.spot_size=ang;l.spot_blend=blend;l.color=col;l.energy=p;l.shadow_soft_size=rad;o=bpy.data.objects.new('s',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();return o
def cam(loc,tgt,fov,fs=0,fd=5):
    from mathutils import Vector
    c=bpy.data.cameras.new('c');c.sensor_fit='VERTICAL';c.angle_y=math.radians(fov);o=bpy.data.objects.new('c',c);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if fs:c.dof.use_dof=True;c.dof.aperture_fstop=fs;c.dof.focus_distance=fd
R=random.Random(4)

def cyl(r,d,m,l,ro=(0,0,0),bv=.02,v=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,vertices=v,location=l,rotation=ro);o=bpy.context.object;o.data.materials.append(m)
    if bv:b=o.modifiers.new('b','BEVEL');b.width=bv;b.segments=3
    bpy.ops.object.shade_auto_smooth();return o
def sph(r,m,l,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=48,ring_count=24,location=l);o=bpy.context.object;o.scale=sc;o.data.materials.append(m);bpy.ops.object.shade_smooth();return o

def lathe(prof,m,l=(0,0,0),n=64,ro=(0,0,0)):
    V=[];F=[];k=len(prof)
    for i in range(n):
        t=2*math.pi*i/n
        for r,z in prof:V.append((r*math.cos(t),r*math.sin(t),z))
    for i in range(n):
        for j in range(k-1):F.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('l');me.from_pydata(V,[],F);me.update();o=ob(me,m,l,ro);
    for p in me.polygons:p.use_smooth=True
    return o
def plane(x0,x1,y0,y1,z,m):
    me=bpy.data.meshes.new('p');me.from_pydata([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],[],[(0,1,2,3)]);return ob(me,m)

def pill_(x,y,z,r,h,m):return cyl(r,h,m,(x,y,z),bv=min(r,h)*.3)
def text(s,size,m,loc,rot=(math.pi/2,0,0),ex=.06,font='/usr/share/fonts/opentype/inter/Inter-Black.otf'):
    import os
    c=bpy.data.curves.new('t','FONT');c.body=s;c.size=size;c.extrude=ex;c.bevel_depth=.012;c.align_x='CENTER';c.align_y='CENTER'
    if os.path.exists(font):c.font=bpy.data.fonts.load(font)
    o=bpy.data.objects.new('t',c);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(m);return o
def strip(a,b,r,m):   # glowing tube from a to b
    from mathutils import Vector
    a,b=Vector(a),Vector(b);d=b-a;o=cyl(r,d.length,m,tuple((a+b)/2),bv=0,v=20);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
ANCH={}
if which=='lock':   # bank vault, one giant round door
    wb.inputs[0].default_value=(.20,.30,.45,1);wb.inputs[1].default_value=.22
    st=mat('st',(.10,.14,.20),.38,.85,noise=40);st2=mat('st2',(.22,.29,.38),.28,.95,noise=26);st3=mat('st3',(.055,.075,.11),.45,.8);br=mat('br',(.86,.56,.20),.22,1);flo=mat('flo',(.035,.045,.07),.16,.3,coat=.8);amb=mat('amb',(0,0,0),.4,em=(1,.55,.14),es=9);cyn=mat('cyn',(0,0,0),.4,em=(.16,.72,1),es=7);dk=mat('dk',(.012,.016,.024),.4,.4)
    plane(-10,10,-8,9.4,0,flo);rbox(20,.4,16,.02,st3,(0,9.9,8))
    for i in range(-3,4):
        for j in range(6):rbox(2.5,.16,2.3,.10,st,(i*2.62,9.66,1.3+j*2.42))
    C=(0,8.9,6.3);ro=(math.pi/2,0,0)
    cyl(4.05,.7,st2,(0,9.2,6.3),ro,.14,128);cyl(3.72,.8,dk,(0,9.05,6.3),ro,.05,128)
    bpy.ops.mesh.primitive_torus_add(major_radius=3.80,minor_radius=.055,major_segments=160,minor_segments=16,location=(0,8.66,6.3),rotation=ro);bpy.context.object.data.materials.append(amb)
    cyl(3.5,1.0,st2,(0,8.8,6.3),ro,.20,128);cyl(3.05,1.1,st,(0,8.74,6.3),ro,.12,128);cyl(2.72,1.15,st3,(0,8.72,6.3),ro,.05,128)
    for k in range(20):a=k*math.pi/10;cyl(.13,.22,br,(3.27*math.cos(a),8.24,6.3+3.27*math.sin(a)),ro,.04,32)
    for k in range(8):
        a=k*math.pi/4+math.pi/8;o=rbox(1.5,.34,.42,.08,st2,(4.25*math.cos(a),8.95,6.3+4.25*math.sin(a)));o.rotation_euler=(0,-a,0)
    for k in range(10):
        a=k*math.pi/5;o=rbox(2.1,.10,.08,.03,br,(1.55*math.cos(a),8.13,6.3+1.55*math.sin(a)));o.rotation_euler=(0,-a,0)
    for s in(-1,1):
        for j in range(7):
            for k in range(4):rbox(.10,1.5,1.05,.05,st,(s*5.0,1.0+k*1.7,.8+j*1.2));cyl(.10,.12,br,(s*4.92,1.0+k*1.7,.8+j*1.2),(0,math.pi/2,0),.02,24)
        strip((s*4.86,8.4,.2),(s*4.86,8.4,11.5),.045,cyn)
    for y in(1,4,7):strip((-4.7,y,.02),(4.7,y,.02),.03,cyn)
    area((0,3.5,11),(math.radians(20),0,0),7,2.4,(1,.80,.58),900);area((-5,-2,7),(math.radians(56),0,-.6),4,4,(.55,.76,1),620);area((5,-1,5),(math.radians(70),0,.7),3,4,(1,.62,.34),420);spot((0,1,12),(0,9,6.3),.9,(1,.86,.66),900)
    cam((0,-6.0,2.7),(0,9,3.3),62)
if which=='chai':   # roadside chai stall at night
    wb.inputs[0].default_value=(.20,.18,.40,1);wb.inputs[1].default_value=.25
    wood=mat('wood',(.05,.30,.33),.55,noise=12);wood2=mat('wood2',(.03,.20,.23),.6,noise=12);cnt=mat('cnt',(.50,.20,.07),.4,coat=.5,noise=8);redc=mat('redc',(.80,.07,.04),.7);crm=mat('crm',(.95,.86,.68),.7);steel=mat('steel',(.78,.78,.80),.20,1);gl=mat('gl',(.85,.95,1),.05,coat=1);tea=mat('tea',(.62,.26,.07),.18,coat=1);bulb=mat('bulb',(0,0,0),.4,em=(1,.62,.24),es=26);board=mat('board',(.018,.030,.028),.75);fr=mat('fr',(.60,.32,.10),.5);gro=mat('gro',(.10,.07,.07),.55,noise=20);lid=mat('lid',(.90,.20,.06),.35,coat=.5);bis=mat('bis',(.85,.50,.18),.7);ye=mat('ye',(.95,.66,.08),.5)
    plane(-12,12,-8,12,0,gro)
    for i in range(-14,15):rbox(.66,.14,12,.04,(wood,wood2)[i%2],(i*.68,9.5,6))
    rbox(7.3,.14,4.3,.06,fr,(0,9.30,6.75));rbox(6.85,.14,3.85,.03,board,(0,9.22,6.75))
    for i in range(-9,10):   # awning
        m=(redc,crm)[i%2];o=rbox(.78,2.9,.07,.03,m,(i*.78,8.1,10.55),(math.radians(-24),0,0));cyl(.39,.07,m,(i*.78,6.80,9.86),(math.pi/2,0,0),.02,32);rbox(.78,.07,.42,.02,m,(i*.78,6.80,10.02))
    rbox(11.5,1.9,.18,.06,cnt,(0,7.9,2.95));rbox(11.2,1.6,2.8,.05,wood2,(0,8.1,1.45))
    for i in range(-7,8):rbox(.10,.08,2.5,.02,ye,(i*.76,7.26,1.45))
    # shelf with jars
    for s in(-1,1):
        for z in(4.9,6.9,8.6):
            rbox(1.3,.8,.10,.03,cnt,(s*4.45,9.0,z-.45))
            cyl(.42,.72,(bis,tea,ye)[int(z)%3],(s*4.45,8.95,z),bv=.08);cyl(.33,.16,lid,(s*4.45,8.95,z+.43),bv=.04)
    # kettle
    lathe([(0,0),(.72,0),(.80,.12),(.74,.55),(.52,.88),(.34,.98),(.34,1.04),(0,1.10)],steel,(-3.35,7.55,3.05));sph(.10,lid,(-3.35,7.55,4.25));strip((-2.72,7.55,3.45),(-2.18,7.55,3.98),.085,steel)
    bpy.ops.mesh.primitive_torus_add(major_radius=.56,minor_radius=.05,location=(-3.35,7.55,4.1),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(cnt)
    for k in range(4):lathe([(0,.02),(.17,.02),(.235,.56),(.215,.56),(.215,.44),(0,.44)],tea if k%1==0 else gl,(2.35+k*.58,7.35+.12*(k%2),3.05));lathe([(.17,0),(.245,.60)],gl,(2.35+k*.58,7.35+.12*(k%2),3.05)) if 0 else None
    for i in range(13):
        x=-5.4+i*.9;z=9.35-.42*math.sin(math.pi*((i%4)/3.2+.05));sph(.105,bulb,(x,6.55,z))
    for x in(-2.6,2.6):
        strip((x,7.2,9.9),(x,7.2,9.15),.02,steel);sph(.19,bulb,(x,7.2,9.0))
    area((0,5.5,9.3),(math.radians(20),0,0),8,1.6,(1,.66,.34),900);area((-5.5,-2.5,7),(math.radians(56),0,-.6),4,4,(.56,.52,1),420);area((5.5,-1,5),(math.radians(68),0,.8),3,4,(1,.52,.24),420)
    cam((0,-6.0,2.7),(0,9,3.3),62)
if which=='hub':   # two toy banks and a switch tower in the middle
    wb.inputs[0].default_value=(.10,.12,.30,1);wb.inputs[1].default_value=.35
    flo=mat('flo',(.035,.040,.11),.22,.2,coat=.7);bl=mat('bl',(.10,.34,.95),.35,coat=.5);bl2=mat('bl2',(.62,.78,1),.4,coat=.3);or_=mat('or',(.96,.34,.05),.35,coat=.5);or2=mat('or2',(1,.82,.60),.4,coat=.3);wht=mat('wht',(.92,.92,.95),.35,coat=.5);grn=mat('grn',(0,0,0),.4,em=(.12,1,.50),es=6);blu=mat('blu',(0,0,0),.4,em=(.2,.5,1),es=7);orr=mat('orr',(0,0,0),.4,em=(1,.42,.10),es=7);win=mat('win',(0,0,0),.4,em=(1,.80,.42),es=4);dk=mat('dk',(.02,.022,.05),.35,.3,coat=.5);pch=mat('pch',(0,0,0),.5,em=(.30,.34,.95),es=.55)
    plane(-14,14,-8,16,0,flo);rbox(30,.3,20,.02,mat('bk',(.045,.045,.16),.7),(0,14,8))
    for i in range(-7,8):strip((i*1.9,-6,.01),(i*1.9,13.5,.01),.012,pch)
    for j in range(-3,8):strip((-13,j*1.9,.01),(13,j*1.9,.01),.012,pch)
    def bank(cx,cy,a,b,gm,z0):
        for k in range(3):rbox(4.0-k*.34,2.6-k*.3,.24,.05,b,(cx,cy,z0+.12+k*.24))
        z=z0+.72;rbox(3.0,1.5,2.0,.05,b,(cx,cy+.15,z+1.0))
        for k in range(4):cyl(.19,1.96,wht,(cx-1.2+k*.8,cy-.85,z+.98),bv=.03,v=40);rbox(.52,.52,.14,.04,a,(cx-1.2+k*.8,cy-.85,z+.07));rbox(.52,.52,.14,.04,a,(cx-1.2+k*.8,cy-.85,z+1.93))
        for k in range(3):rbox(.42,.06,1.1,.03,win,(cx-.8+k*.8,cy-.62,z+.95))
        rbox(3.5,2.2,.30,.06,a,(cx,cy-.05,z+2.15))
        me=bpy.data.meshes.new('r');h=1.05;w=1.85;me.from_pydata([(-w,-1.15,0),(w,-1.15,0),(0,-1.15,h),(-w,1.0,0),(w,1.0,0),(0,1.0,h)],[],[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(0,2,5,3)]);o=ob(me,a,(cx,cy-.05,z+2.30));bv=o.modifiers.new('b','BEVEL');bv.width=.05;bv.segments=3
        cyl(.30,.10,gm,(cx,cy-1.22,z+2.68),(math.pi/2,0,0),.03,48)
        cyl(2.6,.16,dk,(cx,cy,z0-.02),bv=.05,v=96);bpy.ops.mesh.primitive_torus_add(major_radius=2.6,minor_radius=.045,major_segments=120,location=(cx,cy,z0+.06));bpy.context.object.data.materials.append(gm)
    bank(-2.75,7.4,bl,bl2,blu,3.1);bank(2.75,7.4,or_,or2,orr,3.1)
    for cx,m in((-2.75,bl),(2.75,or_)):cyl(1.5,3.0,dk,(cx,7.4,1.5),bv=.1,v=64)
    cyl(1.7,.4,dk,(0,9.0,7.55),bv=.1,v=96);cyl(1.35,.36,wht,(0,9.0,7.9),bv=.1,v=96);cyl(.95,1.5,dk,(0,9.0,8.75),bv=.16,v=64)
    for k in range(5):bpy.ops.mesh.primitive_torus_add(major_radius=.97,minor_radius=.05,major_segments=96,location=(0,9.0,8.2+k*.28));bpy.context.object.data.materials.append(grn)
    sph(.62,grn,(0,9.0,10.05));cyl(.22,7.5,dk,(0,9.3,3.7),bv=.02)
    bpy.ops.mesh.primitive_torus_add(major_radius=1.72,minor_radius=.05,major_segments=120,location=(0,9,7.6));bpy.context.object.data.materials.append(grn)
    area((0,2,13),(math.radians(25),0,0),9,4,(.86,.88,1),1500);area((-7,0,7),(math.radians(62),0,-.8),4,5,(.36,.55,1),900);area((7,0,7),(math.radians(62),0,.8),4,5,(1,.55,.28),900)
    cam((0,-7.5,4.6),(0,9,5.3),60);ANCH=dict(hub=(0,8.4,10.05),hubmid=(0,8.0,8.75),bankA=(-2.75,6.1,6.5),bankB=(2.75,6.1,6.5),topA=(-2.75,7.3,7.4),topB=(2.75,7.3,7.4))
if which=='steps':   # five big steps up to a bright door
    wb.inputs[0].default_value=(1,.90,.78,1);wb.inputs[1].default_value=.16
    wall=mat('wall',(.05,.34,.40),.8,noise=20);flo=mat('flo',(.42,.20,.08),.35,coat=.4);C5=[(.86,.07,.05),(.95,.36,.01),(.95,.66,.03),(.05,.50,.20),(.05,.20,.80)];wht=mat('wht',(.97,.96,.93),.35,coat=.4);door=mat('door',(0,0,0),.5,em=(1,.90,.62),es=3.2);fr=mat('fr',(.97,.95,.90),.4,coat=.4);pk=mat('pk',(.98,.50,.46),.4,coat=.6);bl=mat('bl',(.20,.55,.95),.3,coat=.6);ye=mat('ye',(1,.74,.10),.3,coat=.6)
    plane(-12,12,-8,12,0,flo);rbox(26,.3,18,.02,wall,(0,10.2,9))
    hs=[2.55,3.35,4.15,4.95,5.75]
    for k,h in enumerate(hs):
        x=-3.56+k*1.78;m=mat(f'c{k}',C5[k],.38,coat=.5);rbox(1.72,1.9,h,.12,m,(x,8.6,h/2),seg=6);rbox(1.78,2.0,.16,.06,wht,(x,8.6,h+.06));text(str(k+1),1.15,wht,(x,7.60,h-.82));ANCH[f's{k+1}']=(x,7.6,h+.14);ANCH[f'n{k+1}']=(x,7.6,h-.82)
    # the door on the last step
    x=3.56;z=hs[4]+.14;rbox(1.9,.3,2.7,.10,fr,(x,9.6,z+1.35));cyl(.95,.3,fr,(x,9.6,z+2.7),(math.pi/2,0,0),.08,64);rbox(1.36,.44,2.7,.01,door,(x,9.5,z+1.35));cyl(.68,.44,door,(x,9.5,z+2.7),(math.pi/2,0,0),0,96);ANCH['door']=(x,9.3,z+1.6)
    sph(.55,pk,(-4.9,6.3,.55));sph(.36,bl,(-4.15,5.6,.36));sph(.48,ye,(4.8,6.2,.48))
    area((-4,-1,12),(math.radians(36),0,-.35),6,5,(1,.92,.80),900);area((5,0,7),(math.radians(60),0,.7),4,5,(1,.80,.62),260);area((x,8.6,z+1.5),(math.radians(90),0,0),1.3,2.4,(1,.86,.52),160).visible_camera=False
    cam((0,-6.0,2.7),(0,9,3.3),62)
if which=='quiz':   # game show stage with a giant screen
    wb.inputs[0].default_value=(.30,.10,.34,1);wb.inputs[1].default_value=.20
    vel=mat('vel',(.42,.012,.045),.62,noise=6);vel2=mat('vel2',(.26,.006,.03),.66);flo=mat('flo',(.045,.012,.05),.10,.2,coat=1);gold=mat('gold',(.90,.55,.14),.20,1);dk=mat('dk',(.016,.012,.03),.35,.4);scr=mat('scr',(.012,.018,.06),.22,.2,coat=1);bul=mat('bul',(0,0,0),.4,em=(1,.74,.34),es=15);blu=mat('blu',(0,0,0),.4,em=(.25,.45,1),es=8);step=mat('step',(.30,.03,.16),.25,.3,coat=.8)
    plane(-14,14,-8,13,0,flo)
    for i in range(-22,23):cyl(.34,15,(vel,vel2)[i%2],(i*.42,10.9+.14*(i%2),7),bv=.0,v=28)
    for s in(-1,1):   # side curtains, pulled back
        for i in range(8):o=cyl(.30,13,(vel,vel2)[i%2],(s*(5.0+i*.40),8.1-.55*i*.5+.12*(i%2),6.3),bv=0,v=28);o.rotation_euler=(0,s*.045,0)
        o=rbox(1.5,.9,.34,.14,gold,(s*5.3,7.4,4.6))
    for i in range(-9,10):cyl(.45,1.5,(vel,vel2)[i%2],(i*.66,7.2,12.0-.55*abs(math.cos(i*.52))),bv=.1,v=32)
    z0,h,w=7.2,5.9,7.7;rbox(w+.9,.5,h+.9,.28,gold,(0,9.8,z0));rbox(w+.42,.56,h+.42,.22,dk,(0,9.72,z0));rbox(w,.58,h,.16,scr,(0,9.66,z0))
    nx,nz=17,13
    for k in range(nx):
        x=-w/2-.32+k*(w+.64)/(nx-1)
        for z in(z0-h/2-.32,z0+h/2+.32):sph(.105,bul,(x,9.42,z))
    for k in range(1,nz-1):
        z=z0-h/2-.32+k*(h+.64)/(nz-1)
        for s in(-1,1):sph(.105,bul,(s*(w/2+.32),9.42,z))
    for k in range(3):cyl(6.6-k*.75,.34,step,(0,8.6,.17+k*.34),bv=.06,v=128);bpy.ops.mesh.primitive_torus_add(major_radius=6.6-k*.75,minor_radius=.045,major_segments=160,location=(0,8.6,.32+k*.34));bpy.context.object.data.materials.append((bul,blu,bul)[k])
    for s in(-1,1):cyl(.72,2.7,dk,(s*3.9,6.9,2.2),bv=.12,v=64);cyl(.80,.18,gold,(s*3.9,6.9,3.6),bv=.05,v=64);[strip((s*3.9-.5+.25*q,6.2,1.15),(s*3.9-.5+.25*q,6.2,3.2),.03,blu) for q in range(5)]
    area((0,2.5,13),(math.radians(22),0,0),8,2.5,(1,.82,.66),1300);area((-6,-1,8),(math.radians(58),0,-.7),4,4,(.62,.45,1),700);area((6,-1,8),(math.radians(58),0,.7),4,4,(1,.42,.52),620);spot((-4,0,13),(0,9,1),.55,(1,.86,.66),1500);spot((4,0,13),(0,9,1),.55,(1,.86,.66),1500)
    ANCH=dict(tl=(-w/2,9.36,z0+h/2),br=(w/2,9.36,z0-h/2))
    cam((0,-6.0,2.7),(0,9,3.3),62)
if ANCH:
    from bpy_extras.object_utils import world_to_camera_view as w2c
    from mathutils import Vector
    bpy.context.view_layer.update();import json;A={k:(round(w2c(S,S.camera,Vector(v)).x*1080),round((1-w2c(S,S.camera,Vector(v)).y)*1920)) for k,v in ANCH.items()};print('ANCH',A);json.dump(A,open(f'/home/claude/real/sets/{which}.json','w'))
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
