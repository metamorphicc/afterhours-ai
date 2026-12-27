"""Render the Blender meshes offline using ModernGL. Run once with --preview, then without."""
from pathlib import Path
from math import sin,cos,pi,tau
import sys,subprocess
import numpy as np
from PIL import Image
import imageio_ffmpeg
sys.path.insert(0,'test-results/renderlib')
import moderngl as gl
ctx=gl.create_standalone_context()
W,H=672,364
size=(W*2,H*2)
dir=Path('public/loops')
dir.mkdir(exist_ok=True,parents=True)
program=ctx.program(vertex_shader="""#version 330
in vec3 pos,norm;
out vec3 n;
uniform mat4 model;
void main(){
 vec3 p=(model*vec4(pos,1)).xyz;
 n=transpose(inverse(mat3(model)))*norm;
 gl_Position=vec4(p.x*.541667,-p.y,-p.z*.28,1);
}""",fragment_shader="""#version 330
in vec3 n;
out vec4 frag;
uniform vec3 paint;
uniform float metal;
void main(){
 vec3 N=normalize(n),L=normalize(vec3(-.5,.9,.6)),R=reflect(vec3(0,0,-1),N);
 float light=dot(N,L)*.5+.5;
 float rim=pow(1.-abs(N.z),3.);
 float soft=pow(max(0.,dot(R,L)),10.);
 float band=smoothstep(.15,.23,R.y)-smoothstep(.76,.87,R.y);
 float kicker=smoothstep(.75,.99,dot(R,normalize(vec3(.86,.43,-.5))));
 vec3 diffuse=paint*(.48+.65*light)+vec3(.11,.08,.095)*pow(light,4.)+rim*.16;
 vec3 chrome=paint*(.14+.62*smoothstep(-.3,.25,R.y)+.4*smoothstep(.2,.8,-R.y))+band*.32+rim*.23;
 vec3 col=mix(diffuse,chrome,metal)+(.14+.24*metal)*soft+(.18+.43*metal)*kicker;
 col+=vec3(.16,.15,.13)*pow(max(0.,dot(R,normalize(vec3(-.31,.91,.2)))),50.);
 frag=vec4(col,1);
}""")
post=ctx.program(vertex_shader="""#version 330
out vec2 uv;
void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(uv*2.-1.,0,1);}""",fragment_shader="""#version 330
in vec2 uv;
out vec4 frag;
uniform vec3 tint;
uniform sampler2D col,dep;
void main(){
 vec2 p=uv-.5;
 float z=texture(dep,uv).r;
 vec3 c=texture(col,uv).rgb;
 if(z>.98){
  vec2 q=vec2(p.x*4.9,(p.y-.391)*28.);
  c=tint*(1.-.19*dot(p,p)-.24*exp(-dot(q,q)))+.095*(1.-uv.y);
 }else{
  float ao=0.;
  for(int i=1;i<=20;i++){
   float t=float(i)*2.39996;
   vec2 offset=vec2(.542*cos(t),sin(t))*(float(i)*.0027);
   float d=z-texture(dep,uv+offset).r;
   ao+=smoothstep(.002,.015,d)*(1.-smoothstep(.04,.18,d));
  }
  c*=1.-.038*ao;
 }
 frag=vec4(c,1.);
}""")
tex=ctx.texture(size,4)
depth=ctx.depth_texture(size)
depth.compare_func=''
source=ctx.framebuffer([tex],depth)
target=ctx.simple_framebuffer(size)
quad=ctx.vertex_array(post,[])
tex.use(0)
depth.use(1)
post['col']=0
post['dep']=1
meshes={p.stem:ctx.vertex_array(program,[(ctx.buffer(np.load(p).tobytes()),'3f 3f','pos','norm')]) for p in Path('test-results/shapes').glob('*.npy')}
def rot(a=0,b=0,c=0):
 x,y,z=cos(a),cos(b),cos(c)
 l,m,n=sin(a),sin(b),sin(c)
 return np.array([[z,-n,0,0],[n,z,0,0],[0,0,1,0],[0,0,0,1]])@np.array([[y,0,m,0],[0,1,0,0],[-m,0,y,0],[0,0,0,1]])@np.array([[1,0,0,0],[0,x,-l,0],[0,l,x,0],[0,0,0,1]])
def at(x=0,y=0,z=0):
 m=np.eye(4)
 m[:3,3]=x,y,z
 return m
def color(h):return tuple(q/255 for q in bytes.fromhex(h))
paints=['192827','fff5da','fa501c','969aab','ffc342','603ce0','126761','29283d']
def add(shape,m,s,k):
 if isinstance(s,(float,int)):s=(s,)*3
 program['model'].write((m@np.diag([*s,1])).T.astype('f').tobytes())
 program['paint'].value=color(paints[k])
 program['metal'].value=[.27,.05,.22,.97,.16,.34,.31,.31][k]
 meshes[shape].render()
