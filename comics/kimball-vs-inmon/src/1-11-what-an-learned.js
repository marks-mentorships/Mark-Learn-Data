// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: Inmon builds one central warehouse first and marts from it, Kimball builds one star per process, and shared (conformed) dimensions keep the stars together.
text('what an learned',W/2,230,90);
const it=[['1','both plans want one answer','for the whole company.'],['2','many sources and time: the middle first.','a small team in a hurry: stars first.'],['3','stars need shared tables.','without them, they are islands.']];
it.forEach(([n,a,b],i)=>{const y=400+i*190;ell(150,y+20,90,90,{strokeWidth:3.2});text(n,150,y+38,52);text(a,230,y,52,'start');text(b,230,y+68,52,'start');});
highlight(130,1003,400,62);
text('in one breath:',150,1050,52,'start');
lines(['Inmon builds one warehouse first and makes marts','from it, while Kimball builds star after star and','ties them together with shared dimensions.'],150,1135,48,68);
const gy=1870,s=0.62,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});person(1240,gy,{s,mood:'happy',look:-1});
cBubble('so nobody\nis wrong?',890,1455,{to:[1180,head+40],size:48,maxW:340});
cBubble('no. they start\nin different places.',750,1755,{to:[365,head+90],size:46,maxW:800});
cLabel('an',300-85*s,gy-250*s,{side:'left'});cLabel('tuan',1240+80*s,gy-250*s);
signature();
