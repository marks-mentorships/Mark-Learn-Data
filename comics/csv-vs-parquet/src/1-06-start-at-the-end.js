// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-06-start-at-the-end.png
// kit: tools/comic-kit.js
// Reader gets: a reader opens the footer first. It holds the schema (names and types), the place of each column chunk, and often its smallest and largest value.
cCaption('how does a reader find a drawer? it opens the end of the file first.',150,{size:64,maxW:1200});
// the file: one row group, four of its twelve column chunks, the footer at the end
const x=60,y=320,w=520,hh=510,cw=w/4;
rect(x,y,w,hh+115,{strokeWidth:5});line(x,y+hh,x+w,y+hh,{strokeWidth:5});
['id','created_at','state','amount_vnd'].forEach((n,j)=>{if(j)line(x+j*cw,y,x+j*cw,y+hh,{strokeWidth:3});
  const cx=x+(j+0.5)*cw,t=text(n,cx+16,y+262,48);t.setAttribute('transform','rotate(-90 '+(cx+16)+' '+(y+262)+')');ell(cx,y+hh-42,36,24,{strokeWidth:2.8});});
text('footer',x+w/2+25,y+hh+76,60);
[['1',x+65,y+hh+58],['2',x+3.5*cw,y+58]].forEach(([n,a,b])=>{ell(a,b,76,76,{strokeWidth:3.2});text(n,a,b+18,50);});
// zoom from the footer to the card, which shows it at full width
const Y=1050;
line(x,y+hh+120,x,Y-6,{strokeWidth:2.4,stroke:GREY});line(x+w+6,y+hh+118,1440,Y-8,{strokeWidth:2.4,stroke:GREY});
highlight(74,Y+348,1352,74);
rect(60,Y,1380,440,{strokeWidth:4});line(60,Y+86,1440,Y+86,{strokeWidth:2.6});
const col=[[90,'start'],[345,'start'],[800,'end'],[1090,'end'],[1405,'end']];
[['column','type','smallest','largest','starts at byte'],['id','int64','1','400','4'],['created_at','timestamp','2019-11-05','2020-06-29','3178'],['state','text','cancelled','pending','8027'],['amount_vnd','int64','350,000','11,700,000','8250']]
 .forEach((r,i)=>r.forEach((v,j)=>text(v,col[j][0],i?Y+66+i*84:Y+58,42,col[j][1],i?INK:GREY)));
const gy=935,s=0.66,head=gy-790*s;
person(690,gy,{s,look:1,mood:'happy'});
cBubble('here is the schema:\nevery name and type.\nno guessing.',1140,560,{to:[752,head+75],size:46,maxW:700});
cLabel('an',750,gy-150*s);
[['1','read the footer. it says where each drawer starts.'],['2','amount_vnd starts at byte 8250. go there.']].forEach(([n,t],i)=>{ell(110,1592+i*100,76,76,{strokeWidth:3.2});text(n,110,1610+i*100,50);text(t,175,1610+i*100,50,'start');});
lines(['hoa\u2019s 400 bookings as Parquet: one row group, 4 of 12 columns drawn.','the smallest and largest values are optional.'],60,1810,38,54,'start',GREY);
signature();
