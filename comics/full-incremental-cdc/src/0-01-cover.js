// size: 1500x2000
// out: comics/full-incremental-cdc/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: a full load is a photo of the table, an incremental load is a short list of newer rows, and CDC reads the diary of every change.
// a printed photo: white border, wider at the bottom. Returns the picture area.
const photo=(x,y,w,h,m=w*0.05)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});rect(x+m,y+m,w-2*m,h-m*3.6,{strokeWidth:2.4});return {x:x+m,y:y+m,w:w-2*m,h:h-m*3.6};};
// a short list on torn paper
const slip=(x,y,w,h)=>{const n=Math.round(w/40),p=[[x,y],[x+w,y],[x+w,y+h]];for(let i=1;i<n;i++)p.push([x+w-i*w/n,y+h-(i%2?22:0)]);p.push([x,y+h]);
  add(rc.polygon(p,O({fill:'#fff',fillStyle:'solid',strokeWidth:3.2,roughness:0.9})));};
// the diary: a notebook with rings on the left
const diary=(x,y,w,h,n=Math.round(h/70))=>{rect(x+9,y+9,w,h,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  for(let i=0;i<n;i++)ell(x,y+(i+0.5)*h/n,Math.min(44,h/n*0.8),Math.min(20,h/n*0.4),{strokeWidth:2.8});};
text('full load,',W/2,200,130);text('incremental, CDC',W/2,345,130);
text('one day, seen three ways',W/2,462,56);
// photo
const p=photo(110,580,560,650,30);
for(let i=0;i<42;i++)line(p.x+25,p.y+28+i*7.8,p.x+p.w-25,p.y+28+i*7.8,{strokeWidth:1.6,stroke:GREY,roughness:0.7});
[['44','checked_out'],['45','pending']].forEach(([a,b],i)=>{text(a,p.x+30,p.y+418+i*62,46,'start');text(b,p.x+130,p.y+418+i*62,46,'start');});
text('full load',390,1212,56);
// short list
slip(850,680,510,430);text('newer than last night:',885,755,42,'start',GREY);
[['44','checked_out'],['45','pending']].forEach(([a,b],i)=>{text(a,890,850+i*78,54,'start');text(b,990,850+i*78,54,'start');});
text('incremental',1105,1212,56);
// diary
diary(150,1290,1200,430,6);line(750,1312,750,1705,{strokeWidth:2,stroke:GREY});
highlight(945,1518,290,66);
[['17:47','45 is new',205,1430],['18:00','44 checked_in',205,1570],['21:00','44 checked_out',800,1430],['later','43 deleted',800,1570]].forEach(([t,s,x,y])=>{
  text(t,x,y,46,'start',GREY);text(s,x+155,y,46,'start');line(x,y+32,x+510,y+32,{strokeWidth:1.5,stroke:GREY});});
[205,800].forEach(x=>line(x,1665,x+510,1665,{strokeWidth:1.5,stroke:GREY}));
text('CDC',W/2,1805,56);
signature();
