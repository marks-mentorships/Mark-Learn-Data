// size: 1500x2000
// out: comics/python/images/4-05-retry-with-patience.png
// kit: tools/comic-kit.js
// Reader gets: a busy server may work a second later, so try again, wait longer each time, and give up in the end.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('at night the server is sometimes busy. an teaches the script to be patient.',140,{size:62,maxW:1250});
line(60,400,1420,400,{strokeWidth:2.4});
highlight(1265,428,110,58);
[[110,'503'],[590,'503'],[1320,'200']].forEach(([x,c])=>{ell(x,400,26,26,{fill:INK,fillStyle:'solid'});text('request',x,365,38);text(c,x,470,44);});
text('wait 1 second',350,450,38);
text('wait 2 seconds',955,450,38);ell(955,437,430,100,{stroke:BLUE,strokeWidth:3.4});
text("{'usd_vnd': 25400}",1440,540,38,'end');
text('request',60,610,38,'start');arrow([[210,598],[260,598],[310,598]]);text('404',330,610,44,'start');
text('stop. asking again will not help',450,610,38,'start');
frame(50,660,1400,450,'editor');
pyc(['for attempt in range(tries):','    r = requests.get(url, timeout=10)','    if r.status_code < 500 or attempt == tries - 1:','        break','    time.sleep(pause * 2**attempt)','r.raise_for_status()'],90,790,40,56);
text('tries: 4',1420,790,38,'end',GREY);text('pause: 1 second',1420,1014,38,'end',GREY);
text('still failing? stop, so somebody sees it',1420,1070,38,'end',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('wait one second, then two, then four.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('and stop after four tries. never knock for ever.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
