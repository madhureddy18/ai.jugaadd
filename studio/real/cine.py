# soft cinematic instruments (all synthesised)
from mus import *
def env(t,d,a=.02,r=.3):return np.minimum(1,t/a)*np.minimum(1,(d-t)/r).clip(0)
def sub(d=1.8,f=38):t=tt(d);return np.sin(2*np.pi*(f*t+2.2*(1-np.exp(-9*t))))*np.exp(-t*2.1)*np.minimum(1,t*60)
def pno(f,d=2.6,v=1.):
    t=tt(d);o=np.zeros(len(t));B=.0004
    for k in range(1,12):
        fk=f*k*np.sqrt(1+B*k*k)
        if fk>9000:break
        o+=np.sin(2*np.pi*fk*t+k)*np.exp(-t*(.9+.55*k+f/900))*(1/k**1.35)*(1 if k<5 else v)
    o+=lp(ns(len(t)),1200)*np.exp(-t*60)*.10;return lp(o,3800+1500*v)*np.minimum(1,t*250)*np.minimum(1,(d-t)*8)
def strs(ch,d,br=.5):
    t=tt(d);o=np.zeros(len(t))
    for c in ch:
        f=m2f(c)
        for k in(-1,0,1):
            v=1+k*.0032+.0022*np.sin(2*np.pi*(4.7+.3*k)*t+c+k);p=np.cumsum(f*v)/SR;o+=2*(p%1)-1
    return lp(lp(o/len(ch)/3,500+2300*br),500+3200*br)*env(t,d,.55,.9)
def prog(M,a,b,ch,bright):
    t=a;i=0
    while t<b-.05:
        d,c=ch[i%len(ch)];e=min(d+.9,b-t+.05);br=np.interp(t+d/2,[x for x,_ in bright],[y for _,y in bright]);M.m(t,strs(c,e,br),.9*(.45+.55*br),-.18);M.m(t,strs([x+12 for x in c[2:]],e,br*.8),.35*(.3+.7*br),.35)
        z=tt(e);M.m(t,np.sin(2*np.pi*m2f(c[0]-12)*z)*env(z,e,.12,.5),.55);t+=d;i+=1
def piano(M,a,b,ns_,st,g=.5):
    t=a;i=0
    while t<b-.05:
        for j,n in enumerate(ns_[i%len(ns_)]):M.m(t+.004*j,pno(m2f(n),2.4,.7),g*(.8 if j else 1)*(1 if i%2==0 else .8),.25*np.sin(i*1.7))
        t+=st;i+=1
def pulse(M,a,b,st,g=1.):
    i=0;t=a
    while t<b-.03:
        z=tt(.32);x=np.sin(2*np.pi*(52*z+1.6*(1-np.exp(-34*z))))*np.exp(-z*11);M.m(t,x,(.75 if i%4==0 else .40)*g);h=hp(ns(int(.05*SR)),6500)*np.exp(-tt(.05)*95);M.m(t+st/2,h,.06*g,.4*(-1)**i);t+=st;i+=1
def sw(d=.6):
    t=tt(d);u=t/d;x=ns(len(t));return (bp(x,250,900)*np.exp(-((u-.55)/.28)**2)+.55*bp(x,900,3200)*np.exp(-((u-.68)/.2)**2))*np.minimum(1,(d-t)*14)
def shim(d=1.2):t=tt(d);u=t/d;return hp(ns(len(t)),5200)*np.sin(np.pi*u)**2*.5+sum(np.sin(2*np.pi*q*t+q)*np.sin(np.pi*u)**2 for q in(1318,1760,2637))*.09
def rise(d=1.):t=tt(d);u=t/d;return (bp(ns(len(t)),500,4500)*u**2.4*.6+np.sin(2*np.pi*(110*t+110*t*t/d))*u**2*.25)*np.minimum(1,(d-t)*30)
def bell(n):f=m2f(n);t=tt(2.6);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.756*t)*np.exp(-t*3)+.18*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*7))*np.exp(-t*2.1)*np.minimum(1,t*300)
def tick():t=tt(.05);return hp(ns(len(t)),2500)*np.exp(-t*260)*.8+np.sin(2*np.pi*2100*t)*np.exp(-t*190)*.5
def tap():t=tt(.12);return np.sin(2*np.pi*230*t)*np.exp(-t*55)+lp(ns(len(t)),2200)*np.exp(-t*90)*.7
def air(d):t=tt(d);return lp(ns(len(t)),700)*np.exp(-t*1.4)
def wind(d):t=tt(d);return bp(ns(len(t)),180,1100)*(1+.35*np.sin(t*2.1))*env(t,d,.8,.6)
def radio(d):t=tt(d);return bp(ns(len(t)),900,2600)*env(t,d,.02,.05)
def shutter():
    o=np.zeros(int(.22*SR))
    for s,g in((0,1),(.055,.8)):
        i=int(s*SR);t=tt(.05);o[i:i+len(t)]+=(hp(ns(len(t)),1600)*np.exp(-t*190)+.6*np.sin(2*np.pi*900*t)*np.exp(-t*160))*g
    return o
def jet(d,peak=.5):
    t=tt(d);u=t/d;e=np.exp(-((u-peak)/.24)**2);x=ns(len(t));lo=lp(x,420)*1.6;hi=bp(ns(len(t)),500,2600)
    f=np.interp(u,[0,peak-.08,peak+.12,1],[1500,1450,980,900]);w=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(2*np.pi*np.cumsum(f*1.51)/SR);return (lo+hi*.55*np.interp(u,[0,peak,1],[1,1,.4])+w*.10)*e
def ui(M,C,n):
    f=M.f;f(C['comment']-.05,sw(.3),.25)
    for i in range(n):f(C['kw']-.08+i*.42/n,tick(),.5)
    f(C['kw']+.62,tap(),.8);f(C['kw']+.68,bell(81),.16);f(C['send']-.03,tap(),.45)
def ripp(d=1.3):    # glass turning to water
    t=tt(d);o=np.zeros(len(t))
    for i,f in enumerate((420,560,690,880,1120)):
        s=i*.07;q=(t>s)*np.exp(-np.maximum(t-s,0)*5.5);o+=np.sin(2*np.pi*(f*t+18*np.sin(2*np.pi*5.5*t)/5.5))*q*(.5-.06*i)
    return o+bp(ns(len(t)),1800,6000)*np.exp(-t*4)*.18
def fwip(d=.28):t=tt(d);u=t/d;return bp(ns(len(t)),700,5200)*np.sin(np.pi*u)**3
def mum(n,d=1.6):t=tt(d);return (np.sin(2*np.pi*m2f(n)*t)+.4*np.sin(2*np.pi*m2f(n+7)*t+1))*env(t,d,.35,.7)
