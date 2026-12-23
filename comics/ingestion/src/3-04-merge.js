// size: 1500x2000
// out: comics/ingestion/images/3-04-merge.png
// kit: tools/comic-kit.js
// Reader gets: a merge compares rows by key: a known booking is updated, a new one is inserted, so a second run changes nothing.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('second way out: compare by id, then update or insert.',150,{size:62});
const card=(x,title,rows)=>{text(title,x+170,350,40);rect(x,380,340,190);rows.forEach((r,i)=>text(r,x+170,445+i*75,42));};
card(60,'new_bookings',['401 cancelled','502 pending']);
card(590,'bookings, before',['401 paid']);
card(1100,'bookings, after',['401 cancelled','502 pending']);
arrow([[375,420],[500,400],[668,427]],{stroke:BLUE,strokeWidth:3.4});
arrow([[945,475],[1085,475]]);
highlight(90,810,w3('ON t.id = s.id',38)+20,56);
const cy=frame(60,610,1010,490,'editor');
[['MERGE INTO bookings AS t',0],['USING new_bookings AS s',0],['ON t.id = s.id',0],['WHEN MATCHED AND s.updated_at >= t.updated_at',0],['THEN UPDATE ...',1],['WHEN NOT MATCHED',0],['THEN INSERT ...',1]]
  .forEach(([l,d],i)=>text(l,100+d*40,cy+58+i*56,38,'start'));
arrow([[1090,cy+152],[800,cy+157],[100+w3('ON t.id = s.id',38)+28,cy+158]],{strokeWidth:2.4});
text('same booking?',1100,cy+162,42,'start');
const ux=100+w3('WHEN MATCHED AND s.updated_at >= t.updated_at',38);
arrow([[1150,cy+270],[ux+12,cy+215]],{strokeWidth:2.4});
lines(['an old version','never wins'],1100,cy+315,42,52);
text('one row per id in the batch',W/2,1145,40,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy+20,{s,mood:'neutral',look:1});
person(1170,gy+20,{s,mood:'happy',look:-1});
cLabel('tuan',285,1760,{side:'left'});cLabel('an',1215,1760);
cBubble('run it again.',360,1360,{to:[332,head+14],size:48,maxW:400});
cBubble('same table. now twice is boring, and boring is good.',1000,1345,{to:[1160,head+14],size:46,maxW:640});
signature();
});
