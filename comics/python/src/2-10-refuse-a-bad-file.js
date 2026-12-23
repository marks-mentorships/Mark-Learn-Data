// size: 1500x2000
// out: comics/python/images/2-10-refuse-a-bad-file.png
// kit: tools/comic-kit.js
// Reader gets: when a whole file is wrong, raise an error with a clear message and stop, instead of making wrong numbers.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('one morning a column is missing. a bad row can wait in a tray. a bad file cannot.',130,{size:60,maxW:1400});
text('broken.csv',60,310,42,'start');
rect(50,330,920,200);text('booking_id,check_in,nights',90,400,40,'start');
for(let y=345;y<515;y+=36){line(660,y,660,y+18,{strokeWidth:2,stroke:GREY});line(940,y,940,y+18,{strokeWidth:2,stroke:GREY});}
text('amount_vnd?',800,400,40,'middle',GREY);
arrow([[990,430],[1100,425],[1225,430]]);
rect(1240,370,210,120);text('report',1345,445,46);
line(1105,365,1105,495,{stroke:BLUE,strokeWidth:11});line(1075,365,1135,365,{stroke:BLUE,strokeWidth:7});line(1075,495,1135,495,{stroke:BLUE,strokeWidth:7});
frame(60,580,1380,360,'editor');
code(`missing = [c for c in required if c not in columns]
if missing:
    names = ", ".join(missing)
    raise ValueError(f"missing columns: {names}")`,100,710,40,56);
text('required: the columns this script needs',60,995,38,'start',GREY);
text('columns: the columns in the file',60,1045,38,'start',GREY);
highlight(342,1105,604,58);
rect(60,1080,920,110);text('ValueError: missing columns: amount_vnd',100,1150,44,'start');
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'point',to:[400,1500],look:1});person(1240,gy,{s,mood:'happy',look:-1});
cBubble('no amounts, no report. it tells me why.',640,1345,{to:[305,head+15],size:44,maxW:380});
cBubble('a script that stops beats a wrong number.',1220,1270,{to:[1235,head-4],size:44,maxW:400});
cLabel('an',310,1760);cLabel('tuan',1200,1760,{side:'left'});
signature();
