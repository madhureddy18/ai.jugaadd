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
lerp3=lambda a,b,k:tuple(x+(y-x)*k for x,y in zip(a,b))
def plane_v(x0,x1,y,z0,z1,m):
    me=bpy.data.meshes.new('p');me.from_pydata([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[],[(0,1,2,3)]);return ob(me,m)
def city(y0,y1,n,xr,hmin,hmax,base,wallm,ems,wd=.30,p=.45,seed=3):
    r=random.Random(seed);V={i:[] for i in range(len(ems))}
    for i in range(n):
        w=r.uniform(1.6,3.6);h=r.uniform(hmin,hmax);x=r.uniform(-xr,xr);y=r.uniform(y0,y1);rbox(w,w,h,.05,wallm,(x,y,base+h/2),seg=1);yy=y-w/2-.02
        nx=int(w/(wd*1.7));nz=int(h/(wd*2.0))
        for a in range(nx):
            for b in range(nz):
                if r.random()<p*(.4+.6*r.random()):V[r.randrange(len(ems))].append((x-w/2+(a+.5)*w/nx,yy,base+(b+.6)*h/nz))
    for k,L in V.items():
        vs=[];fs=[]
        for x,y,z in L:
            i=len(vs);s=wd*.42;vs+=[(x-s,y,z-s*1.3),(x+s,y,z-s*1.3),(x+s,y,z+s*1.3),(x-s,y,z+s*1.3)];fs.append((i,i+1,i+2,i+3))
        if vs:me=bpy.data.meshes.new('w');me.from_pydata(vs,[],fs);ob(me,ems[k])
if which=='class':   # old lecture theatre, one huge board
    wb.inputs[0].default_value=(.50,.42,.36,1);wb.inputs[1].default_value=.22
    wood=mat('wood',(.30,.135,.055),.45,noise=9);wood2=mat('wood2',(.42,.20,.085),.38,coat=.4);wall=mat('wall',(.46,.33,.22),.8,noise=30);brd=mat('brd',(.012,.040,.032),.62,noise=40);fr=mat('fr',(.55,.30,.12),.35,coat=.5);flo=mat('flo',(.22,.10,.045),.30,coat=.5);br=mat('br',(.80,.55,.22),.25,1);wh=mat('wh',(.85,.82,.76),.6);lamp=mat('lamp',(0,0,0),.4,em=(1,.80,.52),es=9);dk=mat('dk',(.03,.03,.035),.4)
    plane(-9,9,-8,9.4,0,flo);rbox(18,.3,14,.02,wall,(0,9.5,7))
    for i in range(23):rbox(.34,.10,2.0,.03,wood,(-4.4+i*.40,9.30,1.0))
    rbox(9.4,.16,.16,.04,wood2,(0,9.24,2.06))
    rbox(8.9,.14,6.2,.05,fr,(0,9.28,5.35));rbox(8.5,.10,5.8,.03,brd,(0,9.20,5.35));rbox(8.6,.34,.12,.04,wood2,(0,9.06,2.36))
    for x,c in((-2.6,wh),(-2.2,mat('y',(1,.75,.15),.7)),(-1.75,wh),(2.4,mat('p',(1,.35,.40),.7))):cyl(.045,.30,c,(x,9.0,2.46),(0,1.57,.2),.01,24)
    rbox(.62,.22,.18,.05,dk,(3.2,9.0,2.50))
    rbox(8.2,.24,.16,.06,br,(0,8.55,8.95));rbox(7.9,.12,.06,.02,lamp,(0,8.50,8.84))
    for s in(-1,1):rbox(.06,.9,.06,.01,br,(s*3.2,9.0,9.0));rbox(.55,.3,12,.05,wood2,(s*5.05,9.25,6))
    rbox(3.6,1.1,.12,.05,wood2,(0,7.0,1.18));rbox(3.3,.9,1.1,.04,wood,(0,7.0,.58))
    for k,(c,h) in enumerate((((.65,.08,.07),.12),((.08,.22,.45),.10),((.80,.55,.12),.13))):rbox(.62,.46,h,.02,mat('b%d'%k,c,.5),(-1.15,7.0,1.30+.12*k),(0,0,.1*k))
    sph(.17,mat('ap',(.70,.04,.03),.25,coat=1),(1.25,6.85,1.40))
    for j,y in enumerate((3.4,1.3)):
        for i in range(-3,4):
            if abs(i)>0:rbox(1.05,.12,.80,.10,wood2,(i*1.22,y,.86-.05*j));rbox(1.05,.55,.10,.05,wood,(i*1.22,y+.3,.52-.05*j))
        rbox(9.6,.55,.08,.03,wood2,(0,y-.85,1.02-.05*j)) if j==9 else None
    area((0,8.2,8.7),(math.radians(24),0,0),7.5,.35,(1,.80,.55),330);area((-5,-2,8),(math.radians(48),0,-.55),4,4,(1,.86,.70),420);area((5.5,3,6),(math.radians(70),0,1.2),2,4,(.55,.70,1),180)
    cam((0,-6.0,2.7),(0,9,3.3),62)
if which=='office':  # big empty office at dusk
    wb.inputs[0].default_value=(.10,.13,.26,1);wb.inputs[1].default_value=.55
    flo=mat('flo',(.055,.060,.085),.22,coat=.6);wl=mat('wl',(.10,.11,.16),.7);dk=mat('dk',(.03,.032,.045),.35);dsk=mat('dsk',(.52,.38,.26),.4);scr=mat('scr',(.008,.010,.016),.12,coat=1);ch=mat('ch',(.07,.09,.15),.6);met=mat('met',(.45,.47,.52),.3,1);tube=mat('tube',(0,0,0),.4,em=(.55,.68,1),es=1.2);tubeon=mat('tubeon',(0,0,0),.4,em=(1,.80,.55),es=16);bld=mat('bld',(.020,.024,.048),.7);sky=mat('sky',(0,0,0),1,em=(.22,.13,.30),es=.55);glow=mat('glow',(0,0,0),1,em=(1,.36,.16),es=1.5);leaf=mat('leaf',(.03,.10,.05),.6)
    E=[mat('e1',(0,0,0),1,em=(1,.68,.34),es=3.2),mat('e2',(0,0,0),1,em=(.62,.80,1),es=2.4),mat('e3',(0,0,0),1,em=(1,.86,.62),es=2.6)]
    plane(-14,14,-8,11,0,flo);rbox(28,.3,.5,.02,wl,(0,11,.25));rbox(28,20,.3,.02,wl,(0,2,7.6))
    for i in range(-5,6):rbox(.12,.22,7.6,.02,dk,(i*1.95+.97,11,3.8))
    for z in(.55,3.6,7.3):rbox(28,.2,.10,.02,dk,(0,11,z))
    rbox(90,.2,60,.01,sky,(0,60,10));[plane_v(-45,45,58,-6+k*.45,-6+(k+1)*.45,mat('g%d'%k,(0,0,0),1,em=(lerp3((1,.36,.16),(.22,.13,.30),k/40)),es=1.5+(.55-1.5)*(k/40)**.6)) for k in range(40)];city(24,46,46,24,5,17,-6,bld,E,.34,.50)
    for y in(8.2,5.6,3.0):
        for x in(-3.55,-1.35,1.35,3.55):
            if abs(x)<2 and y<8:continue
            rbox(1.7,.85,.07,.03,dsk,(x,y,1.02))
            for s in(-1,1):rbox(.06,.7,1.0,.02,met,(x+s*.76,y,.5))
            rbox(.95,.05,.58,.03,scr,(x,y+.10,1.50));rbox(.07,.05,.30,.01,met,(x,y+.14,1.18));rbox(.62,.60,.10,.05,ch,(x+.1,y-.72,.62));rbox(.58,.09,.72,.06,ch,(x+.12,y-1.02,1.02),(.12,0,.1));cyl(.04,.5,met,(x+.1,y-.72,.34),v=16)
    for y in(9.4,6.4,3.4):
        for x in(-2.7,2.7):rbox(2.4,.14,.07,.02,tubeon if (y==3.4 and x>0) else tube,(x,y,7.2))
    for s in(-1,1):cyl(.26,.55,dk,(s*2.3,9.9,.28));[sph(.24,leaf,(s*2.3+.22*math.cos(k*2.3),9.9+.2*math.sin(k*2.3),.85+.14*k),(1,1,1.5)) for k in range(6)]
    spot((1.2,1.2,7.3),(0,5.5,0),math.radians(52),(1,.80,.55),900,.3,.7);area((0,10.6,4),(math.radians(-90),0,0),14,6,(1,.42,.30),240).visible_camera=False;area((-6,-3,6),(math.radians(58),0,-.7),4,4,(.45,.58,1),260)
    cam((0,-5.6,3.0),(0,9,2.75),62)
if which=='roof':    # New Year's Eve on a rooftop
    wb.inputs[0].default_value=(.045,.030,.11,1);wb.inputs[1].default_value=.8
    flo=mat('flo',(.17,.085,.05),.45,coat=.3);wl=mat('wl',(.16,.13,.20),.8,noise=14);cap=mat('cap',(.34,.27,.34),.6);dk=mat('dk',(.03,.03,.04),.4);bulb=mat('bulb',(0,0,0),.4,em=(1,.62,.26),es=14);bld=mat('bld',(.018,.018,.040),.7);sky=mat('sky',(0,0,0),1,em=(.030,.022,.085),es=1);glow=mat('glow',(0,0,0),1,em=(.62,.16,.50),es=.55);sofa=mat('sofa',(.55,.10,.22),.8,sheen=.6);cu=mat('cu',(1,.62,.16),.8,sheen=.5);wdn=mat('wd',(.40,.20,.09),.5);gold=mat('gold',(1,.70,.28),.22,1);pot=mat('pot',(.65,.30,.18),.7);leaf=mat('leaf',(.03,.12,.05),.6)
    E=[mat('e1',(0,0,0),1,em=(1,.66,.32),es=2.6),mat('e2',(0,0,0),1,em=(.55,.75,1),es=1.9),mat('e3',(0,0,0),1,em=(1,.40,.70),es=1.9)]
    plane(-12,12,-8,9,0,flo)
    for i in range(-20,21):rbox(.018,17,.01,.002,dk,(i*.55,.5,.006),seg=1)
    rbox(24,.35,1.5,.04,wl,(0,9,.75));rbox(24,.55,.14,.04,cap,(0,9,1.56))
    rbox(110,.2,70,.01,sky,(0,62,20));[plane_v(-55,55,60,-8+k*.4,-8+(k+1)*.4,mat('g%d'%k,(0,0,0),1,em=(lerp3((.62,.16,.50),(.030,.022,.085),k/44)),es=.62+(1-.62)*(k/44)**.6)) for k in range(44)];city(26,48,54,26,4,12.5,-6,bld,E,.34,.46,11)
    for s in(-1,1):cyl(.055,6.4,dk,(s*4.3,8.2,3.2),v=20)
    for (za,zb,d) in((6.3,6.3,.95),(5.6,5.6,.70)):
        for k in range(23):q=k/22;sph(.085,bulb,(-4.3+8.6*q,8.2-(.0 if d>.8 else .5),za-d*math.sin(math.pi*q)*(1+.15*math.sin(q*12))))
    rbox(2.3,1.0,.55,.16,sofa,(-3.35,6.6,.45));rbox(2.3,.35,1.0,.16,sofa,(-3.35,7.1,.95));rbox(.62,.25,.55,.12,cu,(-3.9,6.75,1.0),(.25,.1,.2));rbox(2.3,1.0,.55,.16,sofa,(3.35,6.6,.45));rbox(2.3,.35,1.0,.16,sofa,(3.35,7.1,.95));rbox(.62,.25,.55,.12,cu,(3.8,6.75,1.0),(.25,-.1,-.2))
    for s in(-1,1):cyl(.30,.60,pot,(s*4.5,8.1,.3));[sph(.26,leaf,(s*4.5+.25*math.cos(k*2.3),8.1+.2*math.sin(k*2.3),.9+.17*k),(1,1,1.4)) for k in range(6)]
    for i,(x,y,r,c) in enumerate(((-2.2,5.0,.22,gold),(2.3,5.2,.26,gold),(2.75,4.8,.17,sofa),(-2.65,4.7,.16,cu))):sph(r,c,(x,y,r))
    area((0,7.5,6),(math.radians(20),0,0),8,1,(1,.60,.30),420);area((-5,-3,6),(math.radians(56),0,-.6),4,4,(.70,.45,1),300);area((5,-1,5),(math.radians(66),0,.9),3,3,(1,.45,.50),240)
    cam((0,-6.0,2.8),(0,9,3.7),62)
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
