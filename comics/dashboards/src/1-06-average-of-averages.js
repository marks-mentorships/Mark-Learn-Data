// size: 1500x2000
// out: comics/dashboards/images/1-06-average-of-averages.png
// kit: tools/comic-kit.js
// Reader gets: never average averages; add up the top and the bottom of a ratio, then divide once.
// tb: sketched table, one text() per cell; cols = [name, width, 'end' for numbers]
const tb=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al],i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const tx=al==='end'?cx+cw-18:cx+18,an=al==='end'?'end':'start';text(n,tx,y+rh*0.7,sz,an,GREY);
    rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,an));cx+=cw;});return y+h;};
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption("how much is an average booking worth? an\u2019s first try treats every city the same.",150,{size:60,maxW:1420});
tb(165,320,[['city',420],['paid bookings',300,'end'],['average booking value',450,'end']],[['Hanoi','2,639','452.38'],['Da Nang','2,009','468.99'],['Ho Chi Minh City','1,690','456.37'],['Hoi An','909','397.99'],['Da Lat','582','451.13'],['Hue','134','461.19']],40,68);
text('october to december 2025, US dollars',W/2,850,38,'middle',GREY);
rect(80,890,1340,200,{strokeWidth:2.8});
text('avg(revenue / paid_bookings)',130,975,46,'start');text('= 448.01',920,975,52,'start');nope(1340,960);
text('Hue, with 134 bookings, weighs as much as Hanoi, with 2,639',130,1055,38,'start',GREY);
highlight(955,1145,185,70);
rect(80,1120,1340,200,{strokeWidth:2.8});
text('sum(revenue) / sum(paid_bookings)',130,1200,44,'start');text('= 451.27',920,1200,52,'start');tick(1335,1190);
text('add first, divide at the end',130,1280,38,'start',GREY);
text('can the bottom be 0? divide by nullif(y, 0)',1420,1375,38,'end',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'unsure',look:1});
cBubble('small cities were shouting as loud as big ones.',870,1590,{to:[250,head],size:48,maxW:600});
cLabel('an',260,1760);
signature();
