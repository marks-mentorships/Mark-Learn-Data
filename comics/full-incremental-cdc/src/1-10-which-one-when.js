// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: take a full load for a small table, an incremental load for a big table with a good updated_at and no deletes, and CDC when a big table has deletes, or you need every step or fresh data.
// a printed photo: white border, wider at the bottom. Returns the picture area.
const photo=(x,y,w,h,m=w*0.05)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});rect(x+m,y+m,w-2*m,h-m*3.6,{strokeWidth:2.4});return {x:x+m,y:y+m,w:w-2*m,h:h-m*3.6};};
// a short list on torn paper
const slip=(x,y,w,h)=>{const n=Math.round(w/40),p=[[x,y],[x+w,y],[x+w,y+h]];for(let i=1;i<n;i++)p.push([x+w-i*w/n,y+h-(i%2?22:0)]);p.push([x,y+h]);
  add(rc.polygon(p,O({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:0.9})));};
// the diary: a notebook with rings on the left
const diary=(x,y,w,h,n=Math.round(h/70))=>{rect(x+9,y+9,w,h,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  for(let i=0;i<n;i++)ell(x,y+(i+0.5)*h/n,Math.min(44,h/n*0.8),Math.min(20,h/n*0.4),{strokeWidth:2.8});};
cCaption('start with the simple one. choose again for each table.',130,{size:60,maxW:1100});
const card=(y,name,why)=>{rect(60,y,1380,350,{strokeWidth:3.2});text(name,570,y+80,62,'start');text('take this when',570,y+138,42,'start',GREY);lines(why,570,y+200,46,58);};
highlight(552,302,262,78);
card(280,'full load',['the table is small. it is simple,','and the copy is right every time.']);text('start here',1405,356,44,'end');
card(660,'incremental',['the table is big, updated_at is','always set, and rows are never','deleted, or only marked as deleted.']);
card(1040,'CDC',['a big table has deletes, or you need','every step, or a copy minutes old.','and someone watches the log.']);
const p=photo(150,305,300,300,16);for(let i=0;i<20;i++)line(p.x+18,p.y+20+i*9.2,p.x+p.w-18,p.y+20+i*9.2,{strokeWidth:1.7,stroke:GREY,roughness:0.7});
slip(170,715,260,240);text('44',210,805,60,'start');text('45',210,885,60,'start');[785,865].forEach(y=>line(315,y,405,y,{strokeWidth:2,stroke:GREY}));
diary(130,1085,350,260,5);['+ 45','44','44','- 43'].forEach((t,i)=>{text(t,195,1137+i*58,44,'start');line(318,1127+i*58,445,1127+i*58,{strokeWidth:2,stroke:GREY});});
const gy=1880,s=0.56,head=gy-790*s;
person(260,gy,{s,look:1,mood:'happy'});
cBubble('small tables by photo,\none busy table by diary.\nthat is fine.',820,1620,{to:[314,head+75],size:50,maxW:700});
cLabel('an',310,gy-90);
signature();
