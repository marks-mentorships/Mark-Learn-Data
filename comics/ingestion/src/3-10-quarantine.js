// size: 1500x2000
// out: comics/ingestion/images/3-10-quarantine.png
// kit: tools/comic-kit.js
// Reader gets: rows that break a rule go to a separate place with a reason, while the good rows still load.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('20 new bookings stand at the gate. an checks each one.',150,{size:62});
// queue
[0,1,2,3].forEach(i=>rect(80+i*22,520+i*22,170,210,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));
text('20 rows',200,838,46);
arrow([[350,660],[470,660]]);
// gate
line(520,450,520,800,{strokeWidth:5});line(940,450,940,800,{strokeWidth:5});
rect(470,330,520,150,{fill:'#fff',fillStyle:'solid'});lines(['amount is a number?','listing_id is filled?'],730,392,42,60,'middle');
[580,650,720].forEach(y=>line(530,y,930,y,{stroke:GREY,strokeWidth:2.4}));
arrow([[970,610],[1085,610]]);
rect(1100,500,320,220);line(1100,570,1420,570,{strokeWidth:2.4});[620,670].forEach(y=>line(1130,y,1390,y,{stroke:GREY,strokeWidth:2}));
text('17 good rows',1260,550,40);
arrow([[800,740],[802,800],[800,868]]);
// quarantine fence
text('quarantine',560,838,48);
rect(100,875,1300,255,{strokeWidth:4});for(let x=140;x<1400;x+=60)line(x,860,x,890,{strokeWidth:3});
[['577',"amount is not a number: 'n/a'"],['583','listing_id is empty'],['588',"amount is not a number: 'n/a'"]].forEach(([id,why],i)=>{
  const y=900+i*75;rect(150,y,140,62,{strokeWidth:2.4});text(id,220,y+45,42);text(why,330,y+45,42,'start');});
highlight(400-w3('20 = 17 + 3',60)/2-15,1150,w3('20 = 17 + 3',60)+30,76);
text('20 = 17 + 3',400,1210,60);
lines(['575 sent "2250000" in quotes.','that one is safe to repair.'],640,1185,38,48,'start',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(720,gy,{s,pose:'point',to:[850,1500],mood:'neutral',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cLabel('an',670,1760,{side:'left'});cLabel('tuan',1265,1760);
cBubble('0 is a real number. it would be a lie.',370,1445,{to:[690,head+10],size:44,maxW:420});
cBubble('why not write 0 for n/a?',1130,1382,{to:[1215,head-6],size:44,maxW:400});
signature();
});
