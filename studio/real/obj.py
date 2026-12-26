import bpy,math,sys,os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=40;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.render.film_transparent=True;S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.render.use_persistent_data=False
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.10,.09,.12,1);W.node_tree.nodes['Background'].inputs[1].default_value=1
def M(col,rough=.2,metal=0,coat=0,em=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.04
    if em:b.inputs['Emission Color'].default_value=(*col,1);b.inputs['Emission Strength'].default_value=em
    return m
C=dict(gold=M((1,.62,.16),.17,1),or_=M((1,.17,.02),.2,0,1),vi=M((.22,.05,.95),.2,0,1),pk=M((1,.05,.30),.22,0,1),ye=M((1,.55,.03),.22,0,1),cy=M((.01,.50,.85),.2,0,1),em=M((.0,.62,.26),.16,.35,1),cr=M((.92,.85,.80),.25,0,1),bk=M((.018,.018,.024),.25,0,.8),wh=M((.9,.9,.92),.3,0,.5),st=M((.75,.76,.80),.2,1),rd=M((.80,.02,.03),.25,0,1),bl=M((.03,.12,.75),.25,0,1))
L=[]
def area(l,t,s,c,p):
    d=bpy.data.lights.new('a','AREA');d.size=s;d.color=c;d.energy=p;o=bpy.data.objects.new('a',d);S.collection.objects.link(o);o.location=l;o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler();o.is_camera_visible if 0 else None;o.visible_camera=False
area((-3.5,-5,4),(0,0,0),3.2,(1,.96,.9),420);area((4.5,-3,1.5),(0,0,0),2.2,(1,.85,.75),190);area((0,3,5),(0,0,0),4,(.85,.85,1),420);area((-4,2,-2),(0,0,0),2.5,(1,.7,.5),160);area((0,-6,-3.5),(0,0,0),3,(.8,.75,1),70)
c=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',c);S.collection.objects.link(cam);S.camera=cam
def shoot(name,h,w,sc,loc=(0,-9,0.),tgt=(0,0,0)):
    S.render.resolution_x,S.render.resolution_y=w,h;c.type='PERSP';c.sensor_fit='VERTICAL';c.angle=2*math.atan(sc/2/9);cam.location=loc;cam.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.render.filepath=f'/home/claude/real/obj/{name}.png';bpy.ops.render.render(write_still=True)
OB=[]
def clear():
    for o in OB:bpy.data.objects.remove(o,do_unlink=True)
    OB.clear()
FT=bpy.data.fonts.load('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf')
def glyph(ch,mat):
    clear();t=bpy.data.curves.new('t','FONT');t.body=ch;t.font=FT;t.size=1.38;t.extrude=.17;t.bevel_depth=.035;t.bevel_resolution=5;t.resolution_u=24;t.align_x='CENTER';o=bpy.data.objects.new('t',t);S.collection.objects.link(o);OB.append(o);t.materials.append(C[mat]);o.rotation_euler=(math.pi/2,0,0);o.location=(0,0,-.5)
    n={',':'comma','$':'usd'}.get(ch,ch);f=f'{n}_{mat}'
    if not os.path.exists(f'/home/claude/real/obj/{f}.png'):shoot(f,480,460,1.66,(.9,-9,1.0),(0,0,0.02))
for ch in '0123456789$,SCHOL':glyph(ch,'gold')
for ch in '$1,0':glyph(ch,'or_')
for ch,m in zip('MOTION',['or_','vi','pk','ye','cy','or_']):glyph(ch,m)
for ch in 'DESIGN':glyph(ch,'cr')
for ch in '12345':glyph(ch,'or_')
for ch in 'WATCH1234':glyph(ch,'em')
def prim(f,m,**k):
    f(**k);o=bpy.context.object;o.data.materials.clear();o.data.materials.append(C[m]);OB.append(o);return o
def box(m,loc,sc,r=.03,rot=(0,0,0)):
    o=prim(bpy.ops.mesh.primitive_cube_add,m,size=1,location=loc,rotation=rot);o.scale=sc;bpy.context.view_layer.objects.active=o;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);b=o.modifiers.new('b','BEVEL');b.width=r;b.segments=5;bpy.ops.object.shade_auto_smooth();return o
def cyl(m,loc,r,d,rot=(math.pi/2,0,0),bv=.03):
    o=prim(bpy.ops.mesh.primitive_cylinder_add,m,radius=r,depth=d,vertices=96,location=loc,rotation=rot);b=o.modifiers.new('b','BEVEL');b.width=bv;b.segments=5;bpy.ops.object.shade_auto_smooth();return o
# clapper
clear();box('bk',(0,0,-.28),(2.5,.16,1.55),.05)
for k in range(3):box('wh',(0,-.085,-.02-.36*k),(2.25,.012,.022),.004)
for x in(-.42,.42):box('wh',(x,-.085,-.56),(.022,.012,.70),.004)
def bar(z,rot,piv):
    a=math.radians(rot);P=lambda x,y,zz:(piv[0]+(x-piv[0])*math.cos(a)-(zz-piv[1])*-math.sin(a)*-1,y,piv[1]+(x-piv[0])*math.sin(a)+(zz-piv[1])*math.cos(a))
    box('bk',P(0,0,z),(2.5,.2,.26),.03,(0,-a,0))
    for i in range(5):
        x=-1.0+i*.5;p=P(x,-.108,z);o=box('wh',p,(.2,.012,.262),.003,(0,-a,0));
        for v in o.data.vertices:v.co.x+=v.co.z*.55
