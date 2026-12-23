// size: 1500x2000
// out: comics/python/images/2-06-import-and-main.png
// kit: tools/comic-kit.js
// Reader gets: any Python file can lend its functions to another file, and the main guard keeps its own run code from running then.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('a file of functions can be used by another file.',140,{size:60,maxW:1500});
frame(60,210,820,270,'editor','price_tools.py');
code(`def format_vnd(amount_vnd):
    ...
def to_usd(amount_vnd, rate=25_400):
    ...`,100,325,38,48);
frame(60,490,1380,470,'editor','price_report.py');
highlight(92,855,590,48);
code(`from price_tools import format_vnd, to_usd


def price_line(booking_id, amount_vnd):
    vnd, usd = format_vnd(amount_vnd), to_usd(amount_vnd)
    return f"{booking_id}: {vnd} ({usd} USD)"


if __name__ == "__main__":
    print(price_line("B0001", 4_950_000))`,100,605,38,48);
arrow([[890,390],[1020,460],[1030,555],[945,597]],{stroke:BLUE,strokeWidth:3.8});
curve([[955,860],[985,870],[985,942],[955,952]],{stroke:GREY});
lines(['only when you start','this file. not when','another file imports it'],1010,858,38,42,'start',GREY);
frame(60,975,900,165,'terminal');
lines(['$ python price_report.py','B0001: 4,950,000 VND (194.88 USD)'],100,1081,38,42);
const gy=1900,s=0.43,head=gy-790*s;
person(230,gy,{s,look:1});person(1270,gy,{s,mood:'happy',look:-1});
cBubble('so the test can import it, and nothing prints?',390,1305,{to:[240,head-4],size:44,maxW:460});
cBubble('right. functions outside the guard, action inside.',1100,1305,{to:[1262,head-4],size:44,maxW:460});
cLabel('an',270,1810);cLabel('tuan',1230,1810,{side:'left'});
signature();
