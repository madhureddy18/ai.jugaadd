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
if which=='music':   # 70s music room, one giant old monitor
    wb.inputs[0].default_value=(.55,.42,.32,1);wb.inputs[1].default_value=.20
    wall=mat('wall',(.80,.62,.40),.8,noise=30);s1=mat('s1',(.80,.20,.05),.6);s2=mat('s2',(.95,.48,.06),.6);s3=mat('s3',(.10,.34,.34),.6);s4=mat('s4',(.34,.10,.05),.6);flo=mat('flo',(.30,.14,.06),.30,coat=.5);wd=mat('wd',(.40,.17,.065),.35,coat=.6,noise=7);wd2=mat('wd2',(.25,.10,.04),.35,coat=.6);dk=mat('dk',(.020,.022,.028),.35);scr=mat('scr',(.006,.012,.012),.55);crm=mat('crm',(.88,.80,.64),.42,coat=.3);br=mat('br',(.90,.62,.22),.22,1);rug=mat('rug',(.72,.26,.10),.95,sheen=.8,noise=60);ivory=mat('iv',(.92,.90,.84),.3,coat=.5);leaf=mat('leaf',(.04,.17,.07),.6);pot=mat('pot',(.90,.45,.16),.5);vin=mat('vin',(.012,.012,.014),.25,coat=.8);bulb=mat('bulb',(0,0,0),.4,em=(1,.66,.30),es=10);red=mat('red',(0,0,0),.4,em=(1,.16,.06),es=6);grn=mat('grn',(0,0,0),.4,em=(.25,1,.45),es=5)
    plane(-10,10,-8,9.4,0,flo);rbox(20,.3,16,.02,wall,(0,9.6,8))
    for i,(m,z) in enumerate(((s4,2.0),(s1,2.55),(s2,3.1),(s3,3.65))):rbox(20,.06,.50,.01,m,(0,9.42,z))
    for x in range(-25,26):rbox(.34,.08,1.5,.02,wd2,(x*.37,9.40,.85))
    # the monitor
    rbox(7.9,1.5,6.1,.55,wd,(0,8.45,6.35),seg=8);rbox(7.35,.30,5.55,.42,dk,(0,7.72,6.35),seg=8);rbox(6.9,.16,5.10,.40,scr,(0,7.56,6.35),seg=10)
    for s in(-1,1):rbox(.34,.34,2.0,.06,wd2,(s*3.2,8.4,2.0)) if 0 else None
    # stand = old keyboard instrument
    rbox(7.4,1.5,1.35,.14,wd,(0,8.3,2.15));rbox(7.0,.9,.16,.05,dk,(0,7.35,2.05))
    for i in range(36):rbox(.180,.78,.12,.02,ivory,(-3.4+i*.1943,7.25,2.18),seg=2)
    for i in range(35):
        if i%7 not in(2,6):rbox(.105,.46,.14,.02,dk,(-3.4+i*.1943+.097,7.42,2.27),seg=2)
    for k in range(9):cyl(.095,.14,br,(-3.0+k*.5,7.50,2.55),(math.pi/2,0,0),.02,32)
    for k,m in enumerate((red,grn,red)):sph(.06,m,(2.2+k*.32,7.50,2.55))
    for x in(-3.3,3.3):rbox(.5,1.2,1.5,.08,wd2,(x,8.3,.75))
    # records on the walls
    for (x,z,m) in((-4.75,8.2,s1),(4.75,7.6,s2),(-4.75,5.7,s3),(4.75,5.1,s1)):
        cyl(.82,.06,vin,(x,9.36,z),(math.pi/2,0,0),.01,96);cyl(.30,.08,m,(x,9.33,z),(math.pi/2,0,0),.01,64);cyl(.04,.1,crm,(x,9.30,z),(math.pi/2,0,0),.005,24)
    # lamp, plant, speakers
    cyl(.045,4.6,br,(-4.55,7.4,2.3),v=24);cyl(.34,.06,br,(-4.55,7.4,.04));lathe([(.62,3.9),(.40,4.9)],mat('sh',(1,.70,.40),.8,em=(1,.50,.18),es=1.6),(-4.55,7.4,0));sph(.18,bulb,(-4.55,7.4,4.3))
    cyl(.42,.8,pot,(4.5,7.3,.4));[lathe([(.0,0),(.10,.5),(.13,1.1),(.08,1.8),(0,2.2)],leaf,(4.5+.16*math.cos(k*1.05),7.3+.14*math.sin(k*1.05),.7),12,(.32*math.sin(k*1.05)*-1,.42*math.cos(k*1.05),0)) for k in range(7)]
    cyl(3.3,.05,rug,(0,3.9,.025),bv=.02,v=96);cyl(2.5,.055,s2,(0,3.9,.03),bv=.02,v=96);cyl(1.7,.06,rug,(0,3.9,.035),bv=.02,v=96)
    area((0,4.5,10.5),(math.radians(16),0,0),7,2,(1,.80,.56),700);area((-5.5,-2.5,7.5),(math.radians(54),0,-.6),4,4,(1,.82,.62),420);area((5.5,0,6),(math.radians(66),0,.9),3,4,(.40,.75,.85),260);area((0,7.2,6.2),(math.radians(-90),0,math.pi),6.4,4.6,(.35,.95,.75),60).visible_camera=False
    cam((0,-6.0,2.7),(0,9,3.3),62)
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
