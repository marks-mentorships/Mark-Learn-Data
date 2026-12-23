// size: 1500x2000
// out: comics/cicd/images/2-10-checks-that-cannot-fail.png
// kit: tools/comic-kit.js
// Reader gets: some small settings turn a failing check green, so a check only counts if you have seen it turn red.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('the test is broken. two of these four steps say everything is fine.',120,{size:60,maxW:1300});
text('the step',80,330,42,'start',GREY);text('exit code',1040,330,42,'middle',GREY);
line(60,360,1440,360,{strokeWidth:3});[500,640,780].forEach(y=>line(60,y,1440,y,{strokeWidth:1.6}));line(60,1010,1440,1010,{strokeWidth:3});
highlight(355,532,135,62);
[['uv run pytest','1',445],['uv run pytest || true','0',580],['uv run pytest | tee test-report.txt','0',720],['uv run pytest | tee test-report.txt','1',855]].forEach(([c,e,y],i)=>{
  text(c,80,y,42,'start');text(e,1040,y+4,56);(e==='0'?tk:xx)(1180,y-14);if(e==='0')text('a lie',1300,y,42);});
ell(1040,710,90,86,{stroke:BLUE,strokeWidth:4});
text('shell: bash',80,915,42,'start');
text('shell: bash switches on pipefail',80,968,38,'start',GREY);
const gy=1800,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1330,gy,{s,mood:'neutral',look:-1});
text('an',170,gy+80,48);text('tuan',1330,gy+80,48);

cBubble('that check was green for weeks. it could not be red.',640,1270,{to:[190,head],size:46,maxW:520});
cBubble('break something, and watch it turn red. then trust it.',850,1640,{to:[1270,1470],size:44,maxW:500});
signature();
