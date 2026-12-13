import bpy, sys, math, mathutils
a = sys.argv[sys.argv.index('--')+1:]; src, dst = a[0], a[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
if src.endswith('.fbx'): bpy.ops.import_scene.fbx(filepath=src)
else: bpy.ops.import_scene.gltf(filepath=src)
sc = bpy.context.scene
acts = [o.animation_data.action for o in sc.objects if o.animation_data and o.animation_data.action]
end = int(max(int(x) for x in [ac.frame_range[1] for ac in acts] + [sc.frame_end])); sc.frame_start, sc.frame_end = 1, min(end, 150)
mn = mathutils.Vector((1e9,)*3); mx = -mn
for f in range(sc.frame_start, sc.frame_end + 1, 10):
    sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get()
    for o in sc.objects:
        if o.type != 'MESH': continue
        e = o.evaluated_get(dg); m = e.to_mesh()
        for i in range(0, len(m.vertices), 50):
            w = o.matrix_world @ m.vertices[i].co; mn = mathutils.Vector(map(min, mn, w)); mx = mathutils.Vector(map(max, mx, w))
        e.to_mesh_clear()
ctr = (mn+mx)/2; size = max(mx-mn)
bpy.ops.mesh.primitive_plane_add(size=size*8, location=(ctr.x, ctr.y, mn.z))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 40; cam.location = ctr + mathutils.Vector((size*0.6, -size*1.9, size*0.25))
cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z','Y').to_euler()
for nme, loc, e in [('key',(2,-3,4),900),('fill',(-3,-2,2),300),('rim',(0,4,3),600)]:
    L = bpy.data.objects.new(nme, bpy.data.lights.new(nme,'AREA')); L.data.energy = e*size*size; L.data.size = size*2
    L.location = ctr + mathutils.Vector(loc)*size; L.rotation_euler = (ctr-L.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(L)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.05,0.055,0.07,1)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.refresh_devices()
for dv in p.devices: dv.use = (dv.type != 'CPU')
print('DEVICES', [(d.name, d.type, d.use) for d in p.devices])
sc.cycles.device = 'GPU'
sc.render.resolution_x, sc.render.resolution_y = 540, 540
sc.render.image_settings.file_format = 'FFMPEG'; sc.render.ffmpeg.format = 'MPEG4'; sc.render.ffmpeg.codec = 'H264'
sc.render.filepath = dst
bpy.ops.render.render(animation=True); print('Saved', dst)
