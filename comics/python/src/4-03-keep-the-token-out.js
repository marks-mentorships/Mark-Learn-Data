// size: 1500x2000
// out: comics/python/images/4-03-keep-the-token-out.png
// kit: tools/comic-kit.js
// Reader gets: a token is a secret that proves who you are, so it lives in the environment and never in the code.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('payouts to hosts are private. the API wants to know who is asking.',140,{size:62,maxW:1250});
const y0=frame(50,270,1100,150,'terminal');text('$ export PRACTICE_API_TOKEN=demo-token',90,y0+55,38,'start');
frame(50,440,1100,440,'editor');
highlight(232,536,645,52);
pyc(['token = os.environ["PRACTICE_API_TOKEN"]','r = requests.get(','    "http://127.0.0.1:8642/payouts",','    headers={"Authorization": f"Bearer {token}"},','    timeout=10,',')','print(r.status_code)'],90,575,38,46);
rect(60,890,200,66);text('200',160,937,42);
rect(1210,450,180,130);text('code',1300,500,44);text('token',1300,554,38,'middle',GREY);line(1240,542,1360,542,{strokeWidth:4});
arrow([[1300,590],[1300,620],[1300,648]]);rect(1210,655,180,100);text('git',1300,725,52);
['code goes','to git.','the token','does not'].forEach((l,i)=>text(l,1310,810+i*48,40,'middle',GREY));
text('no token',60,1030,42,'start');arrow([[260,1018],[350,1018],[430,1018]]);text("401  {'error': 'missing or wrong token'}",450,1030,40,'start');
text('with the token',60,1110,42,'start');arrow([[362,1098],[395,1098],[430,1098]]);text('200',450,1110,40,'start');
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('why not write it in the file?',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('then everybody who reads the repo has it.',940,1640,{to:[1310,head-5],size:44,maxW:400});
signature();
