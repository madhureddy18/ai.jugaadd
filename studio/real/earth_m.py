from ed import *
from mad import *
T=json.load(open(R0+'earth/timing.json'));C=dict(T['cues']);D=T['D'];C['cend']=C['follow']-.25
def st(n,t0,u0,sp,z0,z1,dur,g={},c0=(.5,.5),c1=None,rot=0):
    c1=c1 or c0
    def f(t):
        k=(t-t0)/dur;e=k if k<0 or k>1 else k;return bloom(grade(cam(clip(n).at(max(0,u0+(t-t0)*sp)),lerp(z0,z1,e),lerp(c0[0],c1[0],e),lerp(c0[1],c1[1],e),rot*e),**g),.25)
    return f
a=[0,C['real']-.16,C['storm']-.14,C['cities']-.14,C['aurora']-.14,C['five']-.14,C['so']-.12,C['best']-.16,C['comment']-.2,C['follow']-.2]
hook=st('hook',0,3.3,1.25,1.02,1.12,1.6,dict(con=.6,gam=1.02,sat=1.2,warm=.01,lift=0,blk=.085))
def five(t):
    u=t-a[5];sp=2.2*u+1.1*u*u;f=clip('red').at(1.2+sp);k=u/3.1;im=grade(cam(f,lerp(1.02,1.12,k)),con=.4,gam=1.0,sat=1.22);return im
def ph(t):
    u=t-a[7];s=cv2.resize(clip('red').at(7+u*.9)[250:2304,140:1160],(620,1250),interpolation=cv2.INTER_AREA);s=grade(s,con=.35,sat=1.2,gam=1.08)
    k=eo(pr(t,C['live']-.12,C['live']+.12));kk=.5+.5*math.cos(t*6)
    q=word('LIVE','i7',44,(255,255,255),0);w=int(q[1]+88)
    if k>0:put(s,rr('lv',w,74,18,(230,30,40,255)),34+w/2*(1-k),48+37*(1-k),k,max(.05,k));put(s,rr('ld',18,18,9,(255,255,255,255)),56,76,k*(.35+.65*kk));put(s,q[0],86-q[2],48+37-q[3]*.64-q[2],k)
    e=eo(u/.8);z=lerp(1.08,1.045,e)+.02*max(0,u-.5);bg=bgblur(cam(clip('sunr').at(1.5+u*.6),1.3,.5,.75),34,1.5)
    kp=ez(pr(t,19.45,20.45));ka=pr(t,19.45,19.85)
    def mid(f,M,qa):
        if ka<=0:return f
        g=put_m(f,'earth7',t,popmask(M,qa,pr(t,19.75,20.2)),alpha=ka,sh=.5,shd=(26,46),shs=34)
        return ripple(g,qa,t,19.75)
    return phone_m(grade(bg,con=.2,sat=1.2),s,1.0+u*.55,mid,z,lerp(18,6,e),lerp(760,60,e)-8*u,lerp(2,-.6,e)+.3*math.sin(u*1.6),.92)
def end(t):
    f=st('milky',a[9],1,1,1.0,1.10,2.6,dict(con=.4,gam=1.05,sat=1.2),(.5,.75),(.5,.35))(t)
    k=pr(t,D-.36,D-.02);return tr_zoom(f,hook(t-D),k) if k>0 else f
SH=[dict(a=0,f=hook),
 dict(a=a[1],f=st('cyg',a[1],.3,1,1.16,1.02,3.6,dict(con=.35,sat=1.12,gam=1.02),(.58,.5),(.5,.5),1.5),tr=tr_zoom,d=.42),
 dict(a=a[2],f=st('storm',a[2],.4,1.25,1.0,1.13,2.3,dict(con=.55,sat=1.25,gain=.93,warm=-.01),(.5,.5),(.4,.42)),tr=tr_zoom,d=.42),
 dict(a=a[3],f=st('italy',a[3],.6,1.2,1.14,1.03,2.6,dict(con=.55,gam=1.6,sat=1.25,gain=1.1,lift=0,blk=.10),(.55,.5)),tr=tr_luma,d=.5),
 dict(a=a[4],f=st('aurora',a[4],1.5,1.1,1.03,1.16,2.8,dict(con=.4,gam=1.12,sat=1.12),(.5,.55)),tr=tr_luma,d=.55),
 dict(a=a[5],f=five,tr=tr_zoom,d=.42),
 dict(a=a[6],f=st('sunr',a[6],1.6,1.05,1.0,1.08,3.4,dict(con=.35,gam=1.2,sat=1.18)),tr=tr_luma,d=.5),
 dict(a=a[7],f=ph,tr=tr_dis,d=.36),
 dict(a=a[8],f=st('limb',a[8],1,1,1.0,1.07,3.9,dict(con=.45,sat=1.25,gam=.9,gain=.86),(.5,.3)),tr=tr_zoom,d=.46),
 dict(a=a[9],f=end,tr=tr_dis,d=.5)]
