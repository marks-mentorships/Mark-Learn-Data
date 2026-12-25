// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-03-hash.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a hash function such as SHA-256 is one-way. The same number always gives the same hash, so two tables still match, and the machine does not run backwards.
cCaption('second idea: a hash. a machine turns the number into a text.',130,{size:62,maxW:1150});
hmCard(280,400,400);text('from the call list',280,525,42);hmCard(1190,400,400);text('from users',1170,525,42);
arrow([[500,410],[600,420],[680,485]],{strokeWidth:3.2});arrow([[970,410],[900,420],[820,485]],{strokeWidth:3.2});
hmGrinder(520,660,460,330);text('1. take out the spaces',750,745,40);text('2. SHA-256',750,825,52);
lines(['a public recipe:','anybody can run it'],750,895,42,54,'middle');
arrow([[640,1000],[560,1040],[470,1095]],{strokeWidth:3.2});arrow([[860,1000],[940,1040],[1030,1095]],{strokeWidth:3.2});
highlight(610,1130,280,84);hmStrip(370,1170,400,'84d89877',66);hmStrip(1130,1170,400,'84d89877',66);text('=',750,1200,96);
text('a hash: 64 characters, we show 8',750,1290,40,'middle',GREY);
// the way back is closed
arrow([[1345,1150],[1405,1010],[1415,780],[1390,600],[1345,485]],{strokeWidth:3.2,stroke:GREY});hmCross(1408,860,1.5);text('no way back',1360,960,42,'end');
const gy=1890,s=0.62,head=gy-790*s;
person(250,gy,{s,look:1,mood:'happy'});cLabel('an',250+75*s,gy-190*s);
cBubble('same number in, same hash out. tam is a match, and i never see the number.',880,1540,{to:[308,head+60],size:50,maxW:600});
text('a made-up number',280,300,40,'middle',GREY);
signature();
