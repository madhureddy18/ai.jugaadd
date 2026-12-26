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
    c=bpy.data.cameras.new('c');c.angle=math.radians(fov);c.sensor_fit='VERTICAL';o=bpy.data.objects.new('c',c);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if fs:c.dof.use_dof=True;c.dof.aperture_fstop=fs;c.dof.focus_distance=fd
R=random.Random(4)
if which=='school':      # empty cinema seen from the stage
    wb.inputs[0].default_value=(.01,.004,.004,1);wb.inputs[1].default_value=.5
    vel=mat('velvet',(.28,.012,.018),.75,sheen=.8,noise=60);arm=mat('arm',(.02,.014,.012),.35);wall=mat('wall',(.045,.012,.014),.8,noise=14);gold=mat('gold',(.8,.5,.18),.25,1);warm=mat('lamp',(1,.6,.25),.5,em=(1,.55,.22),es=14);dark=mat('floor',(.02,.008,.009),.35)
    # one seat, linked
    parts=[rbox(.56,.16,.62,.07,vel,(0,0,.72),(.16,0,0)),rbox(.54,.50,.15,.06,vel,(0,-.30,.44),(-.05,0,0)),rbox(.07,.46,.07,.03,arm,(-.32,-.22,.66)),rbox(.07,.46,.07,.03,arm,(.32,-.22,.66)),rbox(.05,.3,.62,.02,arm,(-.32,-.1,.34)),rbox(.05,.3,.62,.02,arm,(.32,-.1,.34))]
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True);bpy.context.view_layer.objects.active=p
    bpy.ops.object.convert(target='MESH');bpy.ops.object.join();seat=bpy.context.object;me=seat.data;seat.location=(0,-50,0)
    for r in range(13):
        y=3.4+r*1.06;z=-.55+r*.30;rbox(16,1.08,.3,.02,dark,(0,y+.1,z-.15),seg=1)
        for i in range(-4,5):
            if i==0 :continue
            x=i*.72+(.36 if i<0 else -.36)*0;x+=.42*(1 if i>0 else -1);ob(me,None,(x,y,z),(0,0,R.uniform(-.012,.012)))
    for s in(-1,1):
        rbox(.3,18,10,.02,wall,(s*3.75,10,3.5),seg=1)
        for k in range(6):
            rbox(.12,.9,6,.03,vel,(s*3.55,3.2+k*2.5,3.9),seg=2);bpy.ops.mesh.primitive_cylinder_add(radius=.13,depth=.42,location=(s*3.44,4.45+k*2.5,4.0));o=bpy.context.object;o.data.materials.append(warm);l=bpy.data.lights.new('p','POINT');l.energy=42;l.color=(1,.5,.2);l.shadow_soft_size=.2;lo=bpy.data.objects.new('p',l);S.collection.objects.link(lo);lo.location=(s*3.1,4.45+k*2.5,4.0)
    rbox(16,.3,10,.02,wall,(0,17.6,5),seg=1);rbox(2.6,.3,1.1,.05,arm,(0,17.35,6.4));ow=mat('win',(1,1,1),.5,em=(1,.86,.66),es=60);rbox(.55,.12,.38,.04,ow,(0,17.15,6.4))
    for k in range(9):ob(me,None,(99,99,99))
    ce=mat('ceil',(.02,.01,.012),.6);rbox(16,20,.2,.02,ce,(0,9,8.6),seg=1)
    spot((0,16.9,6.4),(0,-3,1.0),math.radians(64),(1,.84,.64),5200,.06,.5);area((0,-3.2,5.2),(math.radians(62),0,0),6,3,(1,.62,.42),420);area((0,9,8.3),(0,0,0),5,14,(1,.42,.25),260)
    cam((0,-3.6,1.55),(0,8,2.75),46,2.0,9)
