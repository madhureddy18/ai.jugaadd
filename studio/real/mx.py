import sys;sys.path.insert(0,'/home/claude/real');from groove import *
import numpy as np,json
def zapn(d=.22,g=1.):
    n=int(d*SR);t=np.arange(n)/SR;r=np.random.default_rng(3);x=r.normal(size=n)*(r.random(n)<.25)*np.exp(-t*16)*2.2+np.sign(np.sin(2*np.pi*(95+60*np.sin(t*230))*t))*np.exp(-t*20)*.5;return hp(x,900)*g+np.sin(2*np.pi*(1500-3800*t)*t)*np.exp(-t*26)*.5
def buzzn(d,f0=470,g=1.):
    n=int(d*SR);t=np.arange(n)/SR;f=f0+60*np.sin(t*5.1)+35*np.sin(t*13.7);p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(p*k)/k for k in range(1,9))*(.6+.4*np.sin(t*7.3));e=np.minimum(1,np.minimum(t/.12,(d-t)/.15));return bp(x,350,3400)*e*g
E=lambda m,v,rate=.07,n=10,snd=None:[m.f(v+rate*i,(snd or tick)(),.32,np.sin(i)*.4) for i in range(n)]
def word(M,t,g=.8):M.f(t,pop(520),.55*g);M.f(t,thud(),.75*g)
def slam(M,t,g=1.):M.f(t,thud(),1.1*g);M.f(t,clunk(140),.8*g);M.f(t,boom(1.2,40),.7*g)
def good(M,t,g=1.):M.f(t,ding(1318,9),.28*g);M.f(t+.07,ding(1760,9),.24*g);M.f(t,thud(),.7*g)
def ctas(M,C):
    f=M.f;f(C['comment']-.05,sw(.3),.35);f(C['kw'],thud(),1.);f(C['kw'],boom(1.2,38),.6);[f(C['kw']-.1+.05*i,clunk(200+40*i),.4) for i in range(4)];f(C['send'],pop(600),.5);f(C['send']+.12,fwip(.3),.3,.4)
def fol(M,C):M.f(C['follow']+.62,tap(),.8);M.f(C['follow']+.64,bell(81),.3)
