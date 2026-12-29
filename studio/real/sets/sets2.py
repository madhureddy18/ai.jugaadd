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
if which=='night':     # his bedroom, city outside
    wb.inputs[0].default_value=(.010,.016,.05,1);wb.inputs[1].default_value=.7
    wall=mat('wall',(.045,.06,.13),.8,noise=30);fl=mat('fl',(.05,.035,.04),.3);wood=mat('wood',(.16,.07,.03),.4,noise=8);bed=mat('bed',(.10,.16,.42),.85,sheen=.6,noise=20);pil=mat('pil',(.55,.58,.75),.85,sheen=.5,noise=16);cur=mat('cur',(.06,.10,.30),.85,sheen=.7);frame=mat('fr',(.75,.78,.9),.4);fairy=mat('fairy',(1,.7,.3),.5,em=(1,.50,.16),es=30);lamp=mat('lamp',(1,.7,.4),.6,em=(1,.52,.22),es=5)
    rbox(12,14,.2,.01,fl,(0,4,-.1),seg=1)
    for x,z,sx,sz in((-4.1,3,5,8),(4.1,3,5,8),(0,.45,3.4,1.9),(0,5.9,3.4,2.2)):rbox(sx,.25,sz,.01,wall,(x,8,z),seg=1)
    for x in(-1.6,0,1.6):rbox(.09,.12,3.5,.02,frame,(x,7.9,3.1))
    for z in(1.42,3.2,4.78):rbox(3.3,.12,.09,.02,frame,(0,7.9,z))
    rbox(3.7,.6,.10,.03,frame,(0,7.65,1.36))
    for s in(-1,1):
        for i in range(9):cyl(.13,3.9,cur,(s*(1.45+i*.17),7.62+.07*(i%2),3.1),bv=0,v=24)
    # city
    for i in range(74):
        x=R.uniform(-8,8);y=R.uniform(22,40);hh=R.uniform(2.5,9);b=mat(f'b{i%6}',(.012,.018,.045),.7);rbox(R.uniform(1,2.2),1,hh,.01,b,(x,y,hh/2-2.5),seg=1)
        for k in range(9):
            c=R.choice([(1,.55,.2),(1,.75,.45),(.35,.6,1),(1,.35,.3)]);m=mat(f'c{i}_{k}',(0,0,0),.5,em=c,es=R.uniform(20,60));rbox(.17,.02,.20,.001,m,(x+R.uniform(-.45,.45),y-.54,R.uniform(-.5,hh-2.8)),seg=1)
    moon=mat('moon',(1,1,1),.5,em=(.8,.88,1),es=7);sph(.75,moon,(2.9,45,12.9))
    # bed
    rbox(3.6,.22,1.5,.12,wood,(0,7.2,.95));rbox(3.5,4.4,.55,.18,bed,(0,5.0,.45));rbox(3.6,3.2,.34,.16,bed,(0,4.2,.78))
    for s in(-1,1):rbox(1.35,.75,.42,.19,pil,(s*.85,6.55,1.02),(.45,0,s*.06))
    for s in(-1,1):rbox(.8,.7,.75,.05,wood,(s*2.45,6.9,.38));
    cyl(.05,.4,wood,(2.35,6.8,.95));o=cyl(.32,.42,lamp,(2.35,6.8,1.32));cyl(.05,.4,wood,(-2.35,6.8,.95));cyl(.32,.42,lamp,(-2.35,6.8,1.32))
    for i in range(34):
        u=i/33;x=-2.7+5.4*u;z=5.35-.42*abs(math.sin(u*math.pi*4));sph(.045,fairy,(x,7.55,z))
    area((0,7.2,3.6),(math.radians(-70),0,0),3,3,(.45,.62,1),260);area((-4,0,5),(math.radians(50),0,-.7),3,3,(.35,.45,1),180);area((4,1,3),(math.radians(65),0,.9),2,2,(1,.5,.25),120)
    cam((0,-3.6,2.0),(0,8,2.75),46,1.6,8)
