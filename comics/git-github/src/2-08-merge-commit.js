// size: 1500x2000
// out: comics/git-github/images/2-08-merge-commit.png
// kit: tools/comic-kit.js
// Reader gets: if both branches have new commits, Git joins them with a merge commit that has two parents.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('this time main moved too. it cannot slide, so git ties the two lines together.',140,{size:58});
highlight(1188,632,164,54);
gLink(180,610,560,430); gLink(560,430,1230,610);
gLink(180,610,500,800); gLink(500,800,850,800); gLink(850,800,1230,610);
gDot(180,610,''); gDot(560,430,'73221c7'); gDot(500,800,'9b3317c'); gDot(850,800,'0185f56'); gDot(1230,610,'');
text('5205c4d',140,678,38); text('5c8e4a7',1270,678,38);
text('main',560,285,38,'middle',GREY);
text('Say who the reports are for',560,370,38);
text('Add cancel rate',500,915,38); text('report',500,960,38);
text('Explain the',850,915,38); text('cancel rate',850,960,38);
text('Merge branch',1270,725,38); text('\'add-cancel-rate\'',1270,770,38);
gBox('HEAD -> main',1230,490); line(1230,523,1230,582,{strokeWidth:2.4});
gBox('add-cancel-rate',1200,880); line(1045,865,880,812,{strokeWidth:2.4});
text('$ git merge add-cancel-rate',690,615,42);
text('$ git branch -d add-cancel-rate',W/2,1030,44);
text('deletes the label, not the work',W/2,1085,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(240,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1260,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',205,gy-140,{side:'left'}); cLabel('an',1295,gy-140);
cBubble('different files, so git needed no help.',1080,1255,{to:[1250,head-4],size:44,maxW:470});
cBubble('small d is safe. it refuses if the work is not merged.',420,1255,{to:[250,head-4],size:44,maxW:500});
signature();
