// size: 1500x2000
// out: comics/hash-mask-encrypt/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: one phone number in three disguises. A mask covers a part, a hash turns it into another text, and encryption locks it in a box that a key opens.
text('hash, mask, encrypt',W/2,235,132);
highlight(908,302,392,76);
text('one made-up phone number, three disguises.',W/2,360,54);
hmCard(W/2,590,640);
arrow([[520,710],[380,770],[285,850]],{strokeWidth:3.4});arrow([[750,710],[750,770],[750,1010]],{strokeWidth:3.4});arrow([[980,710],[1120,770],[1215,900]],{strokeWidth:3.4});
hmGrinder(120,980,300,260);text('hash',270,1135,64);
arrow([[270,1250],[270,1290],[270,1335]],{strokeWidth:3.4});hmStrip(270,1395,330,'84d89877',56);
hmCard(750,1130,430,{tape:true});text('mask',750,1290,64);
hmBox(1055,1000,330,240,1.15);text('encrypt',1220,1200,60);
hmKey(1215,1390,0.8);
person(750,1880,{s:0.56,look:0,mood:'unsure',pose:'think'});
signature();
