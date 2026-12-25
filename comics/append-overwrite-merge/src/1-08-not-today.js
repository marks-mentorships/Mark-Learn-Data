// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-08-not-today.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a job that asks the clock which day it is loads another day when it runs late, so give it the day as a parameter.
cCaption('what if a run breaks, and tuan starts\nthe job again one day later?',150,{size:64,maxW:1400});
const X=[560,1130],bw=330,bh=300,o={ch:84,size:54,lab:46,m:24};
highlight(X[0]-60,350,265,72);
[['copy yesterday',0],['copy 2020-01-04',1]].forEach(([t,i])=>{rect(X[i]-240+(i?-5:0),325,480,120,{strokeWidth:3.6});text(t,X[i]+(i?-5:0),404,54);});
lines(['the run of','5 january','breaks'],50,640,48,64);lines(['tuan runs it','again on','6 january'],50,1100,48,64);
line(50,985,1440,985,{strokeWidth:2,stroke:GREY});
X.forEach(x=>{arrow([[x,455],[x+3,500],[x,540]],{strokeWidth:3.4});dayBox(x-bw/2,590,bw,bh,'4 january',[],o);crossAt(x,700,1.7);});
dayBox(X[0]-bw/2,1060,bw,bh,'5 january',[],o);text('0 bookings',X[0],1210,50);
dayBox(X[1]-bw/2,1060,bw,bh,'4 january',[['43'],['44']],o);
text('the wrong day',X[0],1430,50);text('4 january stays empty',X[0],1488,46);text('the right day',X[1],1430,50);
const gy=1870,s=0.46;
person(200,gy,{s,mood:'happy',look:1});cLabel('an',240,1810);
cBubble('give the job its day. with\n"yesterday", i can never\nrun last march again.',840,1680,{to:[255,gy-640*s],size:46,maxW:700});
signature();
