// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-06-merge-on-a-key.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a merge compares rows by a key, here the id: a known id is updated, a new id is inserted. This is also called an upsert.
cCaption('then booking 44 changes, four days later.\nmerge finds it by its id.',150,{size:64,maxW:1400});
const rx=800,ry=360,sh=190;
lines(['8 january,','a made-up day'],70,440,46,60,'start',GREY);text('two rows come in:',70,620,50,'start');
highlight(rx+148,ry+2*sh+12,445,sh-24);
rack(rx,ry,610,sh,[['42','checked_out'],['43','checked_out'],['44',null],['45','pending']],{size:60,tab:130});
text('confirmed',rx+370,ry+2*sh+70,46,'middle',GREY);line(rx+262,ry+2*sh+58,rx+480,ry+2*sh+52,{strokeWidth:4});
text('checked_out',rx+370,ry+2*sh+145,60);
[['44','checked_out',835],['45','pending',1025]].forEach(([a,b,cy],i)=>{bCard(60,cy-60,490,120,a,b,{size:52});arrow([[562,cy],[670,cy-5],[785,cy]],{strokeWidth:4});text(['update','insert'][i],668,cy-26,46);});
text('known id',300,755,44);text('new id',300,945,44);
text('id',rx+65,330,46);text('state of the booking',rx+370,330,46);
text('the key is the id: one slot per id',1080,1190,46);
text('update + insert = upsert',1080,1260,46);
const gy=1870,s=0.46,h=gy-790*s;
person(180,gy,{s,mood:'neutral',look:1});cLabel('tuan',225,1790);
person(1310,gy,{s,mood:'happy',look:-1});cLabel('an',1265,1790,{side:'left'});
cBubble('i fill the 8 january\nbox, and miss 44 in\nthe 4 january box.',370,1275,{to:[190,h-6],size:43,maxW:600});
cBubble('run it again: 44 goes into slot 44 again. nothing grows.',840,1590,{to:[1262,h+70],size:46,maxW:520});
signature();
