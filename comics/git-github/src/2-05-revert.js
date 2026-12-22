// size: 1500x2000
// out: comics/git-github/images/2-05-revert.png
// kit: tools/comic-kit.js
// Reader gets: git revert undoes one old commit by adding a new commit that does the opposite, so nothing else is lost.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('linh\u2019s report says revenue is 1. the bad commit has two good ones on top of it.',140,{size:60});
highlight(1078,752,164,54);
const paper=(x,t)=>{rect(x,310,430,150,{strokeWidth:2.8});text('report',x+215,357,38,'middle',GREY);text(t,x+215,425,50);};
paper(90,'revenue: 1'); paper(980,'revenue: 1.35M');
const xs=[220,520,820,1160];
xs.slice(1).forEach((x,i)=>gLink(xs[i],730,x,730));
['4df5aca','ec4c30f','06c1c34','5877417'].forEach((h,i)=>gDot(xs[i],730,h));
text('Show revenue',220,848,38); text('in millions',220,893,38);
text('round(sum(amount) / 1000000)',350,950,38,'middle',GREY);
text('Revert "Show revenue',1160,848,38); text('in millions"',1160,893,38);
arrow([[1150,695],[900,590],[500,590],[232,695]],{stroke:BLUE,strokeWidth:3.6});
text('does the opposite',690,545,42);
text('$ git revert --no-edit 4df5aca',W/2,1045,46);
const gy=1880,s=0.55,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1260,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',185,gy-190,{side:'left'}); cLabel('an',1305,gy-190);
cBubble('one? we earned one?',320,1260,{to:[235,head-4],size:48,maxW:340});
cBubble('revert only adds a commit. so it is safe after sharing, too.',1020,1240,{to:[1255,head-4],size:46,maxW:620});
signature();
