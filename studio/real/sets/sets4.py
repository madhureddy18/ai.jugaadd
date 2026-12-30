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
if which=='estate':   # a lonely house on a dark hill: panels, tanks, warm windows
    wb.inputs[0].default_value=(.030,.045,.10,1);wb.inputs[1].default_value=.75
    grd=mat('grd',(.030,.045,.028),.95,noise=3);wallw=mat('ww',(.62,.56,.48),.6);roof=mat('rf',(.05,.05,.06),.5);win=mat('win',(0,0,0),.4,em=(1,.50,.16),es=2.2);pan=mat('pan',(.008,.018,.07),.12,.3,coat=1);frm=mat('frm',(.65,.68,.74),.3,1);tank=mat('tank',(.50,.52,.54),.55,noise=12);path=mat('path',(.20,.16,.12),.9);leaf=mat('leaf',(.018,.040,.020),.9,noise=6);lampm=mat('lm',(0,0,0),.5,em=(1,.62,.28),es=40);wat=mat('wat',(.01,.10,.14),.05,coat=1);wg=mat('wg',(0,0,0),.4,em=(.10,.65,.80),es=.55)
    from mathutils import noise as N,Vector
    n=170;V=[];F=[]
    def hgt(x,y):
        d=math.hypot(x*.8,y-6);f=max(0,min(1,(d-15)/26));return f*(5.5*N.noise(Vector((x*.045,y*.045,1.3)))+1.6*N.noise(Vector((x*.13,y*.13,4)))-3.2*min(1,f))+ (0 if y<60 else (y-60)*.03)
    for j in range(n+1):
        for i in range(n+1):x=-85+170*i/n;y=-30+170*j/n;V.append((x,y,hgt(x,y)))
    for j in range(n):
        for i in range(n):k=j*(n+1)+i;F.append((k,k+1,k+n+2,k+n+1))
    me=bpy.data.meshes.new('g');me.from_pydata(V,[],F);me.update();o=ob(me,grd)
    for p in me.polygons:p.use_smooth=True
    # house: three boxes
    def house(x,y,z,sx,sy,sz,rows,cols):
        rbox(sx,sy,sz,.05,wallw,(x,y,z+sz/2));rbox(sx+.8,sy+.8,.22,.04,roof,(x,y,z+sz+.1))
        for r in range(rows):
            for c in range(cols):rbox(sx/cols*.72,.05,sz/rows*.60,.01,win,(x-sx/2+(c+.5)*sx/cols,y-sy/2-.03,z+(r+.5)*sz/rows),seg=1)
        for c in range(2):rbox(.05,sy*.3,sz*.5,.01,win,(x+sx/2+.03,y-sy/4+c*sy/2,z+sz/2),seg=1)
    house(-3.2,9,0,8.5,4.2,2.5,1,5);house(3.9,10.4,0,5.4,5,4.6,2,3);house(-7.6,12.5,0,4,5,3.1,1,2)
    rbox(6,2.3,.06,.05,wg,(-3.4,4.4,.06));rbox(6.5,2.8,.05,.05,wallw,(-3.4,4.4,.02))
    # panels, tilted to the viewer
    for r in range(4):
        for c in range(6):
            x=5.2+c*1.75;y=-3.4+r*2.0;rbox(1.62,1.15,.06,.01,pan,(x-4,y-1,.62),(math.radians(28),0,0),seg=1)
            for g in range(1,4):rbox(.018,1.12,.07,.001,frm,(x-4-.81+g*.405,y-1,.625),(math.radians(28),0,0),seg=1)
            rbox(1.6,.018,.07,.001,frm,(x-4,y-1,.625),(math.radians(28),0,0),seg=1);rbox(.05,.05,.7,.01,frm,(x-4,y-.8,.3),seg=1)
    # three tanks
    for k in range(3):
        x,y=-9.8+k*3.3,-1.6+.9*k;cyl(1.45,2.3,tank,(x,y,1.15),bv=.06);lathe([(1.5,2.3),(1.0,2.62),(.25,2.78),(0,2.8)],frm,(x,y,0));cyl(1.47,.06,frm,(x,y,.8),bv=0);cyl(1.47,.06,frm,(x,y,1.7),bv=0);cyl(.07,1.3,frm,(x+1.6,y-.2,.45),(0,math.pi/2,0),bv=0,v=16)
    # path lights, wall, trees
    for k in range(9):
        x=-12+k*3;cyl(.05,.5,frm,(x,-5.6,.25),bv=0,v=12);sph(.10,lampm,(x,-5.6,.55))
    rbox(30,.25,1.0,.05,wallw,(0,-6.4,.4))
    for i in range(240):
        x=R.uniform(-44,44);y=R.uniform(-9,64)
        if abs(x)<14.5 and y<17.5:continue
        s=R.uniform(.8,1.9);z=hgt(x,y);lathe([(0,0),(.9*s,.5*s),(.55*s,1.5*s),(.62*s,1.5*s),(.3*s,2.5*s),(.34*s,2.5*s),(0,3.8*s)],leaf,(x,y,z),n=9)
    area((-14,-10,26),(math.radians(32),0,-.5),18,18,(.40,.55,1),5200);area((20,40,22),(math.radians(-50),0,.4),20,10,(.45,.55,1),4200)
    for x,y,z,p in((-3.2,5.6,1.6,130),(3.9,6.8,2.4,150)):area((x,y,z),(math.radians(60),0,0),5,1.4,(1,.60,.28),p).visible_camera=False
    cam((-9,-35,20),(-.9,11,5.0),62)
