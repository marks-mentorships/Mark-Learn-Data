// size: 1500x2000
// out: comics/python/images/2-02-functions.png
// kit: tools/comic-kit.js
// Reader gets: a function is one name for a piece of work: values go in, a result comes out, and you write it only once.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('an has copied the same sum into five scripts. time to give it a name.',140,{size:62,maxW:1250});
frame(60,300,1380,500,'editor');
highlight(174,497,128,50);
code(`def stay_cost(price, nights, cleaning_fee=150_000):
    """Price of one stay in VND."""
    return price * nights + cleaning_fee


print(stay_cost(1_650_000, 3))
print(stay_cost(1_650_000, 3, cleaning_fee=0))`,100,430,40,52);
frame(1040,595,380,185,'terminal');
lines(['5100000','4950000'],1080,707,40,48);
rect(560,930,380,190,{strokeWidth:4});text('stay_cost',750,1040,56);
text('price 1_650_000',60,955,40,'start');arrow([[408,950],[470,955],[548,975]]);
text('nights 3',210,1075,40,'start');arrow([[390,1065],[470,1060],[548,1055]]);
[0,1,2,3].forEach(i=>line(750,850+i*20,750,862+i*20));add(rc.polygon([[750,928],[738,906],[762,906]],O({fill:INK,fillStyle:'solid'})));
text('cleaning_fee',780,865,40,'start');text('150_000 if you say nothing',780,910,38,'start',GREY);
arrow([[955,1025],[1080,1018],[1200,1025]],{stroke:BLUE,strokeWidth:3.8});text('return',1225,1040,44,'start');
const gy=1900,s=0.43,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});person(1240,gy,{s,mood:'happy',look:-1});
cBubble('the fee changes? i fix one line, not five.',370,1270,{to:[265,head-4],size:46,maxW:440});
cBubble('and nothing runs until you call it.',1120,1270,{to:[1235,head-4],size:46,maxW:440});
cLabel('an',300,1810);cLabel('tuan',1200,1810,{side:'left'});
signature();
