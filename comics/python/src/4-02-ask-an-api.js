// size: 1500x2000
// out: comics/python/images/4-02-ask-an-api.png
// kit: tools/comic-kit.js
// Reader gets: an API answers requests over the web with a status code and data, and you check the code before you use the data.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('tuan will not open the app database to scripts. he offers an API instead.',140,{size:62,maxW:1250});
frame(50,270,1400,290,'editor');
pyc(['url = "http://127.0.0.1:8642"','r = requests.get(f"{url}/listings/L12", timeout=10)','print(r.status_code, r.json()["name"])'],90,400,38,58);
text('a practice API on an\u2019s own computer',1420,400,38,'end',GREY);
text('timeout=10: do not wait for ever',1420,610,38,'end',GREY);
highlight(880,842,100,56);
rect(560,640,220,300);text('API',670,805,70);line(520,940,820,940,{strokeWidth:7});
rect(50,660,430,90);text('GET /listings/L12',265,718,38);
rect(50,820,430,90);text('GET /listings/L99',265,878,38);
arrow([[482,705],[520,708],[555,710]]);arrow([[482,865],[520,865],[555,865]]);
rect(860,645,580,125);text('200',890,695,42,'start');text('River House 12',890,745,42,'start');
rect(860,830,580,125);text('404',890,880,42,'start');text("{'error': 'no listing L99'}",890,932,38,'start');
arrow([[785,710],[820,708],[855,705]]);arrow([[785,885],[820,888],[855,890]]);
line(670,943,670,985);cyl(575,980,190,150);text('app db',670,1085,40);
['200: it worked','404: not found','503: the server cannot','answer right now'].forEach((l,i)=>text(l,840,1010+i*42,38,'start',GREY));
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('a 404 does not stop my script?',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('no. call raise_for_status, or you load an error.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
