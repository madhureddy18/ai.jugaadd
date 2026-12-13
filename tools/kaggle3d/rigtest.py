# Wiggle test for an auto-rigged model: every bone swings a little, so you can see if the skin bends well.
import bpy, sys, math, mathutils
a = sys.argv[sys.argv.index('--')+1:]; src, dst = a[0], a[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
sc = bpy.context.scene; sc.frame_start, sc.frame_end = 1, 96
arm = [o for o in sc.objects if o.type == 'ARMATURE']
print('ARMATURES', len(arm), [len(x.data.bones) for x in arm])
if arm:
    A = arm[0]
    for i, pb in enumerate(A.pose.bones):
        pb.rotation_mode = 'XYZ'; d = sum(1 for _ in pb.parent_recursive)
        for f in range(1, 97, 4):
            t = f / 24.0
            pb.rotation_euler = (0.35 * math.sin(2*math.pi*(t*0.9) + i*0.7) / (1 + 0.15*d), 0, 0.25 * math.sin(2*math.pi*(t*0.6) + i))
            pb.keyframe_insert('rotation_euler', frame=f)
mn = mathutils.Vector((1e9,)*3); mx = -mn
for o in sc.objects:
    if o.type == 'MESH':
        for c in o.bound_box:
            w = o.matrix_world @ mathutils.Vector(c); mn = mathutils.Vector(map(min, mn, w)); mx = mathutils.Vector(map(max, mx, w))
ctr = (mn+mx)/2; size = max(mx-mn)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 50; cam.location = ctr + mathutils.Vector((size*0.5, -size*2.6, size*0.3))
cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z','Y').to_euler()
for nme, loc, e in [('key',(2,-3,4),800),('fill',(-3,-2,2),300),('rim',(0,4,3),600)]:
    L = bpy.data.objects.new(nme, bpy.data.lights.new(nme,'AREA')); L.data.energy = e*size*size; L.data.size = size*2
    L.location = ctr + mathutils.Vector(loc)*size; L.rotation_euler = (ctr-L.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(L)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.05,0.055,0.07,1)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.refresh_devices()
for dv in p.devices: dv.use = (dv.type != 'CPU')
sc.cycles.device = 'GPU'; sc.render.resolution_x, sc.render.resolution_y = 540, 540
sc.render.image_settings.file_format = 'FFMPEG'; sc.render.ffmpeg.format = 'MPEG4'; sc.render.ffmpeg.codec = 'H264'
sc.render.filepath = dst; bpy.ops.render.render(animation=True); print('Saved', dst)
