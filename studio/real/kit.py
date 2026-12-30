from duo import *
import bunker as B, evolve as V
from evolve import bubble,fsh
RD='#ff3b30';YL='#ffd23f';OR='#ff9a3c';BL='#5fb4ff';INK='#0c1018';GN='#22b573';PK='#ff5fa2';VI='#9b7bff';WH='#ffffff'
big,bgi,vign=B.big,B.bgi,B.vign
def setup(k):
    T=json.load(open(R0+k+'/timing.json'));C=dict(T['cues']);D=T['D'];B.T=T;B.C=C;B.D=D;C['cend']=C['follow']-.08;return T,C,D
def lift(im,k):return cv2.convertScaleAbs(im,alpha=k)
def tint(im,col,a):return im if a<=0 else cv2.addWeighted(im,1,np.full_like(im,col),a,0)
def cd(w,h,draw,col='#ffffff',r=36):
    p=Pad(w,h);p.rr(0,0,w,h,r,col);draw(p);return p.out()
def pp(t,a,s=1.6,d=.32):return back(pr(t,a-.03,a-.03+d),s)
def ic(p,n,x,y,s,col,t=0):   # simple icons, s = half size
    l=lambda P,w=.16,**k:p.ln([(x+a*s,y+b*s) for a,b in P],w*s,col,1,**k)
    if n=='office':
        p.rr(x-.62*s,y-s,1.24*s,2*s,.1*s,col)
        for i in range(3):
            for j in range(4):p.rr(x+(-.42+.34*i)*s,y+(-.78+.38*j)*s,.18*s,.22*s,.03*s,WH)
        p.rr(x-.16*s,y+.70*s,.32*s,.30*s,.03*s,WH)
    if n=='boss':p.ci(x,y-.52*s,.42*s,col);p.ln([(x-.85*s,y+s),(x-.6*s,y+.12*s),(x+.6*s,y+.12*s),(x+.85*s,y+s)],0,col,1,True,col);p.ln([(x-.12*s,y+.12*s),(x+.12*s,y+.12*s),(x+.18*s,y+.72*s),(x,y+.92*s),(x-.18*s,y+.72*s)],0,RD,1,True,RD)
    if n=='team':
        for dx,k in((-.62,.72),(.62,.72),(0,1.)):p.ci(x+dx*s,y-.42*s*k,.33*s*k+5,WH);p.ci(x+dx*s,y-.42*s*k,.33*s*k,col);p.ln([(x+(dx-.55*k)*s,y+.85*s),(x+(dx-.40*k)*s,y+.08*s),(x+(dx+.40*k)*s,y+.08*s),(x+(dx+.55*k)*s,y+.85*s)],5,WH,1,True,col)
    if n=='bulb':p.ci(x,y-.25*s,.62*s,col);p.rr(x-.26*s,y+.42*s,.52*s,.16*s,6,col);p.rr(x-.20*s,y+.66*s,.40*s,.16*s,6,col);[p.ln([(x+math.cos(a)*.80*s,y-.25*s+math.sin(a)*.80*s),(x+math.cos(a)*1.05*s,y-.25*s+math.sin(a)*1.05*s)],.10*s,col,.5+.5*math.sin(t*9+i)) for i,a in enumerate(np.linspace(-3.4,.26,7))]
    if n=='build':p.rr(x-s,y-.75*s,2*s,1.5*s,.16*s,col);p.rr(x-.88*s,y-.42*s,1.76*s,1.05*s,.08*s,WH);k=(t*1.2)%1;[p.rr(x-.75*s+(.80*s if j==2 else 0),y+(-.28+.42*min(j,1))*s if j<2 else y+.14*s,(1.5 if j==0 else .65)*s*cl(k*3-j*.6),.30*s,6,col,.55) for j in range(3)]
    if n=='write':
        p.rr(x-.7*s,y-.9*s,1.4*s,1.8*s,.14*s,col)
        for j in range(5):w=cl(((t*1.5)%1.6)*5-j);p.rr(x-.5*s,y+(-.62+.28*j)*s,(1.0,.8,.95,.7,.5)[j]*s*w,.12*s,6,WH)
    if n=='chat':p.rr(x-s,y-.8*s,1.5*s,.8*s,.26*s,col);p.rr(x-.5*s,y+.1*s,1.5*s,.8*s,.26*s,col,.55);[p.ci(x+(-.62+.36*j)*s,y-(.40+.07*math.sin(t*9+j))*s,.10*s,WH) for j in range(3)];p.rr(x-.25*s,y+.42*s,1.0*s,.14*s,6,WH)
    if n=='money':
        for j in range(4):h=(.5,.85,1.15,1.7)[j]*(.92+.08*math.sin(t*4+j));p.rr(x+(-.95+.5*j)*s,y+(.9-h)*s,.38*s,h*s,.08*s,col)
        p.ln([(x-.9*s,y-.15*s),(x-.3*s,y-.45*s),(x+.15*s,y-.6*s),(x+.75*s,y-1.05*s)],.10*s,GN)
    if n=='crown':p.ln([(x-s,y+.6*s),(x-s,y-.45*s),(x-.5*s,y+.02*s),(x,y-.75*s),(x+.5*s,y+.02*s),(x+s,y-.45*s),(x+s,y+.6*s)],0,col,1,True,col);[p.ci(x+a*s,y+b*s,.13*s,col) for a,b in((-1,-.52),(0,-.82),(1,-.52))]
    return p
def fw(im,t,t0,x,y,col,R=330,sd=1,n=70):   # one firework
    u=t-t0
    if u<-.45 or u>1.5:return im
    L=np.zeros((H//2,W//2,3),np.uint8);r=random.Random(sd)
    if u<0:
        k=1+u/.45;yy=lerp(1250,y,eo(k));cv2.line(L,(int(x/2),int(yy/2)),(int(x/2),int((yy+70*(1-k)+14)/2)),(120,200,255),3,cv2.LINE_AA)
    else:
        e=1-math.exp(-u*3.4);a=(1-pr(u,.45,1.5))**1.2
        for i in range(n):
            an=r.random()*6.283;v=R*(.35+.65*math.sqrt(r.random()));c=col if r.random()<.75 else (235,245,255);X=x+math.cos(an)*v*e;Y=y+math.sin(an)*v*e+150*u*u;e2=1-math.exp(-max(0,u-.09)*3.4);X2=x+math.cos(an)*v*e2;Y2=y+math.sin(an)*v*e2+150*max(0,u-.09)**2;q=a*(.7+.3*math.sin(t*40+i));cv2.line(L,(int(X*4),int(Y*4)),(int(X2*4),int(Y2*4)),tuple(int(z*q) for z in c),2,cv2.LINE_AA,3)
        if u<.25:cv2.circle(L,(int(x/2),int(y/2)),int(34*(1-u/.25)),(255,255,255),-1,cv2.LINE_AA)
    g=cv2.GaussianBlur(L,(0,0),8);return cv2.add(im,cv2.resize(cv2.add(L,cv2.convertScaleAbs(g,alpha=1.6)),(W,H),interpolation=cv2.INTER_LINEAR))
def fin(im,t,D,im0,d=.16):return cv2.addWeighted(im,1-pr(t,D-d,D),im0(),pr(t,D-d,D),0) if t>D-d else im
