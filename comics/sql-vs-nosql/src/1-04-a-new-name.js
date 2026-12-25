// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-04-a-new-name.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: a new name for home 2 is one changed row in SQL. in a document store it is 28 changed documents, if the name was copied into each booking (denormalized).
cCaption('what if Lake View Studio gets a new name?',150,{size:60,maxW:1400});
const t=tab(60,330,'listings',[['id',110,'end'],['title',470],['room_type',310]],[['2','','entire home']],{size:48,hh:72,rh:170,ns:46});
text('Lake View Loft',188,477,48,'start');
// the old name sits under the new one
text('Lake View Studio',188,540,40,'start',GREY);line(183,530,512,523,{strokeWidth:4});
text('1 row',1190,470,96);text('changes',1190,540,46);
text('28 documents',60,690,84,'start');text('change. each booking copied the name.',640,690,42,'start');
const ids=[2,3,5,14,23,25,44,89,91,104,128,193,229,233,243,280,284,289,294,317,332,334,342,351,368,376,382,387];
highlight(72+6*137,735,137-6,150);
ids.forEach((d,i)=>{const x=76+(i%10)*137,y=740+Math.floor(i/10)*168;const f=26;
  add(rc.linearPath([[x,y],[x+112-f,y],[x+112,y+f],[x+112,y+138],[x,y+138],[x,y]],O({strokeWidth:2.8,roughness:1})));
  add(rc.linearPath([[x+112-f,y],[x+112-f,y+f],[x+112,y+f]],O({strokeWidth:2.2,roughness:1})));
  text(String(d),x+50,y+66,42);curve([[x+16,y+100],[x+36,y+90],[x+54,y+104],[x+76,y+90],[x+96,y+100]],{strokeWidth:2.4,stroke:GREY});line(x+10,y+106,x+102,y+88,{strokeWidth:3.4});});
const gy=1850,s=0.55,head=gy-790*s;
person(200,gy,{s,mood:'unsure',look:1});
person(1300,gy,{s,mood:'happy',look:-1});
cBubble('i can keep only\nthe home id. but then\ni need a join too.',700,1420,{to:[262,head+75],size:44,maxW:520});
cBubble('some copies must stay:\na booking keeps\nthe price of that day.',765,1745,{to:[1238,head+95],size:44,maxW:520});
cLabel('tuan',200+65*s,gy-150*s);cLabel('an',1300-65*s,gy-150*s,{side:'left'});
signature();
