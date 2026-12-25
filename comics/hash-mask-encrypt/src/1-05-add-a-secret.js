// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-05-add-a-secret.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a keyed hash (HMAC) mixes a secret into the machine. Without the secret nobody can repeat it. Use one secret for all tables, or they no longer match, and keep it outside the warehouse.
cCaption('so tuan puts a secret into the machine.\nnow a guess needs the secret too.',130,{size:60});
const cw={curveFitting:1,roughness:1};
rect(60,420,370,250,{strokeWidth:3.4});rect(76,436,338,218,{strokeWidth:2});rect(130,475,230,90,{strokeWidth:3});[165,205,245,285,325].forEach(x=>ell(x,520,20,20,{fill:INK,fillStyle:'solid'}));text('one secret',245,625,46);text('a safe place',245,400,44);
arrow([[435,560],[500,620],[520,720]],{strokeWidth:3.2});
hmCard(720,375,370);text('a made-up number',720,296,40,'middle',GREY);arrow([[720,445],[720,460],[720,505]],{strokeWidth:3.2});
hmGrinder(540,640,360,250);text('HMAC',720,760,66);text('hash + secret',720,830,44);
arrow([[720,900],[720,930],[720,965]],{strokeWidth:3.2});hmStrip(720,1025,330,'0259d17b',56);
arrow([[895,1025],[935,1000],[985,950]],{strokeWidth:3.2});
cyl(1000,380,440,740,cw);text('the warehouse',1220,535,46);text('our report database',1220,582,38);
[['users',640],['call list',850]].forEach(([n,y])=>{text(n,1055,y,42,'start');rect(1045,y+16,350,100,{strokeWidth:3});text('0259d17b',1220,y+84,54);});
line(1220,760,1220,862,{strokeWidth:3});hmTick(1300,795,0.9);
// what the secret does to a guess, and to a match
rect(60,1190,670,210,{strokeWidth:3.2});text('10 million guesses, no secret',395,1262,44);highlight(275,1290,240,80);text('0 found',395,1350,58);
rect(770,1190,670,210,{strokeWidth:3.2});text('one secret per table: no match',1105,1262,41);text('0259d17b',940,1350,50);text('b30e0311',1270,1350,50);line(1080,1326,1130,1326,{strokeWidth:4});line(1080,1344,1130,1344,{strokeWidth:4});line(1125,1300,1087,1370,{strokeWidth:4});
const gy=1880,s=0.5,head=gy-790*s;
person(220,gy,{s,look:1,mood:'happy'});cLabel('tuan',220+75*s,gy-150*s);
cBubble('i keep the secret\noutside the warehouse.\nwhoever finds it\ncan guess again.',870,1650,{to:[270,head+60],size:50,maxW:760});
signature();
