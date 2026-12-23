// size: 1500x2000
// out: comics/python/images/2-09-good-rows-bad-rows.png
// kit: tools/comic-kit.js
// Reader gets: catch only the error you expect, keep the bad rows in their own list, and show how many there are.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('the raw file has 620 rows. some have no nights. an does not hide them.',130,{size:60,maxW:1200});
frame(60,260,1100,488,'editor');
code(`good, bad = [], []
for row in rows:
    try:
        nights = int(row["nights"])
    except ValueError:
        bad.append(row)
    else:
        good.append({**row, "nights": nights})
print("good:", len(good), "bad:", len(bad))`,100,366,38,44);
highlight(318,777,140,48);
rect(60,760,520,84);text('good: 605 bad: 15',100,818,42,'start');
text('this checks only the nights',980,818,38,'start',GREY);
// sieve
const sv=add(document.createElementNS('http://www.w3.org/2000/svg','g'));const n0=svg.children.length;
[0,1,2].forEach(i=>rect(640+i*75,975-i*6,55,30,{strokeWidth:2.2}));
curve([[540,1030],[750,1020],[960,1030]]);curve([[540,1030],[650,1120],[750,1135],[850,1120],[960,1030]]);
text('int(...)',750,1095,44);
arrow([[640,1125],[520,1150],[420,1185]]);arrow([[860,1125],[980,1130],[1070,1165]]);
line(130,1190,150,1290);line(150,1290,610,1290);line(610,1290,630,1190);text('good 605',380,1260,48);
rect(890,1180,450,70);text('B0288   nights: (empty)',1115,1228,38);
line(940,1260,955,1320);line(955,1320,1270,1320);line(1270,1320,1285,1260);text('bad 15',1112,1305,44);
[...svg.children].slice(n0).forEach(e=>sv.appendChild(e));sv.setAttribute('transform','translate(0,-165)');
const gy=1900,s=0.43,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1270,gy,{s,look:-1});
cBubble('fifteen rows have no nights. now i know which ones.',400,1325,{to:[240,head-4],size:44,maxW:470});
cBubble('good. rows that vanish quietly are the worst bug.',1100,1325,{to:[1262,head-4],size:44,maxW:450});
cLabel('an',270,1810);cLabel('tuan',1230,1810,{side:'left'});
signature();
