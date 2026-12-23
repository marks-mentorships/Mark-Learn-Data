// size: 1500x2000
// out: comics/python/images/4-06-test-the-edges.png
// kit: tools/comic-kit.js
// Reader gets: a test is code that checks your code, and the best tests stand on both sides of the point where the answer changes.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('bao\u2019s refund rule has two edges. mistakes like to live there.',140,{size:62,maxW:1200});
const dx=d=>100+d*65;
line(dx(0),390,dx(20),390,{strokeWidth:3});
[0,20].forEach(d=>{line(dx(d),375,dx(d),405);text(String(d),dx(d),450,38);});
[6,7,13,14].forEach(d=>{ell(dx(d),390,26,26,{fill:INK,fillStyle:'solid'});text(String(d),dx(d),450,38);});
ell(dx(14),390,62,62,{stroke:BLUE,strokeWidth:3.6});
text('0%',dx(3),360,48);text('50%',dx(10),360,48);text('100%',dx(17),360,48);
text('days before check-in',750,300,38,'middle',GREY);
frame(50,480,1400,360,'editor');
pyc(['def test_full_refund_from_14_days():','    assert refund(1_000_000, 14) == 1_000_000','','','def test_no_refund_below_7_days():','    assert refund(1_000_000, 6) == 0'],90,600,38,42);
text('pytest runs every function whose name starts with test',1420,692,34+4,'end',GREY);
text('two of the four tests',60,885,38,'start',GREY);
rect(60,910,300,225);text('the rule',210,960,38);text('as it is',210,1005,38);text('4 passed',210,1085,44);
rect(560,900,860,240);
highlight(585,975,140,50);
text('somebody types > instead of >=',590,950,38,'start');text('1 failed, 3 passed',590,1012,42,'start');
text('assert refund(1_000_000, 14) == 1_000_000',590,1070,38,'start');text('assert 500000 == 1000000',590,1118,38,'start');
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cLabel('bao',200,1760);cLabel('an',1300,1830,{side:'left'});
cBubble('cancel 14 days before, get everything back.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('one wrong sign, and the test on day 14 fails.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
