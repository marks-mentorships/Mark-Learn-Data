// size: 1500x2000
// out: comics/python/images/2-03-return-or-print.png
// kit: tools/comic-kit.js
// Reader gets: print only shows a value on the screen, while return hands it back so the next line can use it.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('both show the price. only one of them gives it to you.',150,{size:62,maxW:1150});
line(750,330,750,1170,{strokeWidth:2,stroke:GREY});
text('print',385,370,56);text('return',1115,370,56);
frame(40,400,690,400,'editor');frame(770,400,690,400,'editor');
code(`def show_cost(price, nights):
    print(price * nights)

result = show_cost(1_650_000, 3)
print(result)`,65,530,38,54);
code(`def get_cost(price, nights):
    return price * nights

result = get_cost(1_650_000, 3)
print(result)`,795,530,38,54);
frame(40,825,690,190,'terminal');frame(770,825,690,190,'terminal');
highlight(70,958,120,46);
lines(['4950000','None'],80,938,40,56);lines(['4950000'],810,938,40);
text('result: None',385,1075,40);rect(245,1095,280,90);
text('result',1115,1075,40);rect(975,1095,280,90);text('4950000',1115,1155,44);
text('None means no value, like NULL in SQL',W/2,1235,38,'middle',GREY);
const gy=1900,s=0.43,head=gy-790*s;
person(260,gy,{s,pose:'think',mood:'unsure',look:1});person(1240,gy,{s,look:-1});
cBubble('i saw the number. where did it go?',370,1363,{to:[265,head-4],size:44,maxW:430});
cBubble('to the screen. you never got it back.',1120,1363,{to:[1235,head-4],size:44,maxW:430});
cLabel('an',300,1810);cLabel('tuan',1200,1810,{side:'left'});
signature();
