// size: 1500x2000
// out: comics/ingestion/images/3-07-missing-bookings.png
// kit: tools/comic-kit.js
// Reader gets: a deleted row leaves no change to fetch, so compare the lists of ids and mark what is gone.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('booking 77 is gone from the app. nothing told the warehouse.',150,{size:62});
text('ours',450,370,48);text('in the API now',1050,370,48);
[['76','76'],['77',''],['78','78'],['...','...'],['305',''],['...','...'],['460','']].forEach(([a,b],i)=>{
  const y=440+i*60;text(a,450,y,46);if(b){text(b,1050,y,46);if(a!='...')line(520,y-16,980,y-16,{strokeWidth:2.6});}});
ell(450,484,150,66,{stroke:BLUE,strokeWidth:3.6});
text('bookings',260,870,40,'start',GREY);
const pre='77 | paid | ',tw=w3(pre+'is_deleted true',46),x0=W/2-tw/2;
highlight(x0+w3(pre,46)-10,907,w3('is_deleted true',46)+20,62);
rect(260,890,980,95);text(pre+'is_deleted true',x0,955,46,'start');
text('mark it, do not remove it',W/2,1030,40,'middle',GREY);
rect(160,1060,1180,95,{strokeWidth:3.2});text('the API\u2019s list is empty? that is a broken extract. stop.',W/2,1122,42);
const gy=1900,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
person(1170,gy,{s,mood:'happy',look:-1});
cLabel('an',280,1740,{side:'left'});cLabel('tuan',1220,1740);
cBubble('a deleted row can\u2019t say it changed.',390,1300,{to:[332,head-4],size:46,maxW:480});
cBubble('so ask me for every id, and compare.',1110,1300,{to:[1168,head-4],size:46,maxW:480});
signature();
});
