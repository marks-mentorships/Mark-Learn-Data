// size: 1500x2000
// out: comics/airflow/images/1-10-top-level-code.png
// kit: tools/comic-kit.js
// Reader gets: Code outside a task runs every time Airflow reads the file, so slow calls belong inside tasks.
cCaption('tuan is not happy. one line in an\u2019s file calls the payments API all day long.',120,{size:60,maxW:1360});
const call='rates = requests.get("https://pay.example.com/rates")';
const tl=(x1,y1,x2,y2,x3,y3,w)=>{line(x1,y1,x2,y2,{strokeWidth:w});line(x2,y2,x3,y3,{strokeWidth:w});};
let ft=frame(40,250,1110,365,'editor');
highlight(65,ft+25,1060,58);
lines([call,'','@task','def transform():','    ...'],78,ft+65,38,48);
line(1270,265,1350,345,{strokeWidth:7});line(1350,265,1270,345,{strokeWidth:7});
for(let i=0;i<12;i++){const x=1215+(i%4)*60,y=400+Math.floor(i/4)*50;tl(x,y,x+12,y+14,x+38,y-18,3);}
lines(['runs on every','read, about','every 30','seconds'],1320,560,38,46,'middle');
ft=frame(40,740,1110,285,'editor');
lines(['@task','def transform():','    '+call,'    ...'],60,ft+50,38,44);
tl(1265,800,1295,835,1365,760,8);
lines(['runs once, when','the task runs'],1325,905,38,46,'middle');
const gy=1900,s=0.53,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1});person(1110,gy,{s,mood:'unsure',look:-1});
cBubble('airflow reads your file again and again. that line runs each time.',430,1240,{to:[340,head],size:46,maxW:560});
cBubble('so slow work goes inside the task.',1140,1240,{to:[1115,head],size:46,maxW:360});
cLabel('tuan',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
