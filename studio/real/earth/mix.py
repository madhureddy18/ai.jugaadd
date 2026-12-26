import sys;sys.path.insert(0,'/home/claude/r');sys.path.insert(0,'/home/claude/real');from mus import *;from cine import *
M=Mix('/home/claude/real/earth');C=M.C;D=M.D;f,m=M.f,M.m
prog(M,0,D,[(2.9,[45,52,57,60,64]),(2.9,[41,48,57,60,65]),(2.9,[48,55,60,64,67]),(2.9,[43,50,59,62,67])],bright=[(0,.25),(C['five'],.6),(C['sun'],1),(C['comment'],.75),(D,.6)])
piano(M,.05,C['five']-.2,[[69,76],[72],[76,81],[72],[69,77],[72],[77,81],[76]],.725,.5);piano(M,C['five']-.14,D-.3,[[81,69],[76],[72],[84,72],[81],[77],[72],[79,67],[76],[72],[79],[83,71],[79],[74],[71]],.3625,.42)
pulse(M,C['five']-.14,C['best']-.15,.3625);pulse(M,C['comment']-.2,C['follow']-.1,.3625,.8)
f(0,sub(2.4,38),.9);f(0,air(1.4),.35)
for k in('real','storm','five','comment'):f(C[k]-.42,sw(.62),.5,.2);f(C[k]-.12,sub(1.6,42),.7)
for k in('cities','aurora','so'):f(C[k]-.5,shim(1.3),.30);f(C[k]-.1,sub(1.4,40),.45)
f(C['real'],radio(.5),.10,.3);f(C['five'],wind(C['so']-C['five']),.22);f(C['so']-.9,sw(.9),.45)
f(C['sun']+.05,rise(1.0),.40);f(C['sixteen'],sub(2.2,36),.9);f(C['sixteen'],bell(76),.35);f(C['sixteen']+.12,bell(83),.22,.4)
f(C['best']-.2,sw(.4),.35);f(C['best']+.45,tap(),.5);f(C['live']-.05,tick(),.6);f(C['live'],bell(81),.22);f(C['free'],bell(84),.26)
ui(M,C,5);f(C['follow']-.4,shim(1.4),.3);f(C['follow']+.55,tick(),.7);f(C['look'],bell(88),.16,.5);f(C['look']+.3,bell(83),.12,-.5);f(D-.8,sw(.8),.35)
M.out(.10,.34)
