// size: 1500x2000
// out: comics/ingestion/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
text('chapter 3',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(160,388,w3('running twice must change nothing',50)+20,68);
['running twice must change nothing: merge by key','one transaction: all of it or none of it','look back a little for late rows','compare ids to find deleted rows','set bad rows aside, with a reason'].forEach((l,i)=>{
  const y=440+i*170;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(l,170,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cLabel('an',280,1720,{side:'left'});
cBubble('that is a lot of code to look after.',880,1420,{to:[345,head-6],size:48,maxW:440,think:true});
signature();
});
