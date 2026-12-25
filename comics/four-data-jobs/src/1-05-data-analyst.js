// size: 1500x2000
// out: comics/four-data-jobs/images/1-05-data-analyst.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: the data analyst answers a question with the clean table, and looks behind the number: June is low because most of its stays are not finished yet.
cCaption('linh sees one low bar.\nan looks at the rows behind it.',140,{size:64});
frame(60,310,1380,700);text('revenue in VND, by month of booking. today: 30 june',240,355,40,'start',GREY);
const base=930,k=2.25,dash={strokeWidth:3,strokeLineDash:[14,12],roughness:0.8};
line(100,base,1400,base,{strokeWidth:3.4});
highlight(1240,base-168.35*k,112,122.95*k);
[['nov',35.05],['dec',57.2],['jan',133.2],['feb',172],['mar',207.65],['apr',181.65],['may',161.6,12.15],['jun',45.4,122.95]].forEach(([m,v,u],i)=>{const x=120+i*160;
  rect(x,base-v*k,112,v*k,{strokeWidth:3.4,fill:'#999',fillStyle:'hachure',hachureGap:14,roughness:0.7,fillWeight:1.6});text(m,x+56,base+54,46);
  if(u)rect(x,base-(v+u)*k,112,u*k,dash);});
rect(440,base-9,112,9,{fill:INK,fillStyle:'solid',strokeWidth:2});
text('booking 44',290,560,44);text('is in here',290,612,44);arrow([[385,632],[414,790],[436,base-9]],{strokeWidth:3});
fTable(60,1050,[['month',170],['finished',290,'end'],['not finished yet',400,'end']],[['may','161,600,000','12,150,000'],['june','45,400,000','122,950,000']],{size:46,rh:74});
lines(['the dashed boxes:','confirmed, pending','or checked in'],955,1118,42,58,'start',GREY);
const s=0.5,gy=1740,head=gy-790*s,g2=1805,s2=0.6,h2=g2-790*s2;
person(160,gy,{s,mood:'unsure',look:1});person(1330,g2,{s:s2,mood:'happy',look:-1});
cBubble('june is a disaster!',478,1432,{to:[205,head+40],size:50,maxW:300});
cBubble('these stays are\nnot finished. most\nof these guests\narrive in july.',920,1645,{to:[1282,h2+60],size:48,maxW:470});
text('linh',160,1794,46);text('an, data analyst',1440,1862,46,'end');
fHands('an answer');
signature();