if which=='stash':    # four lit niches in a concrete wall
    S.render.resolution_x,S.render.resolution_y=(432,768) if q<40 else (1512,2688)
    wb.inputs[0].default_value=(.02,.025,.03,1);wb.inputs[1].default_value=.4
    con=mat('con',(.20,.20,.19),.85,noise=7);dk=mat('dk',(.045,.05,.05),.7,noise=9);st=mat('st',(.35,.37,.38),.35,1);gold=mat('gold',(1,.62,.16),.18,1);grn=mat('grn',(.06,.10,.045),.6,noise=30);blk=mat('blk',(.012,.012,.014),.45);wh=mat('wh',(.82,.84,.84),.5);rd=mat('rd',(.60,.02,.02),.5);tealm=mat('tm',(.02,.28,.30),.5);amb=mat('amb',(.45,.14,.01),.12,coat=1);rub=mat('rub',(.02,.022,.022),.42,coat=.3);gls=mat('gls',(.02,.05,.06),.04,coat=1);led=mat('led',(0,0,0),.5,em=(1,.78,.48),es=16)
    NX,NZ=(-1.12,1.12),(3.45,1.05)
    # wall with four holes
    for z,h in((5.35,1.5),(2.25,.34),(-.30,.62)):rbox(8,1.6,h,.05,con,(0,1.8,z))
    for z in NZ:
        for x,w in((-3.6,3.0),(0,.30),(3.6,3.0)):rbox(w,1.6,2.1,.05,con,(x,1.8,z))
    rbox(8,.2,8,.02,dk,(0,2.7,2.5))
    for x in NX:
        for z in NZ:rbox(1.75,.05,.05,.01,led,(x,1.25,z+.98));a_=area((x,1.5,z+.92),(0,0,0),1.6,.5,(1,.80,.55),26);a_.visible_camera=False
    f1=lambda z:z-1.02
    x,z=NX[0],f1(NZ[0])            # long closed cases
    for k,(w,h) in enumerate(((1.62,.36),(1.62,.36),(1.45,.36))):
        zz=z+.19+k*.39;rbox(w,.75,h,.05,grn,(x,1.75,zz));rbox(w+.01,.76,.035,.01,blk,(x,1.75,zz+.03))
        for s in(-.5,.5):rbox(.10,.05,.13,.015,st,(x+s*w*.62,1.36,zz+.02))
        rbox(.34,.06,.05,.02,blk,(x,1.34,zz+.02))
    x,z=NX[1],f1(NZ[0])            # gold bars
    def bar_(x,y,z,r):
        V=[(-.36,-.15,0),(.36,-.15,0),(.36,.15,0),(-.36,.15,0),(-.30,-.10,.15),(.30,-.10,.15),(.30,.10,.15),(-.30,.10,.15)];me=bpy.data.meshes.new('b');me.from_pydata(V,[],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]);o=ob(me,gold,(x,y,z),(0,0,r));b=o.modifiers.new('b','BEVEL');b.width=.022;b.segments=3
    for lv,n_ in enumerate((2,2,2,1,1)):
        for k in range(n_):
            if lv<3:
                for d in range(2):bar_(x+(k-.5)*.77,1.45+.34*d,z+.155*lv,.0)
            else:bar_(x+(lv-3.5)*.06,1.55,z+.155*lv,.06*(1 if lv==3 else -2))
    x,z=NX[0],f1(NZ[1])            # medicine
    for k in range(3):rbox(.50,.45,.62,.02,wh,(x-.55+.55*k,1.85,z+.31));rbox(.30,.02,.09,.005,rd if k!=1 else tealm,(x-.55+.55*k,1.615,z+.34));rbox(.09,.02,.30,.005,rd if k!=1 else tealm,(x-.55+.55*k,1.613,z+.34))
    for k in range(3):rbox(.50,.4,.30,.02,tealm if k==0 else wh,(x-.55+.55*k,1.88,z+.78));rbox(.40,.02,.05,.005,wh if k==0 else tealm,(x-.55+.55*k,1.67,z+.78))
    for k in range(4):cyl(.11,.30,amb,(x-.58+.39*k,1.38,z+.15),bv=.02);cyl(.12,.09,wh,(x-.58+.39*k,1.38,z+.34),bv=.015)
    x,z=NX[1],f1(NZ[1])            # gas mask
    def mask(x,y,z,s):
        sph(.50*s,rub,(x,y,z),(.92,.80,1.12));sph(.33*s,rub,(x,y-.26*s,z-.24*s),(1,.9,.85))
        for d in(-1,1):
            cyl(.185*s,.12*s,rub,(x+d*.21*s,y-.40*s,z+.13*s),(math.pi/2-.12,0,d*.30),bv=.02);cyl(.150*s,.14*s,gls,(x+d*.215*s,y-.415*s,z+.13*s),(math.pi/2-.12,0,d*.30),bv=.02);lathe([(.15*s,0),(.19*s,.0),(.19*s,.03*s),(.15*s,.03*s)],st,(x+d*.225*s,y-.445*s,z+.127*s),ro=(math.pi/2-.12,0,d*.30))
        cyl(.17*s,.30*s,tank_,(x,y-.62*s,z-.27*s),(math.pi/2,0,0),bv=.03);cyl(.185*s,.05*s,st,(x,y-.55*s,z-.27*s),(math.pi/2,0,0),bv=.01)
        for k in range(4):cyl(.13*s,.015*s,blk,(x,y-(.775+.004*k)*s,z-.27*s),(math.pi/2,0,0),bv=0)
        for d in(-1,1):rbox(.10*s,.7*s,.05*s,.01,blk,(x+d*.44*s,y+.1*s,z+.25*s))
    tank_=mat('tk',(.10,.13,.08),.5)
    mask(x,1.85,z+.72,1.15)
    rbox(1.3,.6,.16,.03,dk,(x,1.85,z+.08))
    area((0,-4,5),(math.radians(55),0,0),5,2,(.55,.75,1),70);area((-4,-3,2),(math.radians(80),0,-.9),2,3,(.4,.7,.8),40)
    cam((0,-6.4,2.3),(0,2,2.28),68)
