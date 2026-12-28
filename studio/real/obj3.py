s=open('/home/claude/real/obj/obj.py').read();h=s[:s.index("for ch in '0123456789$,SCHOL'")]
exec(h)
glyph('P','gold')
i=s.index("def prim(f,m");j=s.index("# clapper");exec(s[i:j])
clear();n=22;v=[];f=[];N=n*12
for y in(-.13,.13):
    for k in range(N):
        a=2*math.pi*k/N;r=1.10+.055*math.cos(n*a);v.append((r*math.cos(a),y,r*math.sin(a)))
f=[tuple(range(N)),tuple(range(2*N-1,N-1,-1))]+[(k,N+k,N+(k+1)%N,(k+1)%N) for k in range(N)]
me=bpy.data.meshes.new('s');me.from_pydata(v,[],f);me.validate();o=bpy.data.objects.new('s',me);S.collection.objects.link(o);me.materials.append(C['gold']);b=o.modifiers.new('b','BEVEL');b.width=.045;b.segments=5;b.limit_method='ANGLE';b.angle_limit=math.radians(50);OB.append(o);bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.shade_auto_smooth()
for R_,w in((.93,.045),(.99,.018)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=w,major_segments=160,minor_segments=24,location=(0,-.14,0),rotation=(math.pi/2,0,0));o=bpy.context.object;o.data.materials.append(C['gold']);bpy.ops.object.shade_smooth();OB.append(o)
cyl('wh',(0,-.13,0),.90,.03,bv=.005);shoot('seal',720,720,2.5,(0,-9,0),(0,0,0));print('ALLDONE')