bar(.64,0,(-1.2,.52));bar(.92,17,(-1.2,.80));shoot('clapper',640,820,2.55,(1.6,-9,1.3),(0,0,.22))
# film reel
clear();o=cyl('st',(0,0,0),1.1,.10)
for z in(-.16,.16):
    d=cyl('st',(0,z,0),1.12,.05)
    for k in range(5):
        a=2*math.pi*k/5+.3;bpy.ops.mesh.primitive_cylinder_add(radius=.30,depth=1,vertices=64,location=(.64*math.cos(a),z,.64*math.sin(a)),rotation=(math.pi/2,0,0));h=bpy.context.object;h.hide_render=True;OB.append(h);m=d.modifiers.new('h','BOOLEAN');m.object=h;m.operation='DIFFERENCE'
    bpy.context.view_layer.objects.active=d
bpy.data.objects.remove(o,do_unlink=True);OB.remove(o);cyl('bk',(0,0,0),.96,.24,bv=.01);cyl('gold',(0,-.22,0),.16,.10);shoot('reel',640,640,2.5,(2.6,-8.6,1.2),(0,0,0))
# medal
clear()
for sx in(-1,1):box('rd',(sx*.30,.06,-.72),(.42,.05,1.1),.02,(0,sx*-.28,0))
import bmesh
n=20;bm=bmesh.new();v=[]
for y in(-.09,.09):v.append([bm.verts.new(((.92 if i%2 else 1.05)*math.cos(math.pi*i/n),y,(.92 if i%2 else 1.05)*math.sin(math.pi*i/n)+.25)) for i in range(2*n)])
bm.faces.new(v[0]);bm.faces.new(v[1][::-1])
for i in range(2*n):bm.faces.new((v[0][i],v[1][i],v[1][(i+1)%(2*n)],v[0][(i+1)%(2*n)]))
bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('m');bm.to_mesh(me);o=bpy.data.objects.new('m',me);S.collection.objects.link(o);me.materials.append(C['gold']);OB.append(o);b=o.modifiers.new('b','BEVEL');b.width=.03;b.segments=4
prim(bpy.ops.mesh.primitive_torus_add,'gold',major_radius=.74,minor_radius=.035,major_segments=96,location=(0,-.1,.25),rotation=(math.pi/2,0,0))
cu=bpy.data.curves.new('ck','CURVE');cu.dimensions='3D';sp=cu.splines.new('POLY');sp.points.add(2)
for p,q in zip(sp.points,[(-.34,0,.24),(-.08,0,-.02),(.38,0,.52)]):p.co=(*q,1)
cu.bevel_depth=.085;cu.bevel_resolution=6;cu.use_fill_caps=True;ck=bpy.data.objects.new('ck',cu);cu.materials.append(C['cr']);S.collection.objects.link(ck);ck.location=(0,-.13,0);OB.append(ck);shoot('medal',700,560,2.75,(1.3,-9,.7),(0,0,-.05))
# play button
def tri(m,s,y,th,loc=(0,0,0)):
    bm=bmesh.new();P=[(-.5*s,.62*s),(-.5*s,-.62*s),(.62*s,0)];A=[bm.verts.new((x,y-th/2,z)) for x,z in P];B=[bm.verts.new((x,y+th/2,z)) for x,z in P];bm.faces.new(A);bm.faces.new(B[::-1])
    for i in range(3):bm.faces.new((A[i],B[i],B[(i+1)%3],A[(i+1)%3]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('t');bm.to_mesh(me);o=bpy.data.objects.new('t',me);S.collection.objects.link(o);me.materials.append(C[m]);OB.append(o);b=o.modifiers.new('b','BEVEL');b.width=.07;b.segments=6;o.location=loc
for nm,m in(('play_or','or_'),('play_em','em'),('play_rd','rd')):clear();box(m,(0,0,0),(2.2,.34,1.6),.17);tri('wh',.62,-.2,.16);shoot(nm,560,700,2.2,(1.4,-9,1.1),(0,0,0))
# cursor
clear();bm=bmesh.new();P=[(0,0),(0,-1.5),(.36,-1.16),(.62,-1.75),(.90,-1.62),(.64,-1.05),(1.10,-1.02)];A=[bm.verts.new((x-.4,-.12,z+.8)) for x,z in P];B=[bm.verts.new((x-.4,.12,z+.8)) for x,z in P];bm.faces.new(A);bm.faces.new(B[::-1])
for i in range(7):bm.faces.new((A[i],B[i],B[(i+1)%7],A[(i+1)%7]))
bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new('c');bm.to_mesh(me);o=bpy.data.objects.new('c',me);S.collection.objects.link(o);me.materials.append(C['wh']);OB.append(o);b=o.modifiers.new('b','BEVEL');b.width=.05;b.segments=5;shoot('cursor',420,360,2.2,(1.2,-9,1.2),(0,0,-.05))
# magnifier
clear();prim(bpy.ops.mesh.primitive_torus_add,'st',major_radius=.7,minor_radius=.09,major_segments=96,minor_segments=32,location=(-.25,0,.3),rotation=(math.pi/2,0,0));bpy.ops.object.shade_smooth();cyl('em',(.55,0,-.62),.13,1.0,(0,math.radians(-45+180),0),.05);shoot('mag',560,560,2.4,(1.2,-9,1.0),(0,0,0))
print('ALLDONE')
