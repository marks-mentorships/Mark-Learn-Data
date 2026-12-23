// size: 1500x2000
// out: comics/cicd/images/2-02-weak-and-sharp.png
// kit: tools/comic-kit.js
// Reader gets: a test is only worth something if it fails when the code is wrong, so compare with the exact answer.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('booking 44 is 5 nights. an writes two tests, then breaks the code on purpose.',120,{size:60,maxW:1350});
rect(60,285,690,130);text('booking 44: 12 jan to 17 jan 2020',405,340,40);text('= 5 nights',405,392,40);
rect(810,270,630,160);ell(1125,270,22,22,{fill:INK,fillStyle:'solid'});
text('the planted bug',1125,330,40,'middle',GREY);text('(check_out - check_in).days + 1',1125,393,38);
let y=frame(60,460,1380,420,'editor','tests/test_nights.py');
lines(['def test_weak():','    assert count_nights(','        date(2020, 1, 12), date(2020, 1, 17)) > 0','','def test_sharp():','    assert count_nights(','        date(2020, 1, 12), date(2020, 1, 17)) == 5'],90,y+52,38,46);
tk(470,y+40);text('6 is more than 0',515,y+54,40,'start');
xx(470,y+224);
highlight(208,1131,272,52);
y=frame(60,900,1380,390,'terminal','stays');
lines(['$ pytest -q tests/test_nights.py','.F','...','E       assert 6 == 5','...','1 failed, 1 passed in 0.01s'],90,y+52,38,48);
const gy=1800,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'neutral',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
text('an',170,gy+80,48);text('tuan',1330,gy+80,48);

cBubble('the weak one is still green. it would accept 100.',760,1440,{to:[215,head+5],size:44,maxW:650});
cBubble('break it, run it, put it back.',850,1730,{to:[1270,1470],size:44,maxW:420});
signature();
