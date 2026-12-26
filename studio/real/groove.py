import sys;sys.path.insert(0,'/home/claude/r');sys.path.insert(0,'/home/claude/real')
from mus import *;from cine import *
def groove(M,bpm,chords,a,b,swing=0,kick=(0,2.5),clap=(1,3),hat=.5,bass=1.,arp=.5,pad_=.6,drums=1.,arpcut=2600,perc=0,off=()):
    """chords: list of 1-bar midi chords. off: [(t0,t1)] where the drums rest"""
    B=60/bpm;t=a;i=0;quiet=lambda x:any(p<=x<q for p,q in off)
    while t<b-.05:
        ch=chords[i%len(chords)];L=min(4*B,b-t)
        M.m(t,strs(ch,min(L+.5,b-t+.02),.55),.55*pad_,-.2)
        for k in kick:
            if t+k*B<b-.05 and not quiet(t+k*B):M.m(t+k*B,KD(48),1.05*drums);M.duck(t+k*B,.16,.55)
        for k in clap:
            if t+k*B<b-.05 and not quiet(t+k*B):M.m(t+k*B,CLP(),.42*drums,.1)
        for k in range(8):
            x=t+k*B/2+(swing*B/2 if k%2 else 0)
            if x<b-.05 and not quiet(x):M.m(x,HH(k%4==3),(.16 if k%2 else .10)*hat*2*drums,.35)
        if perc:
            for k in(0.75,1.75,2.25,3.75):
                if t+k*B<b-.05 and not quiet(t+k*B):M.m(t+k*B,pop(420+90*(k*4%3)),.18*perc,-.4)
        for k,o,l in((0,0,.8),(1.5,0,.4),(2.5,12,.35),(3.25,7,.3)):
            if t+k*B<b-.05 and not quiet(t+k*B):M.m(t+k*B,lp(bassn(m2f(ch[0]-12+o),l*B),700),.42*bass)
        if arp:
            for k in range(16):
                x=t+k*B/4+(swing*B/4 if k%2 else 0);n=ch[1:][(k*3)%(len(ch)-1)]+12*(1+(k%5==4))
                if x<b-.05 and (k%8 not in(5,)):M.m(x,pluck(m2f(n),.32,arpcut),(.13 if k%4 else .20)*arp,.6*np.sin(k*1.9+i))
        t+=4*B;i+=1
def cutw(M,t,g=.45,imp=.5):M.f(t-.30,sw(.55),g);M.f(t-.12,fwip(.26),g*.9);M.f(t+.02,sub(1.3,44),imp)
def hit(M,t,n=83,g=.3):M.f(t-.01,tap(),.6);M.f(t,bell(n),g*.8)
def coins(M,t,d=.8,n=16,g=.12):
    for i in range(n):M.f(t+d*(i/n)**.8,ding(rng.choice([2093,2637,3136,2349])*rng.uniform(.98,1.02),14),g,.7*np.sin(i*2.4))
def typing(M,a,d,n,g=.32):
    for i in range(n):M.f(a+d*i/n+rng.uniform(0,.012),tick(),g*rng.uniform(.6,1),.15*np.sin(i))
def snap(M,t,g=.7):M.f(t,shutter(),g)
