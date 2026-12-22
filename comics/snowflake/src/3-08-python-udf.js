// size: 1500x2000
// out: comics/snowflake/images/3-08-python-udf.png
// kit: tools/comic-kit.js
// Reader gets: a python function can live in snowflake and be called from SQL like a built-in one, once per row, next to the data.
cCaption('tuan likes python. now a python function runs inside the warehouse.',150,{size:62});
frame(60,300,800,540,'editor','WORK.ORDER_SIZE');
highlight(196,658,284,52);
lines(['def size(amount):','    if amount is None:','        return None','    if amount < 1000:',"        return 'small'",'    if amount < 3000:',"        return 'medium'","    return 'large'"],90,430,40,54);
// bars, to scale
[['small',39],['medium',71],['large',3]].forEach(([n,v],i)=>{const x=930+i*180,h=v*5;
  rect(x,780-h,110,h,{fill:'#ddd',fillStyle:'solid'});text(String(v),x+55,780-h-22,46);text(n,x+55,830,40);});
ell(1345,743,80,70,{stroke:BLUE,strokeWidth:4});
line(900,782,1430,782);
text('amounts are in cents',1165,890,40,'middle',GREY);
rect(60,920,1380,100);text('SELECT WORK.ORDER_SIZE(AMOUNT) FROM RAW.RAW_PAYMENTS;',W/2,983,40);
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('only three large ones?',390,1225,{to:[330,head],size:44,maxW:420});
cBubble('all exactly 3000. with <= 3000 there would be none.',1050,1225,{to:[1145,head],size:44,maxW:520});
signature();