if which=='blast':    # heavy round door at the end of a concrete tunnel
    wb.inputs[0].default_value=(.02,.03,.03,1);wb.inputs[1].default_value=.4
    con=mat('con',(.17,.18,.17),.85,noise=5);fl=mat('fl',(.06,.065,.065),.25,noise=9,coat=.3);st=mat('st',(.33,.35,.36),.38,1,noise=14);dk=mat('dk',(.07,.08,.085),.45,.8);yl=mat('yl',(.80,.42,.02),.5);rled=mat('rled',(0,0,0),.5,em=(1,.05,.02),es=22);led=mat('led',(0,0,0),.5,em=(.75,1,.88),es=9)
    rbox(9,30,.2,.01,fl,(0,6,-.1),seg=1)
    for s in(-1,1):rbox(.6,30,7,.02,con,(s*3.3,6,3.4),seg=1)
    rbox(8,30,.5,.02,con,(0,6,6.2),seg=1)
    for k in range(7):
        y=-3+k*2.1
        for s in(-1,1):rbox(.35,.5,6.2,.05,con,(s*2.95,y,3.0))
        rbox(6.2,.5,.5,.05,con,(0,y,5.8));rbox(1.7,.16,.06,.02,led,(0,y+1.0,5.9))
        if k%2:area((0,y+1.0,5.8),(0,0,0),1.7,.3,(.75,1,.9),60).visible_camera=False
    rbox(8,.6,8,.02,con,(0,12.4,3.4),seg=1);R0=2.15;z0=2.75;Ry=(math.pi/2,0,0)
    lathe([(R0,0),(R0+.42,0),(R0+.42,.35),(R0,.35)],dk,(0,12.12,z0),ro=Ry,n=96);cyl(R0,.5,st,(0,12.05,z0),Ry,bv=.10,v=128);cyl(R0*.80,.16,dk,(0,11.76,z0),Ry,bv=.04,v=128);cyl(R0*.62,.16,st,(0,11.68,z0),Ry,bv=.05,v=128)
    for k in range(20):t=k*math.pi/10;cyl(.095,.14,st,(1.93*math.cos(t),11.76,z0+1.93*math.sin(t)),Ry,bv=.02,v=24)
    for k in range(8):t=k*math.pi/4+.2;cyl(.09,.95,st,(1.32*math.cos(t),11.58,z0+1.32*math.sin(t)),(0,math.pi/2-t,0),bv=.02,v=24)
    bpy.ops.mesh.primitive_torus_add(major_radius=.62,minor_radius=.065,location=(0,11.30,z0),rotation=Ry,major_segments=96);bpy.context.object.data.materials.append(yl);bpy.ops.object.shade_smooth()
    for k in range(5):t=k*2*math.pi/5+.3;cyl(.045,.60,yl,(.31*math.cos(t),11.30,z0+.31*math.sin(t)),(0,math.pi/2-t,0),bv=0,v=20)
    cyl(.16,.5,st,(0,11.42,z0),Ry,bv=.03)
    for s in(-1,1):rbox(.5,.3,.14,.03,dk,(s*2.6,11.95,5.2));sph(.13,rled,(s*2.6,11.75,5.2));area((s*2.5,11.3,5.0),(math.radians(100),0,0),.4,.4,(1,.08,.04),34).visible_camera=False
    for k in range(14):rbox(.30,.03,.16,.001,yl if k%2 else dk,(-2.1+k*.32,11.95,.10),seg=1)
    spot((0,2,5.7),(0,12,2.8),.8,(.85,1,.92),650,.4)
    cam((0,-4.6,2.3),(0,12,2.95),53)
