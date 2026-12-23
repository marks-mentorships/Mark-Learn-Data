// size: 1500x2000
// out: comics/ingestion/images/3-05-one-envelope.png
// kit: tools/comic-kit.js
// Reader gets: a transaction makes several steps count as one, so a crash in the middle undoes them all.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('a payment file is the whole truth about its day. so an replaces the day.',140,{size:60});
// big envelope
rect(60,340,890,660,{strokeWidth:3.6});line(60,340,505,260,{strokeWidth:3});line(505,260,950,340,{strokeWidth:3});
const cy=frame(110,380,790,590,'editor');
highlight(140,cy+432,w3('COMMIT;',42)+20,62);
text('BEGIN;',150,cy+70,42,'start');text('DELETE FROM raw_payments',150,cy+140,42,'start');text('WHERE paid_on = \'2020-01-11\';',150,cy+200,42,'start');
text('INSERT INTO raw_payments ...',150,cy+375,42,'start');text('COMMIT;',150,cy+475,42,'start');
// bolt
add(rc.polygon([[480,cy+220],[440,cy+285],[475,cy+282],[450,cy+340],[525,cy+260],[488,cy+263],[520,cy+220]],O({strokeWidth:2.8,roughness:0.8})));
arrow([[540,cy+275],[800,cy+285],[1020,cy+270]],{stroke:BLUE,strokeWidth:3.6});
text('ROLLBACK',1210,cy+285,54);lines(['everything is','back as it was'],1210,cy+355,42,52,'middle');
lines(['paid_on =','the day of the file'],1210,920,38,50,'middle',GREY);
// small envelope
rect(300,1030,720,200);line(300,1030,660,1090,{strokeWidth:2.4});line(660,1090,1020,1030,{strokeWidth:2.4});
rect(340,1115,240,90,{fill:'#fff',fillStyle:'solid'});text('the rows',460,1175,40);
rect(600,1115,400,90,{fill:'#fff',fillStyle:'solid'});text('the new watermark',800,1175,40);
text('these two belong together too',660,1285,40);
const gy=1870,s=0.5;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'neutral',look:-1});
cLabel('an',190,1730);cLabel('tuan',1315,1730,{side:'left'});
cBubble('then nothing happened. then i raise the error.',520,1500,{to:[180,1500],size:44,maxW:460});
cBubble('and if it dies after the delete?',1040,1420,{to:[1325,1500],size:44,maxW:400});
signature();
});
