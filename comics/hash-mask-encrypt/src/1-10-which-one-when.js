// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: mask to show a part, hash with a secret to match, encrypt a value that you send or store and only the key holder may read, use a token to keep the real value in one place. And if no question needs the value, do not load it.
cCaption('so ask first: what must people do with the number? that decides.',125,{size:60,maxW:1150});
const bh=300,box=(i,name,why,who)=>{const y=262+i*(bh+18);rect(60,y,1380,bh,{strokeWidth:3.2});
  text(name,520,y+72,54,'start');text('take this when',520,y+126,40,'start',GREY);why.forEach((l,k)=>text(l,520,y+184+k*56,44,'start'));text(who,1410,y+66,40,'end');return y;};
highlight(508,262+4*318+22,352,66);
let y=box(0,'mask',['people work with the table, and','most of them need only a part.'],'bao checks a caller');hmCard(280,y+150,370,{tape:true});
y=box(1,'hash with a secret',['you only ask: is it the same one?','nobody needs the number back.'],'an matches lists');hmGrinder(205,y+98,130,95);hmStrip(275,y+236,250,'0259d17b',42);
y=box(2,'encrypt',['you must send or store the number,','and only the key holder may read it.'],'quang calls tam');hmBox(100,y+95,170,160,0.8);hmKey(380,y+175,0.5);
y=box(3,'token',['many tables need a stand-in, but','the number may live in one safe only.'],'tam wants it deleted');hmTicket(280,y+150,360,'tk_7qm2x9',56);
y=box(4,'do not load it',['no question needs the number.','a user id is enough to count.'],'hoa counts guests');
[[110,y+80,450,y+80],[450,y+80,450,y+225],[450,y+225,110,y+225],[110,y+225,110,y+80]].forEach(([a,b,c,d])=>{const o=line(a,b,c,d,{strokeWidth:3,roughness:0.5,stroke:GREY,strokeLineDash:[16,14]});});
text('nothing here',280,y+168,48,'middle',GREY);
text('a made-up number',90,1905,40,'start',GREY);
signature();
