// size: 1500x2000
// out: comics/etl-vs-elt/images/1-05-who-can-answer.png
// kit: tools/comic-kit.js
// Reader gets: ELT changes one line and runs it again over the raw rows. The ETL path dropped those rows and must go back to the source, if it still has them.
const yes=(x,y)=>{line(x-18,y,x-5,y+15,{strokeWidth:4.5});line(x-5,y+15,x+22,y-21,{strokeWidth:4.5});};
cCaption('the same new line runs on both tables. only one gives the new number.',130,{size:60,maxW:1200});
rect(50,280,1400,120,{strokeWidth:3.2});
text("WHERE state IN ('checked_out', 'confirmed', 'checked_in')",W/2,355,45);
arrow([[380,408],[374,440],[380,480]],{strokeWidth:3.4});arrow([[1120,408],[1126,440],[1120,480]],{strokeWidth:3.4});
[[50,'raw_bookings','400 rows'],[790,'finished_stays','310 rows']].forEach(([x,n,c],k)=>{
  text(n,x+5,540,50,'start');text(c,x+655,540,42,'end',GREY);
  rect(x,565,660,470,{strokeWidth:3});line(x,640,x+660,640,{strokeWidth:2.4});
  text('id',x+96,620,40,'end',GREY);text('state',x+117,620,40,'start',GREY);text('amount_vnd',x+582,620,40,'end',GREY);
  [[365,'checked_in','2,800,000',1],[366,'cancelled','900,000',0],[367,'checked_out','2,800,000',1],[368,'confirmed','4,200,000',1]].forEach(([i,s,a,on],j)=>{
    const y=706+j*82;
    if(k&&j!==2){rect(x+30,y-50,600,66,{strokeLineDash:[12,12],stroke:GREY,strokeWidth:2.2,roughness:0.7});return;}
    const col=on?INK:GREY;text(i,x+96,y,40,'end',col);text(s,x+117,y,40,'start',col);text(a,x+582,y,40,'end',col);if(on)yes(x+615,y-14);});
  text('...',x+330,1012,42,'middle',GREY);});
highlight(140,1072,480,96);
text('1,102,400,000',380,1144,72);text('993,750,000',1120,1144,72);
text('ELT: the new number',380,1210,44);text('ETL: the old number again',1120,1210,44);
text('33 rows left outside now count.',1120,1272,42,'middle',GREY);text('does the app still have them?',1120,1326,42,'middle',GREY);
const gy=1880,s=0.56,head=gy-790*s;
person(170,gy,{s,look:1,mood:'happy'});person(1330,gy,{s,look:-1,mood:'unsure'});
cBubble('one line.\none new run.',480,1370,{to:[190,head-2],size:46,maxW:360});
cBubble('i must ask the app\nagain. next time i keep\nthe raw files.',800,1670,{to:[1268,head+90],size:46,maxW:700});
cLabel('an',215,gy-190*s);cLabel('tuan',1290,gy-120*s,{side:'left'});
signature();