if which in('studio','desk'):   # night news studio: big screen wall, lit desk
    S.render.film_transparent=which=='desk'
    wb.inputs[0].default_value=(.02,.03,.06,1);wb.inputs[1].default_value=.5
    fl=mat('fl',(.012,.016,.03),.10,coat=.8);pn=mat('pn',(.02,.035,.08),.35,.2);gl=mat('gl',(0,0,0),.5,em=(1,.22,.10),es=6);bl=mat('bl',(0,0,0),.5,em=(.10,.42,1),es=5);dt=mat('dt',(0,0,0),.5,em=(.12,.45,.95),es=2.0);top=mat('top',(.60,.64,.70),.18,coat=1);body=mat('body',(.03,.05,.11),.3,.3,coat=.5)
    if which=='studio':
        rbox(16,20,.2,.01,fl,(0,6,-.1),seg=1);rbox(16,.3,12,.01,pn,(0,11,5),seg=1)
        # dotted world, built from noise so that it is no real map
        from mathutils import noise as N,Vector
        for i in range(46):
            for j in range(40):
                x,z=-4.6+i*.2,1.6+j*.2
                if N.noise(Vector((x*.55+3,z*.62,7.7)))+.35*N.noise(Vector((x*1.7,z*1.9,2)))>.06:
                    bpy.ops.mesh.primitive_plane_add(size=.115,location=(x,10.82,z),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(dt)
        for s in(-1,1):
            rbox(.9,.7,10,.05,pn,(s*3.35,9.6,4.6));rbox(.07,.05,9.4,.01,gl,(s*2.86,9.25,4.6),seg=1);rbox(.05,.05,9.4,.01,bl,(s*3.72,9.22,4.6),seg=1)
        rbox(6.0,.06,.06,.01,gl,(0,10.7,1.25),seg=1)
    else:
        lathe([(0,1.62),(3.55,1.62),(3.62,1.68),(3.62,1.80),(3.55,1.86),(0,1.86)],top,(0,4.6,0),n=128);lathe([(3.10,-.5),(3.35,1.62)],body,(0,4.6,0),n=128);lathe([(3.40,1.42),(3.43,1.42),(3.43,1.52),(3.40,1.52)],gl,(0,4.6,0),n=128)
        for k in range(34):
            t=-math.pi*k/33
            if k%2:rbox(.05,.04,1.6,.01,bl if k%4==1 else pn,(3.27*math.cos(t),4.6+3.27*math.sin(t),.6),(0,0,t+math.pi/2),seg=1)
        pp=mat('pp',(.85,.85,.82),.7);rbox(.9,.62,.02,.004,pp,(-1.0,2.7,1.88),(0,0,.12));rbox(.9,.62,.02,.004,pp,(-.93,2.72,1.90),(0,0,.02));mg=mat('mg',(.55,.06,.03),.3,coat=1);lathe([(0,1.87),(.17,1.87),(.19,1.92),(.19,2.24),(.165,2.24),(.16,1.95),(0,1.95)],mg,(1.35,2.5,0))
    area((-4,-2,8),(math.radians(48),0,-.5),4,3,(1,.93,.85),420);area((4.5,2,6),(math.radians(60),0,.9),2,3,(.35,.6,1),220);area((0,8,9),(math.radians(-20),0,0),6,2,(.4,.6,1),260)
    cam((0,-7.4,3.35),(0,6,3.55),40)
if which=='poor':     # our escape plan: one inverter, two packets
    wb.inputs[0].default_value=(.02,.02,.045,1);wb.inputs[1].default_value=.45
    wall=mat('wall',(.16,.24,.26),.85,noise=5);tb=mat('tb',(.22,.10,.04),.45,noise=9,coat=.3);inv=mat('inv',(.72,.70,.64),.45);dk=mat('dk',(.03,.03,.035),.5);rd=mat('rd',(.70,.03,.02),.5);gled=mat('gled',(0,0,0),.5,em=(.1,1,.25),es=30);rl=mat('rl',(0,0,0),.5,em=(1,.05,.02),es=30);yl=mat('yl',(.95,.52,.03),.28,coat=1);rr=mat('rr',(.75,.04,.02),.28,coat=1);wx=mat('wx',(.85,.78,.62),.5);fl_=mat('fl_',(0,0,0),.5,em=(1,.55,.16),es=60);wh=mat('wh',(.85,.82,.72),.6);nd=mat('nd',(.95,.70,.25),.5)
    rbox(12,.3,12,.01,wall,(0,7,4),seg=1);rbox(9,4.4,.3,.04,tb,(0,4.6,1.2));rbox(9,.2,3,.02,tb,(0,2.75,-.5));rbox(9,.05,.06,.01,dk,(0,2.63,.45),seg=1)
    rbox(2.5,1.5,1.35,.16,inv,(-.95,5.0,2.03));rbox(1.5,.04,.42,.03,dk,(-1.15,4.24,2.35));sph(.05,gled,(-1.55,4.20,2.38));sph(.05,rl,(-1.30,4.20,2.38))
    for k in range(6):rbox(1.4,.04,.035,.01,dk,(-1.15,4.24,1.62+k*.085))
    cyl(.15,.12,rd,(-.02,4.22,2.33),(math.pi/2,0,0));
    for k,(x,r,m_) in enumerate(((1.25,-.22,yl),(1.95,.16,rr))):
        o=rbox(.92,.24,1.05,.10,m_,(x,4.1+.3*k,1.90),(math.radians(-14),0,r),seg=6);c,s=math.cos(r),math.sin(r)
        rbox(.94,.03,.07,.005,wh,(x-.0,4.1+.3*k+.10,2.42),(math.radians(-14),0,r),seg=1)
        for j in range(5):
            bpy.ops.mesh.primitive_torus_add(major_radius=.07+.045*j,minor_radius=.013,location=(x+.13*s*1.0,4.1+.3*k-.14*c,1.86),rotation=(math.radians(76),0,r));bpy.context.object.data.materials.append(nd)
        cu=bpy.data.curves.new('t','FONT');cu.body='NOODLES';cu.size=.150;cu.align_x='CENTER';cu.extrude=.008;cu.offset=.006;to=bpy.data.objects.new('t',cu);S.collection.objects.link(to);to.data.materials.append(wh);to.location=(x+.13*s-.05*s,4.1+.3*k-.155*c-.05,2.17);to.rotation_euler=(math.radians(76),0,r)
    cyl(.14,.62,wx,(-2.55,3.9,1.66),bv=.03);lathe([(0,0),(.055,.06),(.065,.14),(.03,.27),(0,.36)],fl_,(-2.55,3.9,2.02));cyl(.34,.05,wh,(-2.55,3.9,1.375))
    _p=area((-2.4,3.4,2.5),(math.radians(80),0,-1.2),.35,.35,(1,.55,.20),75);_p.visible_camera=False;_q=area((-1.2,2.2,3.6),(math.radians(48),0,-.2),1.6,1.0,(1,.60,.28),70);_q.visible_camera=False;area((4,1,6),(math.radians(50),0,.8),3,3,(.30,.45,1),110)
    cam((.0,-4.9,3.4),(.0,5,3.05),78)
if which=='kids':    # a child's room: plain wall for the height chart, toys, sunlight
    wb.inputs[0].default_value=(.55,.70,1,1);wb.inputs[1].default_value=.45
    wall=mat('wall',(.30,.52,.60),.9,noise=5);skirt=mat('sk',(.85,.82,.76),.5);fl=mat('fl',(.46,.25,.11),.35,coat=.3,noise=6);rug=mat('rug',(.86,.70,.42),.95);rug2=mat('rug2',(.80,.28,.16),.95);wh=mat('wh',(.85,.83,.78),.5);red=mat('red',(.75,.09,.05),.4);yl=mat('yl',(.92,.55,.05),.4);bl=mat('bl',(.05,.20,.60),.4);gr=mat('gr',(.08,.42,.20),.45);wood=mat('wood',(.50,.28,.12),.5,noise=9);fur=mat('fur',(.42,.22,.10),.95);dk=mat('dk',(.03,.02,.02),.4);glow=mat('glow',(0,0,0),.5,em=(1,.72,.36),es=7)
    rbox(14,20,.2,.01,fl,(0,6,-.1),seg=1);rbox(14,.3,12,.01,wall,(0,9,5),seg=1);rbox(14,.12,.34,.02,skirt,(0,8.8,.17))
    for k in range(9):rbox(.02,20,.02,.001,dk,(-4+k*1.0,6,.001),seg=1)
    # paper stars and clouds on the wall
    for x,z,r in((-1.9,6.9,.16),(-1.2,7.5,.11),(1.9,7.1,.15),(2.3,6.2,.10),(-2.4,5.8,.10),(1.2,7.8,.10)):cyl(r,.03,yl,(x,8.82,z),(math.pi/2,0,0),v=5,bv=0)
    for x,z in((-1.6,6.2),(1.75,6.65)):
        for d,h,r in((-.28,0,.2),(0,.09,.28),(.3,0,.21)):sph(r,wh,(x+d,8.84,z+h),(1,.12,.8))
    # bunting
    for k in range(13):
        x=-3+k*.5;z=8.5-.55*(1-((k-6)/6)**2);o=cyl(.20,.02,(red,yl,bl,gr,wh)[k%5],(x,8.78,z-.13),(math.pi/2,0,math.pi),v=3,bv=0)
    # shelf left with toys
    rbox(1.5,.6,.09,.03,wood,(-2.25,8.4,3.3));rbox(.34,.34,.34,.05,red,(-2.7,8.35,3.52));rbox(.34,.34,.34,.05,yl,(-2.3,8.35,3.52),(0,0,.3));rbox(.34,.34,.34,.05,bl,(-2.5,8.35,3.86),(0,0,.15));sph(.26,gr,(-1.8,8.35,3.61))
    # teddy on the floor
    X,Y=-2.35,7.2;sph(.42,fur,(X,Y,.42),(1,.9,1.05));sph(.32,fur,(X,Y-.05,1.02));sph(.13,fur,(X-.24,Y,1.26));sph(.13,fur,(X+.24,Y,1.26));sph(.14,wh,(X,Y-.30,.95),(1,.7,.8));sph(.045,dk,(X,Y-.40,.99));sph(.035,dk,(X-.12,Y-.33,1.10));sph(.035,dk,(X+.12,Y-.33,1.10))
    for d in(-1,1):sph(.17,fur,(X+d*.32,Y-.34,.16),(1,1.3,.9));sph(.14,fur,(X+d*.42,Y-.1,.62),(1.1,.9,1))
    # blocks and a ball on the right
    rbox(.42,.42,.42,.05,yl,(2.25,7.0,.21),(0,0,.3));rbox(.42,.42,.42,.05,bl,(2.75,7.2,.21),(0,0,-.2));rbox(.42,.42,.42,.05,red,(2.48,7.1,.64),(0,0,.1));sph(.36,gr,(1.9,6.3,.36))
    cyl(2.5,.03,rug,(0,5.0,.015),v=96);cyl(2.1,.036,rug2,(0,5.0,.015),v=96);cyl(1.8,.042,rug,(0,5.0,.015),v=96)
    # fairy lights
    for k in range(22):
        x=-3.1+k*.295;sph(.045,glow,(x,8.72,5.15+.16*math.sin(k*.9)-.1*math.cos(k*.45)))
    a=area((-6,1,7),(math.radians(55),0,-.95),2.4,3.4,(1,.86,.66),620);area((4,0,7),(math.radians(48),0,.6),4,3,(.75,.86,1),190);spot((-7,3,8.5),(.6,8.8,3.6),.35,(1,.80,.50),900,.25)
    cam((0,-5.2,3.0),(0,9,2.75),66)
if which=='gala':    # award night: red carpet, ropes, big curtain, bulbs
    wb.inputs[0].default_value=(.10,.04,.05,1);wb.inputs[1].default_value=.5
    cur=mat('cur',(.42,.012,.020),.75);car=mat('car',(.52,.012,.018),.95,noise=40);fl=mat('fl',(.03,.02,.025),.15,coat=.7);gd=mat('gd',(1,.60,.18),.22,1);bulb=mat('bulb',(0,0,0),.5,em=(1,.70,.34),es=9);rope=mat('rope',(.50,.015,.03),.6);dk=mat('dk',(.05,.03,.035),.5)
    rbox(16,24,.2,.01,fl,(0,6,-.1),seg=1);rbox(3.6,24,.05,.02,car,(0,5,.02),seg=1)
    V=[];F=[];n=260
    for i in range(n+1):
        x=-5+10*i/n;y=9.6+.26*math.sin(x*7)+.10*math.sin(x*17+1);V+=[(x,y,0),(x,y,10)]
    for i in range(n):F.append((2*i,2*i+2,2*i+3,2*i+1))
    me=bpy.data.meshes.new('c');me.from_pydata(V,[],F);me.update();o=ob(me,cur)
    for p in me.polygons:p.use_smooth=True
    for s in(-1,1):
        rbox(.55,.5,10,.05,dk,(s*3.0,8.7,4.6))
        for k in range(22):sph(.085,bulb,(s*3.0,8.38,.5+k*.42))
        for y in(7.4,5.2,3.0):
            cyl(.24,.06,gd,(s*2.05,y,.05),v=64);cyl(.045,1.35,gd,(s*2.05,y,.70),v=32);sph(.10,gd,(s*2.05,y,1.42))
        for a_,b_ in((7.4,5.2),(5.2,3.0)):
            for k in range(24):
                q=(k+.5)/24;y=a_+(b_-a_)*q;z=1.28-.42*math.sin(math.pi*q);sph(.062,rope,(s*2.05,y,z),(1,1.4,1))
    rbox(6.6,.4,.7,.06,dk,(0,8.6,8.6))
    for k in range(15):sph(.085,bulb,(-2.9+k*.415,8.34,8.6))
    spot((-3,1,9),(0,8.5,4),.6,(1,.80,.62),1100,.5);spot((3,1,9),(0,8.5,3),.6,(1,.70,.55),1100,.5);area((-4,-3,7),(math.radians(52),0,-.5),3,3,(1,.86,.72),240);spot((0,2,10),(0,5,0),.5,(1,.86,.7),700,.5)
    cam((0,-5.0,3.0),(0,9,2.95),70)
if which=='wed':     # a virtual wedding on a lake at sunset
    from mathutils import noise as N,Vector
    wb.inputs[0].default_value=(.50,.28,.42,1);wb.inputs[1].default_value=.55
    water=mat('wat',(.05,.10,.22),.06,coat=1);deck=mat('deck',(.62,.42,.27),.5,noise=9);dk=mat('dk',(.10,.05,.03),.6);wh=mat('wh',(.92,.88,.84),.5);pk=mat('pk',(.90,.30,.40),.6);pk2=mat('pk2',(.95,.62,.64),.6);cr=mat('cr',(.95,.84,.66),.6);lf=mat('lf',(.06,.24,.10),.7);bulb=mat('bulb',(0,0,0),.5,em=(1,.70,.36),es=14);hill=mat('hill',(.16,.09,.22),.95);sky=mat('sky',(0,0,0),1,em=(1,.42,.30),es=.8);sun=mat('sun',(0,0,0),1,em=(1,.62,.26),es=9);car=mat('car',(.90,.84,.80),.9)
    nt=sky.node_tree.nodes;ln=sky.node_tree.links;tc=nt.new('ShaderNodeTexCoord');sp=nt.new('ShaderNodeSeparateXYZ');rp=nt.new('ShaderNodeValToRGB');bs=[x for x in nt if x.type=='BSDF_PRINCIPLED'][0]
    ln.new(tc.outputs['Generated'],sp.inputs[0]);ln.new(sp.outputs['Z'],rp.inputs[0]);ln.new(rp.outputs[0],bs.inputs['Emission Color']);e=rp.color_ramp.elements;e[0].position=.02;e[0].color=(1,.52,.22,1);e[1].position=.95;e[1].color=(.10,.09,.36,1);m1=e.new(.22);m1.color=(1,.30,.30,1);m2=e.new(.50);m2.color=(.52,.18,.48,1)
    rbox(160,.2,56,.01,sky,(0,70,27),seg=1);sph(3.0,sun,(1.2,69,6.0),(1,.05,1));rbox(200,140,.1,.001,water,(0,60,-.5),seg=1)
    for k in range(26):
        x=-44+k*3.6;sph(4.2+1.8*math.sin(k*1.7),hill,(x,64,-.6),(1.5,.3,.85+.35*math.sin(k*.9)))
    for k in range(22):rbox(6.4,.46,.16,.02,deck,(0,-3+k*.5,-.05),seg=2)
    rbox(1.7,11,.03,.01,car,(0,2.6,.05),seg=1)
    for k in range(120):
        x=R.uniform(-1.6,1.6);o=sph(.05,(pk,pk2)[k%2],(x,R.uniform(-2,7.6),.075),(1,1.3,.15))
    # arch of flowers
    for s in(-1,1):cyl(.07,4.6,wh,(s*2.0,7.6,2.3),v=24)
    for k in range(190):
        q=k/189
        if q<.33:p=(-2.0,4.6*q/.33)
        elif q<.67:a_=math.pi*(1-(q-.33)/.34);p=(2.0*math.cos(a_),4.6+1.15*math.sin(a_))
        else:p=(2.0,4.6*(1-(q-.67)/.33))
        r=R.uniform(.12,.25);sph(r,(pk,pk2,cr,lf,wh)[k%5],(p[0]+R.uniform(-.16,.16),7.55+R.uniform(-.22,.15),p[1]+R.uniform(-.12,.12)),(1,1,.85))
    # string lights and posts
    for s in(-1,1):
        for y in(6.6,3.0):cyl(.05,3.4,dk,(s*2.95,y,1.7),v=20)
        for k in range(11):
            q=k/10;sph(.07,bulb,(s*2.95,6.6-3.6*q,3.35-.5*math.sin(math.pi*q)))
        for y in(6.2,4.9,3.6):
            cyl(.13,.34,wh,(s*2.35,y,.2),v=32)
            for j in range(9):sph(.11,(pk,cr,pk2)[j%3],(s*2.35+.13*math.cos(j*2.4),y+.13*math.sin(j*2.4),.45+.05*(j%3)))
    for s in(-1,1):
        for k in range(13):q=k/12;sph(.075,bulb,(s*2.0-s*q*0+ (s*1.0)*q,7.6-1.0*q,5.2-1.9*q-.35*math.sin(math.pi*q)))
    area((-4,-3,7),(math.radians(52),0,-.5),4,4,(1,.80,.70),330);area((4,2,5),(math.radians(70),0,1.0),2,3,(1,.45,.35),160);_s=area((3.5,30,7),(math.radians(-80),0,0),10,6,(1,.55,.28),2600);_s.visible_camera=False;_s.visible_glossy=False
    cam((0,-6.0,3.0),(0,9,2.75),62)
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
