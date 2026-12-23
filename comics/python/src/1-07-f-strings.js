// size: 1500x2000
// out: comics/python/images/1-07-f-strings.png
// kit: tools/comic-kit.js
// Reader gets: an f-string puts values into a sentence, and the part after the colon sets how a number looks.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('linh does not want a number. she wants a line she can read.',150,{size:64,maxW:1150});
frame(100,300,1300,610,'editor');
pyl(['city = "Hoi An"','nights = 3','amount = 4_950_000','print(f"{city}: {nights} nights, {amount:,} VND")','','city_vnd = 324_400_000','total_vnd = 1_427_240_000','print(f"{city} earns {city_vnd / total_vnd:.1%}")'],145,425,42,57);
text('fill in the braces',190,660,38,'start',GREY);line(265,628,266,604,{stroke:GREY,strokeWidth:2});
text('commas',780,660,38,'start',GREY);line(840,628,850,606,{stroke:GREY,strokeWidth:2});
text('percent, one decimal',560,890,38,'start',GREY);line(925,860,962,838,{stroke:GREY,strokeWidth:2});
rect(100,935,1300,210,{strokeWidth:3.4});
highlight(606,968,434,66);
text('Hoi An: 3 nights, 4,950,000 VND',180,1018,58,'start');text('Hoi An earns 22.7%',180,1107,58,'start');
text('share of all confirmed revenue',750,1195,38,'middle',GREY);
arrow([[850,558],[960,525],[1220,600],[1230,830],[1090,920],[1000,965]],{stroke:BLUE,strokeWidth:3.4});
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('linh',340,gy+75,48);text('an',1130,gy+75,48);
cBubble('now i can read it without counting zeros.',380,1325,{to:[345,head],size:44,maxW:560});
cBubble('the f before the quotes does that.',1100,1340,{to:[1125,head],size:46,maxW:420});
signature();
