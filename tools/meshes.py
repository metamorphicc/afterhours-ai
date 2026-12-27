"""Build the course sculpture components. Run from repo root in Blender background mode."""
import bpy
import numpy as np
from math import sin, cos, pi
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path("test-results/shapes")
out.mkdir(parents=True, exist_ok=True)

def export(name, bevel=0):
    obj = bpy.context.object
    obj.name = name
    if bevel:
        m = obj.modifiers.new('Fillet','BEVEL')
        m.width, m.segments, m.harden_normals = bevel, 6, True
        bpy.ops.object.modifier_apply(modifier=m.name)
        obj.modifiers.new('Weighted normals', 'WEIGHTED_NORMAL')
        bpy.ops.object.modifier_apply(modifier='Weighted normals')
    else:
        bpy.ops.object.shade_smooth()
    mesh = obj.data
    mesh.calc_loop_triangles()
    a = np.array([(*mesh.vertices[l.vertex_index].co, *mesh.corner_normals[l.index].vector) for l in mesh.loops], dtype='f')
    idx = np.array([t.loops[:] for t in mesh.loop_triangles])
    np.save(out/(name+'.npy'), a[idx].reshape(-1,6))
    obj.location=(len(bpy.data.objects)*3,0,0)

bpy.ops.mesh.primitive_cube_add(size=2)
export('block',.23)
bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32)
export('orb')
bpy.ops.mesh.primitive_cylinder_add(vertices=96,depth=2)
export('drum',.13)
for name,r in [('ring',.11),('thin',.028),('donut',.28)]:
    bpy.ops.mesh.primitive_torus_add(major_segments=100,minor_segments=20,minor_radius=r)
    export(name)
for name,p,q,tube in [('knot',2,3,.188),('clover',3,5,.11),('twist',1,3,.17)]:
    curve=bpy.data.curves.new(name,'CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=tube
    curve.bevel_resolution=5
    spline=curve.splines.new('POLY')
    spline.points.add(319)
    spline.use_cyclic_u=True
    for i,pt in enumerate(spline.points):
        t=i*pi/160
        r=.67+.31*cos(q*t)
        pt.co=(r*cos(p*t), r*sin(p*t),.38*sin(q*t),1)
    obj=bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active=obj
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    export(name)
bpy.ops.wm.save_as_mainfile(filepath=str((out/'components.blend').resolve()))
