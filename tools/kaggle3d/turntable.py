import bpy, sys, math, mathutils
a = sys.argv[sys.argv.index('--')+1:]; src, dst = a[0], a[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
mn = mathutils.Vector((1e9,)*3); mx = -mn
for o in objs:
    for c in o.bound_box:
        w = o.matrix_world @ mathutils.Vector(c); mn = mathutils.Vector(map(min, mn, w)); mx = mathutils.Vector(map(max, mx, w))
ctr = (mn+mx)/2; size = max(mx-mn)
pivot = bpy.data.objects.new('pivot', None); bpy.context.scene.collection.objects.link(pivot); pivot.location = ctr
for o in bpy.context.scene.objects:
    if o.parent is None and o != pivot: o.parent = pivot; o.matrix_parent_inverse = pivot.matrix_world.inverted()
sc = bpy.context.scene; sc.frame_start, sc.frame_end = 1, 72
pivot.rotation_euler = (0,0,0); pivot.keyframe_insert('rotation_euler', frame=1)
pivot.rotation_euler = (0,0,2*math.pi); pivot.keyframe_insert('rotation_euler', frame=73)
for fc in pivot.animation_data.action.fcurves:
    for k in fc.keyframe_points: k.interpolation = 'LINEAR'
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 50; d = size*2.6
cam.location = ctr + mathutils.Vector((0, -d, size*0.35))
cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z','Y').to_euler()
for nme, loc, e in [('key',(2,-3,4),800),('fill',(-3,-2,2),300),('rim',(0,4,3),600)]:
    L = bpy.data.objects.new(nme, bpy.data.lights.new(nme,'AREA')); L.data.energy = e*size*size; L.data.size = size*2
    L.location = ctr + mathutils.Vector(loc)*size; L.rotation_euler = (ctr-L.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(L)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.05,0.055,0.07,1)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.refresh_devices()
for dv in p.devices: dv.use = (dv.type != 'CPU')
print('DEVICES', [(d.name, d.type, d.use) for d in p.devices])
sc.cycles.device = 'GPU'
sc.render.resolution_x, sc.render.resolution_y = 540, 540; sc.render.fps = 24
sc.render.image_settings.file_format = 'FFMPEG'; sc.render.ffmpeg.format = 'MPEG4'; sc.render.ffmpeg.codec = 'H264'
sc.render.filepath = dst
bpy.ops.render.render(animation=True)
print('Saved', dst)