names='hf-agents ms-gen fastai kaggle-python kaggle-ml google-ml hf-llm hf-mcp ms-agents fsdl made-ml cs50-ai ms-ml hf-audio'.split()
colors='ffa579 c2b1ef b2d1af f5cd75 a7d5e4 b1d1b3 c8b7ef a4d1e4 fbd274 ffab8a aeceb2 f7ce75 c1b0eb a3d2e5'.split()
def frame(i,t):
 source.use()
 source.clear()
 ctx.enable(gl.DEPTH_TEST)
 post['tint'].value=color(colors[i])
 A=at(0,.03+.015*sin(2*t))@np.diag([.91,.91,.91,1])
 if i==1:
  m=A@rot(-.39,.4*sin(t),-.35)
  for j in range(13):
   x=j-6
   add('drum',m@at(x*.145,.085*sin(t*2+x*.55))@rot(0,pi/2+.24*cos(x*.34+t)),(.61-.007*x*x,.61-.007*x*x,.048),[7,5,5,5,3,1,2,1,3,5,5,5,7][j])
  for j in range(2):
   a=t+j*pi
   add('orb',m@at(1.13*cos(a),.73*sin(a),.72*cos(2*t)),.112,1 if j else 3)
 elif i==0:
  add('orb',A,.305,0)
  for j in range(3):
   m=A@rot(.78+.18*sin(t+j),.4,j*pi/3+t)
   r=.473+j*.19
   add('thin',m,(r,r,.83),[1,2,3][j])
   add('orb',m@at(r*cos(t+j),r*sin(t+j)),.096,[2,0,1][j])
 elif i==2:
  for j in range(19):
   x=j-9
   add('block',A@at(.134*x,.225*sin(t*2+x*.51))@rot(.68*cos(t+x*.23),0,-.1),(.052,.37,.31),6 if j<9 else 2 if j==9 else 1)
 elif i==3:
  m=A@rot(.3,t,.23)
  add('knot',m,.695,6)
  add('orb',m@at(0,0,.03),.17,2)
  for j in range(2):add('orb',A@at((-1)**j*1.04,.24*sin(t*2+j*pi)),.112,1 if j else 0)
 elif i==4:
  m=A@rot(.29,.54+.3*sin(t),-.1)
  for j in range(7):
   x=j-3
   h=.17+(x+3)*.06+.14*cos(t*2+x)
   add('block',m@at(.315*x,h-.55),(.127,h,.29),[7,7,5,5,5,1,1][j])
   add('orb',m@at(.315*x,2*h-.38),.084,2)
 elif i==5:
  m=A@rot(.32,t,.4)
  for j in range(3):
   for k in range(3):
    for l in range(3):
     add('block',m@rot(0,(k-1)*.52*sin(t*2))@at((j-1)*.335,(k-1)*.335,(l-1)*.335),.157,[6,1,0,2,6,6,3][(j+2*k+3*l)%7])
 elif i==6:
  m=A@rot(.7,.12,-.27)
  for j in range(11):
   q=j-5
   add('block',m@at(0,0,q*.104)@rot(0,0,t+q*.17),(.57,.57,.035),[0,5,5,3,1,2,1,3,5,5,0][j])
 elif i==7:
  m=A@rot(.34,.42*sin(t),.4)
  for j in [-1,1]:
   add('donut',m@at(j*(.44+.09*sin(t*2)))@rot(j*.77+.5*cos(t),0,0),(.71,.48,.56),1 if j<0 else 6)
  add('orb',m@at(0,0,.26*sin(t)),.17,2)
 elif i==8:
  m=A@rot(.48,.2,t)
  for j in range(6):
   q=m@rot(0,0,j*pi/3)
   add('drum',q@at(.32)@rot(0,pi/2),(.04,.04,.32),0)
   add('orb',q@at(.66),.16+.05*sin(j*pi/3+2*t),[6,1,2,1,6,0][j])
  add('orb',m,.29,3)
 elif i==9:
  for j in range(8):
   x=j-3.5
   m=A@rot(0,.27,-.28)@at(x*.236)@rot(t+.32*x,0,0)
   add('block',m,(.088,.46,.46),[0,0,6,1,1,6,0,0][j])
   add('orb',m@at(0,.32,.475),.053,2)
 elif i==10:
  m=A@rot(.3+.23*sin(t),0,.28)
  for j in range(6):
   f=j-2.5
   q=m@at(0,.217*f,0)@rot(pi/2,t+f*.23)
   add('ring',q,(.62+.13*cos(f+t*2),.62+.13*cos(f+t*2),.66),[0,6,6,1,2,0][j])
  add('orb',m@at(0,.49*cos(t*2)),.22,3)
 elif i==11:
  m=A@rot(.45*sin(t),.45*cos(t),t)
  add('clover',m,.76,0)
  add('orb',A,.24,2)
 elif i==12:
  m=A@rot(.68,.27*sin(t),.19)
  for x in range(-4,5):
   for z in range(-3,4):
    add('orb',m@at(x*.246,.21*sin(.75*x+.65*z+2*t),z*.224),.105,[7,5,1,2,1,5,7][z+3])
 elif i==13:
  for j in range(17):
   x=j-8
   h=.073+(.15+.45*cos(x*.5-t*2)**2)*(1-abs(x)/10)
   add('block',A@at(x*.145)@rot(.2,.35),(.05,h,.115),[7,6,6,1,2,1,6,6,7][abs(x)])
 target.use()
 ctx.disable(gl.DEPTH_TEST)
 quad.render(vertices=3)
 return target.read(components=3)
if __name__=='__main__':
 for i,name in enumerate(names):
  if len(sys.argv)>1 and '--preview' not in sys.argv and name not in sys.argv:continue
  if '--preview' in sys.argv:
   Image.frombytes('RGB',size,frame(i,0)).resize((W,H),Image.Resampling.LANCZOS).save('test-results/'+name+'.png')
   continue
  frames=288+24*(i%4)
  cmd=[imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W*2}x{H*2}','-r','48','-i','-','-vf',f'scale={W}:{H}:flags=lanczos','-an','-vcodec','libx264','-threads','3','-preset','fast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(dir/(name+'.mp4'))]
  with subprocess.Popen(cmd,stdin=subprocess.PIPE) as enc:
   for j in range(frames):
    data=frame(i,tau*j/frames)
    if not j:Image.frombytes('RGB',size,data).resize((W,H),Image.Resampling.LANCZOS).save(dir/(name+'.webp'),quality=92)
    enc.stdin.write(data)
   enc.stdin.close()
   if enc.wait():raise RuntimeError(name)
  print(name,flush=True)

