// size: 1500x2000
// out: comics/ingestion/images/3-09-two-names-one-column.png
// kit: tools/comic-kit.js
// Reader gets: keep the old and the new field in the raw table, and join them into one column for everyone else.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('an does not fight the change. the raw table makes room for it.',150,{size:62});
const cy=frame(90,320,1320,170,'editor');text('ALTER TABLE raw_bookings ADD COLUMN "night_count" BIGINT',W/2,cy+65,40);
const tbl=(x,y,xs,w,rows)=>{rect(x,y,w,75*rows.length);line(x,y+75,x+w,y+75,{strokeWidth:2.4});
  rows.forEach((r,i)=>r.forEach((v,j)=>text(v,xs[j],y+i*75+52,42,'middle',i?INK:GREY)));};
text('raw_bookings',W/2,570,44);
tbl(360,595,[470,710,970],780,[['id','nights','night_count'],['570','4','NULL'],['571','NULL','5']]);
const ex='coalesce(night_count, nights)',full=ex+' AS nights',fx=W/2-w3(full,44)/2;
highlight(fx-10,920,w3(ex,44)+20,62);
arrow([[750,830],[752,905]]);
text(full,fx,968,44,'start');
text('coalesce: the first value that is not NULL',W/2,1035,38,'middle',GREY);
arrow([[750,1060],[752,1135]]);
text('stg_bookings',W/2,1190,44);
tbl(500,1215,[620,880],500,[['id','nights'],['570','4'],['571','5']]);
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});
cLabel('an',210,1760,{side:'left'});
cBubble('two names at the source. one name for everybody here.',920,1650,{to:[320,1575],size:46,maxW:560});
signature();
});
