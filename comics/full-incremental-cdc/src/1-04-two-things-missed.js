// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-04-two-things-missed.png
// kit: tools/comic-kit.js
// Reader gets: an incremental load misses deleted rows, because a row that is gone has no updated_at. It also misses the steps between two loads, and so does a full load.
const tick=(x,y)=>{curve([[x-30,y+2],[x-16,y+20],[x-8,y+26]],{strokeWidth:5});curve([[x-8,y+26],[x+10,y-6],[x+36,y-30]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
// the four changes of the day: did they reach the copy?
const score=(y,v)=>{text('did it reach the copy?',75,y-32,42,'start',GREY);rect(60,y,1380,190,{strokeWidth:3});
  ['45 is new','44 checked_in','44 checked_out','43 deleted'].forEach((l,i)=>{const x=60+345*i;if(i)line(x,y,x,y+190,{strokeWidth:1.6,stroke:GREY});
    text(l,x+172,y+62,38);(v[i]?tick:cross)(x+172,y+128);});};
cCaption('after the incremental load,\nthe copy has one row too many.',140,{size:64});
const tb=(x,name,n)=>{text(name,x+20,345,50,'start');text(n,x+640,345,50,'end');rect(x,370,660,480,{strokeWidth:3.2});
  text('id',x+30,430,42,'start',GREY);text('state',x+115,430,42,'start',GREY);text('amount_vnd',x+635,430,42,'end',GREY);line(x,452,x+660,452,{strokeWidth:2.4});
  for(let i=0;i<9;i++)line(x+30,475+i*11,x+630,475+i*11,{strokeWidth:1.6,stroke:GREY,roughness:0.7});};
const row=(x,y,a,b,c)=>{text(a,x+30,y,46,'start');text(b,x+115,y,46,'start');text(c,x+635,y,46,'end');};
highlight(785,594,640,72);
tb(60,'the app','44 rows');tb(780,'the copy','45 rows');
rect(85,595,610,70,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[12,10]});text('no row 43',390,645,42,'middle',GREY);
row(780,645,'43','checked_out','3,000,000');
[60,780].forEach(x=>{row(x,730,'44','checked_out','1,500,000');row(x,810,'45','pending','1,800,000');});
text('a row that is gone has no updated_at.',W/2,935,48);
score(1050,[1,0,1,0]);
arrow([[575,1330],[572,1295],[575,1255]],{strokeWidth:3});
lines(['a step between two nights.','a full load missed it too.'],95,1380,46,62);
const gy=1810,s=0.62,head=gy-790*s;
person(1290,gy,{s,mood:'unsure',look:-1});
cBubble('my report still counts 3,000,000 for a booking that is gone.',700,1650,{to:[1232,head+95],size:48,maxW:620});
text('linh',1290,gy+58,46);
signature();
