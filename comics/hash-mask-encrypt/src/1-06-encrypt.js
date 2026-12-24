// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-06-encrypt.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: encryption, for example with AES, works in both directions: whoever has the key gets the number back. The same number usually gives another result each time, so you cannot match on it.
cCaption('quang must call tam, and a hash gives no number back. encryption does, with a key.',130,{size:60,maxW:1300});
highlight(530,345,440,150);hmKey(730,410,1.25);
arrow([[600,520],[520,590],[470,665]],{strokeWidth:3.2});arrow([[900,520],[980,590],[1030,665]],{strokeWidth:3.2});
text('lock',480,580,46,'end');text('open',1020,580,46,'start');
hmCard(230,760,350);text('a made-up number',230,875,40,'middle',GREY);
arrow([[420,745],[500,740],[575,745]],{strokeWidth:3.4});
hmBox(605,690,290,260,1.05);text('e66c4e68',750,900,46);
arrow([[925,745],[1000,740],[1080,745]],{strokeWidth:3.4});hmCard(1270,760,350);text('the same number',1270,875,42);
// the price of it
line(60,995,1440,995,{strokeWidth:1.8,stroke:GREY,roughness:0.8});
text('lock the same number twice:',90,1097,46,'start');hmStrip(890,1082,300,'e66c4e68',48);hmStrip(1280,1082,300,'d2ed9322',48);
line(1062,1072,1112,1072,{strokeWidth:4});line(1062,1090,1112,1090,{strokeWidth:4});line(1106,1048,1069,1116,{strokeWidth:4});
text('usually two different results, so you cannot match on them.',90,1187,44,'start');
const gy=1870,s=0.51,head=gy-790*s;
person(1215,gy,{s,look:-1,mood:'happy'});person(230,gy,{s,look:1,mood:'unsure',pose:'think'});
cBubble('good. now i can call tam.',850,1368,{to:[1172,head+22],size:48,maxW:420});
cBubble('so where is the key, and who may use it?',660,1665,{to:[285,head+60],size:50,maxW:560});
cLabel('an',230+75*s,gy-50);cLabel('quang',1215+55*s,gy-200*s,{size:42});
signature();
