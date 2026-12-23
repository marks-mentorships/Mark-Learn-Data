// size: 1500x2000
// out: comics/python/images/4-04-every-page.png
// kit: tools/comic-kit.js
// Reader gets: a long list comes one page at a time, so loop until there is no next page and compare your count with the total.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('an asks for the bookings and gets 100. but there are 600.',140,{size:62,maxW:1200});
frame(50,270,1400,540,'editor');
pyc(['page, rows = 1, []','while page is not None:','    params = {"page": page, "per_page": 100}','    r = requests.get(url, params=params, timeout=10)','    r.raise_for_status()','    answer = r.json()','    rows.extend(answer["bookings"])','    page = answer["next_page"]','print(len(rows), answer["total"])'],90,390,38,48);
rect(1080,370,320,100,{fill:'#fff',fillStyle:'solid'});highlight(1150,392,180,56);text('600 600',1240,436,44);
text('url ends in /bookings',1420,630,38,'end',GREY);
const sheet=(n,x,y)=>{rect(x-20,y,240,100);text('page '+n,x+100,y+45,38);text('100 bookings',x+100,y+85,38,'middle',GREY);};
const nx=(n,x,y)=>{text('next_page',x,y-52,38);text(String(n),x,y-12,38);};
[220,650,1080].forEach((x,i)=>sheet(i+1,x,860));[1080,650,220].forEach((x,i)=>sheet(i+4,x,1040));
arrow([[445,910],[535,910],[625,910]]);nx(2,535,910);
arrow([[875,910],[965,910],[1055,910]]);nx(3,965,910);
arrow([[1180,965],[1182,1000],[1180,1035]]);text('next_page 4',1205,1018,38,'start');
arrow([[1055,1090],[965,1090],[875,1090]]);nx(5,965,1090);
arrow([[625,1090],[535,1090],[445,1090]]);nx(6,535,1090);
arrow([[195,1090],[165,1090],[135,1090]],{stroke:BLUE,strokeWidth:3.6});text('None',80,1080,40);text('stop',80,1130,40);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('with only page 1, the script runs and is wrong.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('so compare your count with the total.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
