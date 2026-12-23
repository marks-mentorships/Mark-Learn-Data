// size: 1500x2000
// out: comics/terraform/images/1-02-clicked-in-2019.png
// kit: tools/comic-kit.js
// Reader gets: something made by clicking leaves no record, so nobody can explain it, review it or build it again.
const pail=(cx,y,w,h)=>{line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);ell(cx,y,w,w*0.24,{fill:'#fff',fillStyle:'solid'});};

cCaption('linh finds an old bucket of files online. she asks one question.',160);
const y=frame(90,330,1320,590,'browser','web console');
pail(240,y+70,180,150);
text('homestay-legacy-exports',400,y+110,54,'start');text('created: 2019',400,y+180,44,'start');
highlight(385,y+241,285,58);
['made by: ?','settings: ?','why: ?'].forEach((s,i)=>{text(s,400,y+285+i*80,46,'start');line(400,y+307+i*80,1200,y+307+i*80,{stroke:GREY,strokeWidth:1.6});});
text('a bucket = online storage for files',W/2,975,40,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(220,gy,{s,mood:'neutral',look:1});person(750,gy,{s,mood:'unsure'});person(1270,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('who made this? can we make a second one for testing?',275,1180,{to:[220,head],size:44,maxW:330});
cBubble('somebody clicked it together. years ago.',750,1180,{to:[750,head],size:44,maxW:300});
cBubble('so nobody knows which settings they chose.',1225,1180,{to:[1265,head],size:44,maxW:310});
cLabel('linh',265,1720);cLabel('tuan',795,1720);cLabel('an',1225,1720,{side:'left'});
signature();
