import re
from fractions import Fraction as Fr
SH='FCGDAEB';K0={'C':0,'G':1,'D':2,'A':3,'E':4,'B':5,'F':-1,'Bb':-2,'Eb':-3,'Ab':-4,'F#':6,'C#':7}
def keyacc(k):
    m=re.match(r'\s*([A-G][b#]?)\s*(\w*)',k or 'C');t,mo=(m.group(1),m.group(2).lower()[:3]) if m else ('C','')
    n=K0.get(t,0)+{'':0,'maj':0,'mix':-1,'dor':-2,'min':-3,'m':-3,'aeo':-3,'phr':-4,'lyd':1}.get(mo,0)
    return {c:1 for c in SH[:n]} if n>=0 else {c:-1 for c in SH[::-1][:-n]}
ST=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
TK=re.compile(r"\((\d)|([_=^]?)([A-Ga-g])([,']*)(\d*)(/*)(\d*)|(z)(\d*)(/*)(\d*)|(\|\]|\|:|:\||\|\||\||::)|([<>])|(.)",re.S)
def head(s):
    h={}
    for l in s.split('\n'):
        m=re.match(r'^([A-Z]):(.*)$',l)
        if m and m.group(1) not in h:h[m.group(1)]=m.group(2).strip()
    return h
def parse(s):   # -> notes [(start8, dur8, midi, char_index)], bars [(len8)]
    h=head(s);acc=keyacc(h.get('K'));off=0;N=[];bars=[];t=Fr(0);bt=Fr(0);ba={};tr=0;trn=0
    for l in s.split('\n'):
        if re.match(r'^[A-Za-z]:',l):off+=len(l)+1;continue
        i=0;pend=None
        for m in TK.finditer(l):
            g=m.groups()
            if g[0]:tr=trn=int(g[0])
            elif g[2] or g[7]:
                n,sl,d=(g[4],g[5],g[6]) if g[2] else (g[8],g[9],g[10])
                du=Fr(int(n) if n else 1)/(Fr(int(d)) if d else Fr(2)**len(sl)) if not(d=='0') else Fr(1)
                if tr:du*=Fr(2,3) if trn==3 else Fr(1);tr-=1
                if pend:du*=pend;pend=None
                if g[2]:
                    L=g[2+0];C=L.upper();a={'^':1,'_':-1,'=':0}.get(g[1])
                    if a is not None:ba[C]=a
                    a=ba.get(C,acc.get(C,0));p=60+ST[C]+(12 if L.islower() else 0)+a+12*g[3].count("'")-12*g[3].count(',');N.append((float(t),float(du),p,off+m.start(),off+m.end()))
                t+=du;bt+=du
            elif g[11]:
                if bt>0:bars.append(float(bt))
                bt=Fr(0);ba={}
            elif g[12] and N:
                x=N[-1];k=Fr(3,2) if g[12]=='>' else Fr(1,2);dd=Fr(x[1]).limit_denominator(64);N[-1]=(x[0],float(dd*k),*x[2:]);t+=dd*k-dd;bt+=dd*k-dd;pend=Fr(1,2) if g[12]=='>' else Fr(3,2)
        off+=len(l)+1
    return h,N,bars
