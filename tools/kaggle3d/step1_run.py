import time, torch, os, glob, traceback
from PIL import Image
os.makedirs('/kaggle/working/out', exist_ok=True)
from hy3dgen.rembg import BackgroundRemover
from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline
imgs = sorted(glob.glob('/kaggle/working/kaggle3d/inputs/*.png'))
rem = BackgroundRemover()
t = time.time()
shape = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained('tencent/Hunyuan3D-2')
print('shape model loaded', round(time.time()-t), 's', flush=True)
meshes = {}
for p in imgs:
    n = os.path.basename(p)[:-4]
    im = Image.open(p).convert('RGBA')
    if im.getextrema()[3][0] == 255: im = rem(im.convert('RGB'))
    t = time.time(); m = shape(image=im, num_inference_steps=30, octree_resolution=380, generator=torch.manual_seed(1234))[0]
    m.export(f'/kaggle/working/out/{n}_shape.glb'); meshes[n] = (m, im)
    print(n, 'shape', round(time.time()-t), 's, faces', len(m.faces), flush=True)
del shape; torch.cuda.empty_cache()
try:
    from hy3dgen.texgen import Hunyuan3DPaintPipeline
    from hy3dgen.shapegen import FloaterRemover, DegenerateFaceRemover, FaceReducer
    paint = Hunyuan3DPaintPipeline.from_pretrained('tencent/Hunyuan3D-2')
    for n, (m, im) in meshes.items():
        t = time.time()
        m = FloaterRemover()(m); m = DegenerateFaceRemover()(m); m = FaceReducer()(m, max_facenum=40000)
        tm = paint(m, image=im)
        tm.export(f'/kaggle/working/out/{n}_textured.glb')
        print(n, 'texture', round(time.time()-t), 's', flush=True)
except Exception:
    traceback.print_exc(); print('TEXTURE FAILED (shape files are still saved)')
print('peak VRAM GB', round(torch.cuda.max_memory_allocated()/1e9, 1))