_f=[q['f'] for q in SH]
def green(im,t):
    k=pr(t,9.35,9.8)*(1-pr(t,11.2,11.6));im=trail(im,'earth4','tR',t,26,(90,255,110),46,wob=46,a=k) if k>0 else im
    r=np.random.default_rng(3)
    for i in range(46):       # sparks that leave his fingertips and drift
        b=9.5+i*.038;u=t-b
        if 0<u<1.1:
            m=meta('earth4',b)
            if m:x,y=m['tR'];im=spark(im,x+(r.random()-.7)*230*u+14*math.sin(u*7+i),y-(40+r.random()*170)*u,5+6*r.random(),(110,255,150),(1-u/1.1)**1.4*.9)
            else:r.random(3)
        else:r.random(3)
    return im
def speed(im,t):
    r=np.random.default_rng(9);L=np.zeros((H//2,W//2),np.uint8)
    for i in range(34):
        a_,b_,c_=r.random(3);x=(b_*2.2+a_)%1.;u=((t*(1.6+1.6*c_)+a_*3)%1.);X=W*(1.25-1.6*u);Y=H*b_+ (X-W/2)*.10;l=130+260*c_;cv2.line(L,(int(X*4),int(Y*4)),(int((X+l)*4),int((Y+l*.10)*4)),int(40+70*c_),1+int(c_*1.6),cv2.LINE_AA,3)
    return cv2.add(im,cv2.cvtColor(cv2.resize(cv2.GaussianBlur(L,(0,0),1.1),(W,H)),cv2.COLOR_GRAY2BGR))
def w(i,fx=None,**k):
    def f(t):
        im=_f[i](t);im=fx(im,t) if fx and k.get('pre') else im;im=put_m(im,f'earth{i}',t,**{a:b for a,b in k.items() if a!='pre'});return fx(im,t) if fx and not k.get('pre') else im
    return f
hook0=hook;hook=lambda t:put_m(hook0(t),'earth0',t,sh=.2)
_o6=_f[6]
for i in(1,2,3,8):SH[i]['f']=w(i)
SH[0]['f']=hook;SH[4]['f']=w(4,green,wrap=.6);SH[5]['f']=w(5,speed);SH[6]['f']=lambda t:_f[6](t);SH[9]['f']=lambda t:end_m(t)
def end_m(t):
    f=st('milky',a[9],1,1,1.0,1.10,2.6,dict(con=.4,gam=1.05,sat=1.2),(.5,.75),(.5,.35))(t);f=put_m(f,'earth9',t);k=pr(t,D-.36,D-.02);return tr_zoom(f,hook(t-D),k) if k>0 else f
def sixteen(im,t):
    # 16 rising behind the horizon
    A,B=C['sun']+.05,a[7]-.05
    if A<t<B+.1:
        k=eo(pr(t,A,A+1.0));g=cv2.GaussianBlur(cv2.resize(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(W//4,H//4)),(0,0),2);m=np.ones((H//4,W//4),np.float32);yy=np.arange(H//4)[:,None];xx=np.arange(W//4)[None]
        # horizon follows the curve of the shot
        kk=(t-a[6])/3.4;z=lerp(1.0,1.08,kk);hy=(lerp(.462,.415,0)*H+ (-.11*(np.arange(W//4)/(W/4)-0.))*H)[None]/4;hy=(hy-H/8)*z+H/8;m=np.clip((hy-yy)/5+.5,0,1).astype(np.float32);m=cv2.resize(m,(W,H))
        q=word('16','s',620,(255,255,255),0);put(im,q[0],W/2-q[1]/2-q[2]-10,lerp(760,150,k)-q[2],(1-pr(t,B-.15,B+.1))*.96,mask=m);r=word('sunrises a day','si',96,ACC);put(im,r[0],W/2-r[1]/2-r[2],150-r[2],eo(pr(t,A+.5,A+.9))*(1-pr(t,B-.15,B+.1)))
    return im
SH[6]['f']=lambda t:put_m(sixteen(_o6(t).copy(),t),'earth6',t,wrap=.5,sh=.35)
def over(im,t):
    k=eo(pr(t,a[1]+.35,a[1]+.8))*(1-pr(t,a[2]-.35,a[2]-.1))
    if k>0:q=word('Footage: NASA','i5',34,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],1440-q[2],k*.85)
    # miles travelled since the reel started
    A,B=a[5]+.25,a[6]-.12;k=eo(pr(t,A,A+.4))*(1-pr(t,B-.25,B))
    if k>0:
        mi=t*4.76;q=word('since this reel started','i5',42,(255,255,255));put(im,q[0],W/2-q[1]/2-q[2],545-q[2]+(1-k)*20,k*.95)
        s=f'{mi:.1f}';w=F('s',250).getlength('00.0');q=word(s,'s',250,(255,255,255));put(im,q[0],W/2-w/2-70-q[2],250-q[2]+(1-k)*30,k);r=word('miles','si',110,ACC);put(im,r[0],W/2+w/2-50-r[2],382-r[2]+(1-k)*30,k)
    comment(im,t,C,'EARTH',470);follow(im,t,C,D-.3,440);caps(im,t,T);return im
for _i,_t in {3: 'whip', 4: 'zoom', 6: 'whip', 7: 'zoom', 9: 'zoom'}.items():SH[_i]['tr']=dict(zoom=tr_zoom,whip=tr_whip)[_t];SH[_i]['d']=.44 if _t=='zoom' else .36
if __name__=='__main__':main('earth_m',D,SH,over)