if which=='motion':      # glossy design studio with oversized shapes
    wb.inputs[0].default_value=(.02,.008,.05,1);wb.inputs[1].default_value=.6
    fl=mat('fl',(.018,.010,.040),.10,coat=.5);bk=mat('bk',(.045,.018,.11),.5);org=mat('org',(1,.20,.04),.22,coat=.8);vio=mat('vio',(.24,.05,.95),.2,coat=.8);pnk=mat('pnk',(1,.07,.36),.25,coat=.6);cr=mat('chrome',(.9,.88,.95),.05,1);yel=mat('yel',(1,.60,.05),.25,coat=.6);cre=mat('cre',(.9,.82,.74),.35,coat=.3);cy=mat('cy',(.02,.55,.85),.2,coat=.6);neon=mat('neon',(1,.4,.15),.5,em=(1,.30,.08),es=16);neon2=mat('neon2',(.5,.2,1),.5,em=(.38,.12,1),es=14)
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,10,0));bpy.context.object.data.materials.append(fl);bpy.ops.mesh.primitive_plane_add(size=80,location=(0,16,0),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(bk)
    def sph(r,m,l):bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=96,ring_count=48,location=l);o=bpy.context.object;o.data.materials.append(m);bpy.ops.object.shade_smooth()
    def tor(R_,r,m,l,ro):bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=128,minor_segments=40,location=l,rotation=ro);o=bpy.context.object;o.data.materials.append(m);bpy.ops.object.shade_smooth()
    def cyl(r,d,m,l,ro=(0,0,0)):bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,vertices=96,location=l,rotation=ro);o=bpy.context.object;o.data.materials.append(m);b=o.modifiers.new('b','BEVEL');b.width=.06;b.segments=4;bpy.ops.object.shade_auto_smooth()
    sph(1.35,org,(-2.75,6.5,1.35));sph(.55,cr,(-1.55,4.4,.55));tor(1.25,.36,vio,(2.7,7.2,1.75),(math.radians(78),0,.5));rbox(1.5,1.5,1.5,.16,pnk,(2.6,4.8,.75),(0,0,.5));sph(.42,yel,(1.35,3.6,.42));cyl(.75,3.6,cre,(-3.6,9.2,1.8));cyl(.95,.5,cy,(3.9,9.5,.25));cyl(.6,1.6,cy,(3.9,9.5,1.3));rbox(.9,.9,5.2,.12,vio,(-4.7,11.5,2.6),(0,0,.3));rbox(1.3,1.3,7.2,.14,org,(4.9,12.5,3.6),(0,0,-.25));sph(.9,pnk,(-1.9,12,.9));tor(.8,.2,yel,(-3.6,9.2,4.35),(math.radians(70),.2,0));sph(.7,cr,(2.75,11.2,5.4));tor(.55,.17,cre,(-2.2,8.4,5.9),(1.0,.5,.2));rbox(.8,.8,.8,.1,cy,(2.3,8.0,5.2),(.5,.4,.3));sph(.4,org,(-3.1,7.2,7.3));rbox(.6,.6,.6,.08,yel,(3.3,8.4,7.9),(.7,.3,.9));sph(.5,vio,(-1.6,10.5,8.5))
    tor(4.6,.045,neon,(0,14.6,4.6),(math.pi/2,0,0));tor(5.4,.03,neon2,(0,14.9,4.6),(math.pi/2,0,0))
    area((-7,1,8),(math.radians(48),0,math.radians(-52)),4,4,(1,.62,.42),900);area((7,3,7),(math.radians(55),0,math.radians(60)),4,4,(.55,.38,1),1000);area((0,14,11),(math.radians(-60),0,0),10,2,(1,.4,.7),700)
    cam((0,-4.6,1.9),(0,8,3.7),46,1.8,8.5)
if which=='watch':       # inside a giant camera lens
    wb.inputs[0].default_value=(.0,.012,.012,1);wb.inputs[1].default_value=.4
    met=mat('met',(.022,.028,.03),.28,.9,noise=200);rub=mat('rub',(.01,.013,.014),.55);
    def tube(R1,R2,y0,y1,m,seg=160):
        v=[];f=[]
        for i in range(seg):
            a=2*math.pi*i/seg;v+=[(R1*math.cos(a),y0,R1*math.sin(a)),(R2*math.cos(a),y1,R2*math.sin(a))]
        for i in range(seg):
            a,b,c,d=2*i,2*i+1,(2*i+3)%(2*seg),(2*i+2)%(2*seg);f.append((a,b,c,d))
        me=bpy.data.meshes.new('t');me.from_pydata(v,[],f);o=ob(me,m);
        for p in me.polygons:p.use_smooth=True
    y=1.5;Rr=5.2;cols=[(.0,.85,.38),(.0,.45,.85),(.12,.9,.12),(.0,.75,.6)]
    for k in range(9):
        r2=Rr-.42;tube(Rr,Rr,y,y+1.0,met);tube(Rr,r2+.08,y+1.0,y+1.05,rub);tube(r2+.08,r2,y+1.05,y+1.25,met);n=mat(f'n{k}',(0,0,0),.5,em=cols[k%4],es=1.0-.05*k);tube(r2,r2,y+1.25,y+1.31,n);tube(r2,r2,y+1.31,y+1.75,rub)
        for j in range(60):
            a=2*math.pi*j/60;rbox(.05,.55,.09,.01,rub,((Rr-.03)*math.cos(a),y+.5,(Rr-.03)*math.sin(a)),(0,-a,0),seg=1) if k<4 else None
        Rr=r2;y+=1.75
    # iris blades
    bl=mat('blade',(.03,.035,.04),.22,1)
    for i in range(9):
        a=2*math.pi*i/9;me=bpy.data.meshes.new('b');r0,r1=.62,2.2;pts=[(r0,0),(r1,-.9),(r1,1.9),(r0*.9,.95)];v=[(p[0]*math.cos(a)-p[1]*math.sin(a),y+.1+.012*i+.05*(p[0]>1),p[0]*math.sin(a)+p[1]*math.cos(a)) for p in pts];me.from_pydata(v,[],[(0,1,2,3)]);o=ob(me,bl);m=o.modifiers.new('s','SOLIDIFY');m.thickness=.02
    co=mat('core',(0,0,0),.5,em=(.10,1,.62),es=7);bpy.ops.mesh.primitive_circle_add(radius=.9,vertices=64,fill_type='NGON',location=(0,y+.9,0),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(co)
    area((0,y+.6,0),(math.radians(-90),0,0),1.5,1.5,(.1,1,.6),420);area((-3,-1,4),(math.radians(60),0,-.6),2,2,(.6,.9,1),160);area((3.4,-1,-3),(math.radians(110),0,.6),2,2,(.2,1,.6),110)
    cam((0,-5.2,-.6),(0,8,.25),48,1.2,7)
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
