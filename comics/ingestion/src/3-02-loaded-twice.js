// size: 1500x2000
// out: comics/ingestion/images/3-02-loaded-twice.png
// kit: tools/comic-kit.js
// Reader gets: a load that only adds rows doubles the numbers when it runs twice, and no error tells you.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('the payments of 11 january were loaded twice. nothing failed.',150,{size:62});
highlight(1170-w3('88 rows',60)/2-20,500,w3('88 rows',60)+40,76);
[[90,'run 1','44 rows','sum 77660000'],[930,'run 2','88 rows','sum 155320000']].forEach(([x,run,n,sum])=>{
  text(run,x+240,360,48,'middle',GREY);rect(x,390,480,300);line(x,470,x+480,470,{strokeWidth:2.4});
  text('raw_payments',x+240,445,44);text(n,x+240,560,60);text(sum,x+240,645,46);});
arrow([[595,540],[750,525],[905,540]]);text('same file again',750,600,42);
const cy=frame(270,750,960,190,'terminal');text('errors: none',310,cy+78,44,'start',GREY);
rect(120,965,1260,110,{strokeWidth:2.6});text('idempotent: run it twice, get the same table as once',W/2,1035,44);
const gy=1880,s=0.55,head=gy-790*s,by=1260;
person(320,gy+20,{s,pose:'wave',mood:'happy',look:1});
person(1180,gy+20,{s,mood:'unsure',look:-1});
cLabel('bao',265,1700,{side:'left'});cLabel('an',1235,1700);
cBubble('revenue doubled! best day ever!',460,by,{to:[345,head+14],size:46,maxW:420});
cBubble('it\u2019s the same day. twice.',1080,by,{to:[1175,head+14],size:46,maxW:420});
signature();
});
