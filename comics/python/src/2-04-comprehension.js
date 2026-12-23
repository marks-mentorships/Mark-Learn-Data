// size: 1500x2000
// out: comics/python/images/2-04-comprehension.png
// kit: tools/comic-kit.js
// Reader gets: a list comprehension is SELECT, FROM and WHERE in one line of Python.
cCaption('an looks at one line of python and sees an old friend.',150,{size:62,maxW:1100});
// the three parts are drawn separately so each can be underlined
const parts=[['[',72,0],['b["booking_id"]',90,320],['for b in bookings',450,370],['if b["nights"] > 3',870,390],[']',1262,0]];
const sql=[[255,'SELECT booking_id'],[680,'FROM bookings'],[1130,'WHERE nights > 3']];
parts.forEach(([s,x,w])=>{const t=text(s,x,430,48,'start');if(w)t.setAttribute('textLength',w);});
parts.filter(p=>p[2]).forEach(([s,x,w],i)=>{line(x,455,x+w,455);
  arrow([[x+w/2,470],[(x+w/2+sql[i][0])/2,540],[sql[i][0],610]]);text(sql[i][1],sql[i][0],670,46);});
text('bookings',180,790,44,'start');
rect(180,810,480,360);line(180,882,660,882,{strokeWidth:2.4});line(450,810,450,1170,{strokeWidth:1.8,stroke:GREY});
[['booking_id','nights'],['B0001','3'],['B0002','10'],['B0005','1'],['B0006','10']].forEach(([a,b],i)=>{
  const y=860+i*72;text(a,315,y,42,'middle',i?INK:GREY);text(b,555,y,42,'middle',i?INK:GREY);});
arrow([[690,990],[750,980],[810,990]]);
highlight(880,955,400,80);rect(840,920,480,150);text("['B0002', 'B0006']",1080,1012,46);
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('it is just SELECT, FROM, WHERE. in a different order.',880,1380,{to:[400,head+20],size:48,maxW:560});
cLabel('an',375,1730);
signature();