if which=='hall':      # twelve arches, one for each month
    wb.inputs[0].default_value=(.012,.010,.05,1);wb.inputs[1].default_value=.5
    st=mat('st',(.05,.055,.16),.35,.1,coat=.3);fl=mat('fl',(.015,.017,.06),.08,coat=.6);gate=mat('gate',(1,.8,.5),.5,em=(1,.55,.18),es=1.9)
    rbox(14,60,.2,.01,fl,(0,20,-.1),seg=1)
    for k in range(12):
        y=1.8+k*2.35;c=(1,.45-.02*k,.14+.01*k) if k%2 else (.30,.42,1);n=mat(f'n{k}',(0,0,0),.5,em=c,es=1.5);Rr=2.15
        for s in(-1,1):rbox(.42,.5,3.2,.06,st,(s*Rr,y,1.6));rbox(.05,.54,3.1,.01,n,(s*(Rr-.23),y,1.6),seg=1)
        v=[];f=[];sg=48
        for i in range(sg+1):
            a=math.pi*i/sg
            for r_,yy in((Rr-.21,-.25),(Rr+.21,-.25),(Rr+.21,.25),(Rr-.21,.25)):v.append((r_*math.cos(a),y+yy,3.2+r_*math.sin(a)))
        for i in range(sg):
            for j in range(4):f.append((i*4+j,i*4+(j+1)%4,(i+1)*4+(j+1)%4,(i+1)*4+j))
        me=bpy.data.meshes.new('ar');me.from_pydata(v,[],f);ob(me,st)
        v=[];f=[]
        for i in range(sg+1):
            a=math.pi*i/sg;v+=[((Rr-.225)*math.cos(a),y-.27,3.2+(Rr-.225)*math.sin(a)),((Rr-.225)*math.cos(a),y+.27,3.2+(Rr-.225)*math.sin(a))]
        for i in range(sg):f.append((2*i,2*i+1,2*i+3,2*i+2))
        me=bpy.data.meshes.new('ar2');me.from_pydata(v,[],f);ob(me,n)
    bpy.ops.mesh.primitive_circle_add(radius=2.1,vertices=96,fill_type='NGON',location=(0,31,3.2),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(gate);rbox(4.2,.1,3.2,.01,gate,(0,31.05,1.6),seg=1)
    area((0,30,3),(math.radians(-90),0,0),4,5,(1,.6,.28),900).visible_camera=False;area((-5,-2,6),(math.radians(50),0,-.8),3,3,(.4,.5,1),220);area((5,-2,5),(math.radians(55),0,.9),3,3,(1,.55,.3),160)
    cam((0,-4.2,1.9),(0,10,2.75),46,1.6,9)
if which=='scam':      # where the fake call is made
    wb.inputs[0].default_value=(.02,.002,.004,1);wb.inputs[1].default_value=.5
    met=mat('met',(.025,.022,.028),.35,.6,noise=60);fl=mat('fl',(.015,.010,.012),.12,coat=.4);red=mat('red',(0,0,0),.5,em=(1,.02,.03),es=1.5);cab=mat('cab',(.02,.018,.022),.4)
    rbox(12,40,.2,.01,fl,(0,14,-.1),seg=1);rbox(12,40,.2,.01,met,(0,14,6.6),seg=1)
    BX=[]
    for s in(-1,1):
        for k in range(9):
            y=2.2+k*1.9;rbox(1.1,1.6,5.4,.05,met,(s*2.75,y,2.7))
            for j in range(15):
                z=.4+j*.34;BX.append(((s*2.18,y,z),(.04,1.36,.26),9))
                for qk in range(R.randint(2,6)):BX.append(((s*2.14,y-.6+qk*.2,z+R.uniform(-.06,.06)),(.03,.05,.05),R.randint(0,8)))
            rbox(.05,.05,5.2,.01,red,(s*2.17,y-.92,2.7),seg=1)
    for mi in range(10):
        m=cab if mi==9 else mat(f'led{mi}',(0,0,0),.5,em=[(1,.03,.03),(1,.03,.03),(1,.02,.05),(1,.04,.02),(1,.03,.03),(1,.35,.05),(1,.1,.3),(1,.03,.03),(1,.05,.02)][mi],es=1.6+.5*mi);v=[];f=[]
        for (x,y,z),(a_,b_,c_),qi in BX:
            if qi!=mi:continue
            n0=len(v);v+=[(x+i*a_/2,y+j*b_/2,z+k_*c_/2) for i in(-1,1) for j in(-1,1) for k_ in(-1,1)];f+=[tuple(n0+w for w in q_) for q_ in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]
        me=bpy.data.meshes.new('bx');me.from_pydata(v,[],f);ob(me,m)
    for i in range(16):
        x=R.uniform(-2.3,2.3);v=[(x+.5*math.sin(t*.3+i),t,6.2-.5*abs(math.sin(t*.28+i*.7))-.02*i) for t in range(0,24)];cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';sp=cu.splines.new('NURBS');sp.points.add(len(v)-1)
        for p,qq in zip(sp.points,v):p.co=(*qq,1)
        cu.bevel_depth=.045;cu.materials.append(cab if i%4 else red);S.collection.objects.link(bpy.data.objects.new('c',cu))
    end=mat('end',(0,0,0),.5,em=(1,.04,.04),es=1.6);bpy.ops.mesh.primitive_torus_add(major_radius=1.35,minor_radius=.05,major_segments=96,location=(0,20,3.4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(end);bpy.ops.mesh.primitive_torus_add(major_radius=1.0,minor_radius=.03,major_segments=96,location=(0,20,3.4),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(end)
    area((0,19,3.4),(math.radians(-90),0,0),3,3,(1,.06,.05),260).visible_camera=False;area((0,4,6.4),(0,0,0),3,10,(1,.10,.08),110).visible_camera=False;area((-4,-3,5),(math.radians(55),0,-.6),3,3,(1,.35,.3),120)
    cam((0,-4.0,1.9),(0,9,2.9),46,1.6,8.5)
if which=='home':      # a warm family room
    wb.inputs[0].default_value=(.05,.03,.02,1);wb.inputs[1].default_value=.8
    wall=mat('wall',(.62,.36,.20),.85,noise=30);fl=mat('fl',(.20,.09,.045),.28,noise=5);sofa=mat('sofa',(.04,.22,.20),.8,sheen=.7,noise=24);c1=mat('c1',(.85,.32,.06),.8,sheen=.5,noise=24);c2=mat('c2',(.80,.60,.25),.8,sheen=.5,noise=24);wood=mat('wood',(.17,.07,.03),.4,noise=8);lamp=mat('lamp',(1,.8,.5),.6,em=(1,.60,.28),es=6);leaf=mat('leaf',(.03,.20,.06),.45);pot=mat('pot',(.75,.30,.14),.6);rug=mat('rug',(.45,.07,.05),.95,noise=60);brass=mat('brass',(.8,.5,.18),.25,1);cre=mat('cre',(.9,.84,.72),.6);flame=mat('flame',(1,.6,.2),.5,em=(1,.42,.08),es=40)
    rbox(14,16,.2,.01,fl,(0,4,-.1),seg=1);rbox(14,.25,9,.01,wall,(0,8.2,4.4),seg=1);rbox(5.4,3.4,.05,.02,rug,(0,4.2,.03))
    rbox(4.6,1.5,.55,.18,sofa,(0,6.9,.55));rbox(4.6,.5,1.35,.2,sofa,(0,7.65,1.05),(.08,0,0))
    for s in(-1,1):rbox(.5,1.6,.95,.2,sofa,(s*2.35,6.9,.75));rbox(2.0,1.35,.32,.14,sofa,(s*1.05,6.8,.92))
    rbox(.85,.3,.85,.16,c1,(-1.55,6.95,1.5),(.25,.2,.15));rbox(.8,.3,.8,.16,c2,(1.5,6.95,1.48),(.25,-.25,-.1))
    for i,(x,z,w_,h_) in enumerate(((-1.55,4.0,1.0,1.3),(-.25,4.35,1.15,.9),(-.25,3.35,1.15,.8),(1.05,3.9,1.1,1.4))):
        rbox(w_,.08,h_,.03,wood,(x,8.0,z));g=mat(f'g{i}',[(.75,.45,.25),(.25,.45,.55),(.7,.6,.35),(.55,.3,.35)][i],.6);rbox(w_-.18,.05,h_-.18,.01,g,(x,7.95,z),seg=1)
        for q in range(2+i%2):sph(.11,cre,(x-.2+.22*q,7.93,z-.02),(1,.1,1));sph(.2,sofa if q%2 else c1,(x-.2+.22*q,7.93,z-.32),(1,.1,1))
    cyl(.05,3.1,brass,(2.85,7.3,1.6));cyl(.42,.6,lamp,(2.85,7.3,3.35))
    cyl(.38,.6,pot,(-2.85,7.1,.3))
    for i in range(26):
        a=R.uniform(0,6.28);r=R.uniform(.1,.55);sph(.30,leaf,(-2.85+r*math.cos(a),7.1+r*math.sin(a)*.6,1.0+R.uniform(0,1.4)),(.28,.10,1))
    rbox(1.7,.8,.10,.04,wood,(0,4.6,.62));[cyl(.05,.6,wood,(s*.7,4.6,.3)) for s in(-1,1)]
    for x in(-.45,0,.45):cyl(.13,.09,brass,(x,4.5,.72));sph(.05,flame,(x,4.5,.84),(1,1,1.7))
    l=bpy.data.lights.new('p','POINT');l.energy=150;l.color=(1,.62,.32);l.shadow_soft_size=.4;lo=bpy.data.objects.new('p',l);S.collection.objects.link(lo);lo.location=(2.7,6.9,3.2)
    area((-5,-1,6),(math.radians(48),0,-.8),4,4,(1,.72,.45),420);area((5,0,5),(math.radians(55),0,.8),3,3,(1,.55,.30),200)
    cam((0,-3.8,2.0),(0,8,2.75),46,1.8,9)
if which=='vault':     # a hall of honour: warm light in deep teal niches, a round stage
    wb.inputs[0].default_value=(.008,.03,.035,1);wb.inputs[1].default_value=.6
    st=mat('st',(.035,.24,.25),.42,.05,coat=.35,noise=5);dk=mat('dk',(.02,.11,.12),.35,coat=.4);fl=mat('fl',(.010,.035,.04),.10,coat=.7);gl=mat('gl',(.95,.60,.22),.22,1);warm=mat('warm',(0,0,0),.5,em=(1,.58,.24),es=5);nic=mat('nic',(.55,.30,.12),.7,noise=12)
    rbox(16,40,.2,.01,fl,(0,14,-.1),seg=1);rbox(16,.3,12,.01,st,(0,13.4,5),seg=1)
    # back wall: big round light with an open middle for the cards
    for rr_,w_,m_ in((2.02,.075,gl),(1.88,.035,warm),(2.30,.03,gl)):
        bpy.ops.mesh.primitive_torus_add(major_radius=rr_,minor_radius=w_,major_segments=160,minor_segments=20,location=(0,13.0,4.45),rotation=(math.pi/2,0,0));o=bpy.context.object;o.data.materials.append(m_);bpy.ops.object.shade_smooth()
    cyl(1.9,.12,mat('disc',(.012,.075,.085),.85),(0,13.15,4.45),(math.pi/2,0,0),v=128)
    for s in(-1,1):
        for k in range(4):
            y=3.4+k*2.7;rbox(.5,.5,8,.09,st,(s*2.35,y,4));rbox(.74,.74,.35,.06,dk,(s*2.35,y,.17));rbox(.66,.66,.10,.03,gl,(s*2.35,y,.42));rbox(.035,.05,6.6,.01,warm,(s*2.08,y,4.1),seg=1)
            # niche shelves with small gold cups between the pillars
            rbox(.2,1.7,7.5,.02,dk,(s*2.85,y+1.35,3.9),seg=1)
            for j in range(4):
                z=1.1+j*1.45;rbox(.62,1.5,.07,.02,gl,(s*2.5,y+1.35,z));rbox(.03,1.4,.03,.005,warm,(s*2.72,y+1.35,z+1.2),seg=1);cyl(.13,.34,gl,(s*2.42,y+1.35,z+.42),v=32);sph(.17,gl,(s*2.42,y+1.35,z+.62),(1,1,.9));cyl(.17,.08,dk,(s*2.42,y+1.35,z+.09),v=32)
    for r_,z,m_ in((1.9,.14,dk),(1.55,.34,st),(1.2,.52,dk)):cyl(r_,.2,m_,(0,8.2,z),bv=.04,v=128);bpy.ops.mesh.primitive_torus_add(major_radius=r_,minor_radius=.022,major_segments=160,location=(0,8.2,z+.10));bpy.context.object.data.materials.append(warm)
    area((0,12.2,4.45),(math.radians(-90),0,0),3,3,(1,.62,.30),420).visible_camera=False;area((0,8,9.4),(0,0,0),5,10,(.55,.95,1),520).visible_camera=False;_a=area((0,2,4.5),(math.radians(80),0,0),3,3,(.7,.95,1),260);_a.visible_camera=False;_a.visible_glossy=False;spot((0,8,9.5),(0,9.5,.5),.7,(1,.78,.5),900,.3);area((-5,-2,6),(math.radians(50),0,-.8),3,3,(.35,.85,.9),200);area((5,-2,5),(math.radians(55),0,.9),3,3,(1,.60,.32),190)
    cam((0,-4.2,2.0),(0,10,3.0),46,1.8,9)
if which=='room':     # the daily update room: warm wood slats, lamp, plant, shelf, one chair
    wb.inputs[0].default_value=(.10,.07,.05,1);wb.inputs[1].default_value=.8
    wall=mat('wall',(.42,.20,.12),.85,noise=6);wood=mat('wood',(.20,.085,.035),.5,noise=9);dkw=mat('dkw',(.05,.022,.012),.6);fl=mat('fl',(.17,.08,.04),.35,coat=.3,noise=6);cream=mat('cream',(.80,.66,.48),.8);gr=mat('gr',(.03,.14,.06),.55);pot=mat('pot',(.75,.70,.62),.6);warm=mat('warm',(0,0,0),.5,em=(1,.62,.30),es=9);br=mat('br',(.80,.50,.18),.28,1);tl=mat('tl',(.02,.17,.17),.7);red=mat('red',(.50,.05,.03),.6);yl=mat('yl',(.75,.40,.05),.6)
    rbox(14,24,.2,.01,fl,(0,6,-.1),seg=1);rbox(14,.3,12,.01,wall,(0,9.0,5),seg=1)
    for k in range(13):rbox(.14,.12,9,.03,wood,(-3.3+k*.24,8.80,4.5))
    rbox(3.4,.05,9,.005,dkw,(-1.9,8.86,4.5),seg=1);rbox(8,.10,.32,.02,cream,(3.80,8.8,.16))
    # framed abstract art
    rbox(1.45,.10,1.9,.03,dkw,(1.35,8.80,5.0));rbox(1.25,.06,1.7,.005,cream,(1.35,8.74,5.0),seg=1)
    for x,z,r,m_ in((1.12,5.25,.34,red),(1.55,4.85,.40,tl),(1.25,4.55,.24,yl)):cyl(r,.03,m_,(x,8.70,z),(math.pi/2,0,0),v=64)
    # low shelf with books
    rbox(2.7,.7,.10,.03,wood,(1.5,8.4,2.35));rbox(2.7,.7,.10,.03,wood,(1.5,8.4,1.15));
    for s in(-1,1):rbox(.10,.7,2.4,.03,wood,(1.5+s*1.32,8.4,1.2))
    for k in range(9):h=.62+.22*((k*7)%4)/4;rbox(.15,.45,h,.02,(red,tl,cream,yl,dkw)[k%5],(.45+k*.18,8.35,1.22+h/2))
    cyl(.20,.36,pot,(1.72,8.3,2.58),v=48,bv=.03)
    for k in range(15):
        a=k*2.4;l=.45+.35*((k*5)%7)/7;sph(.16,gr,(1.72+.42*l*math.cos(a),8.3+.25*math.sin(a),2.95+l*.75),(.45,.28,1.7))
    # floor lamp
    cyl(.32,.06,br,(-1.75,7.9,.05),v=64);cyl(.028,4.0,br,(-1.75,7.9,2.05),v=24);cyl(.46,.72,cream,(-1.75,7.9,4.25),v=64,bv=.02);sph(.17,warm,(-1.75,7.9,4.05),(1,1,1));cyl(.40,.02,warm,(-1.75,7.9,3.92),v=48)
    # rug
    cyl(2.3,.03,cream,(0,5.2,.01),v=96);cyl(1.9,.035,tl,(0,5.2,.012),v=96)
    area((-1.75,7.4,4.2),(math.radians(20),0,0),.8,.8,(1,.60,.30),85).visible_camera=False;_a=area((-5,-1,6.5),(math.radians(52),0,-.75),4,4,(1,.86,.70),520);_a.visible_glossy=False;area((4.5,1,5),(math.radians(60),0,.9),2.5,2.5,(.45,.62,1),85);spot((1.35,6.5,8.2),(1.35,8.8,4.6),.6,(1,.80,.55),240,.5);spot((0,3,9),(0,5.2,0),.9,(1,.85,.68),420,.6)
    cam((0,-4.6,2.7),(0,9,3.35),46,2.2,8.5)
S.render.filepath=f'/home/claude/real/sets/{which}{"_t" if q<40 else ""}.png';bpy.ops.render.render(write_still=True)
