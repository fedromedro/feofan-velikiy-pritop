"""Render original stereo foley. Run from project root with numpy, scipy and ffmpeg."""
import numpy as np, subprocess
from scipy.signal import butter,sosfilt
r=44100
rng=np.random.default_rng(601)
U=rng.uniform
N=23*r
mix=np.zeros((N,2))
def put(t,x,pan):
 i=round(t*r)
 mix[i:i+len(x)]+=x[:,None]*np.sqrt([1-pan,1+pan])
def hiss(sec,lo,hi):
 x=sosfilt(butter(3,[lo,hi],fs=r,btype='band',output='sos'),rng.normal(size=round(sec*r)))
 return x/x.std()
T=np.arange(N)/r
forest=np.interp(T,[0,.6,3,4,12,13.7,14.4,20,22],[0,.8,.65,1,.85,.7,.21,.15,0],right=0)
brook=np.interp(T,[5.8,7.3,9.4,10.7],[0,1,.95,0])
for pan in [-.76,.76]:
 for l,h,a,v in [(85,430,.018,forest),(450,1700,.009,forest),(2400,9200,.008,forest),(180,520,.026,brook),(650,5700,.03,brook)]:
  swell=np.interp(T,np.arange(0,24,.24),U(.45,1.3,100))
  put(0,hiss(23,l,h)*swell*a*v,pan)
def brush(t,d,lo,hi,amp,p):
 x=hiss(d,lo,hi)
 put(t,x*amp*np.sin(np.linspace(0,np.pi,len(x)))**2,p)
for t in U(.1,13.6,200):
 brush(t,U(.024,.27),U(800,2700),7800,U(.001,.009),U(-1,1))
for t in [3.74,4.14,4.59,4.89,5.08,5.32,5.53,5.88,6.16]:
 for j in range(6):brush(t+U(0,.1),U(.03,.13),180,4900,.018,-.53)
for t in np.arange(6.76,16.98,.248):
 p=np.interp(t,[6.76,9.8,10.8,13.9,14,16.3],[.85,-.54,.9,.09,1,-.28])
 a=.018 if t<13 else .032
 brush(t,.132,90,790,a,p);brush(t+.058,.104,610,3940,a*.54,p)
for t in [*U(6.3,10.4,800),4.56,5.96]:
 d=U(.014,.092);u=np.arange(int(d*r))/r
 f=U(380,2800)
 put(t,np.sin(6.283*f*u*(1+u*1.9))*np.exp(-u*5/d)*(.055 if t<6 else .013*brook[int(t*r)]),U(-.9,.9))
# Curved, breath-modulated whistles, trills and short twittering phrases
for start,p,notes in [(.41,-.67,[1930,2230,1820,2400]),(1.43,.6,[3380,4250,3170,3900,3290,2840]),(2.84,-.35,[1630,1940,2150]),(4.23,.77,[2900,3300,3050,3440,2600]),(5.85,-.8,[2270,1830,1690]),(8.13,.34,[3450,4140,3680]),(10.73,-.64,[1640,1800,2150,1620]),(12.05,.42,[3280,3840,3150,3720]),(17.26,.28,[2960,2150,2590,2110])]:
 t=start
 for f in notes:
  d=U(.07,.17) if f>2600 else U(.125,.256)
  u=np.arange(int(d*r))/r;v=u/d
  bend=np.interp(v,[0,.21,.62,1],U(.74,1.26,4))
  phase=np.cumsum(f*(bend+.034*np.sin(u*U(140,310)))+rng.normal(0,24,len(u)))*2*np.pi/r
  note=(np.sin(phase)+.084*np.sin(phase*2)+.035*hiss(len(u)/r,f*.85,f*1.22))*np.sin(np.pi*v)**1.35*U(.036,.086)
  for delay,g in [(0,1),(.043,.16),(.108,.08),(.153,.04)]:put(t+delay,note*g,p if not delay else -p)
  t+=d+U(.012,.082)
mix*=.81/np.max(abs(mix))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(r),'-ac','2','-i','-','-b:a','224k','game/art/forest06.mp3'],input=mix.astype('<f4').tobytes(),check=True)
