// size: 1500x2000
// out: comics/git-github/images/2-07-fast-forward.png
// kit: tools/comic-kit.js
// Reader gets: if main has not moved, merging a branch just slides the main label forward, with no extra commit.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('the report works. main has not moved, so the merge is only a slide.',140,{size:60});
highlight(132,862,260,54);
const xs=[300,700,1100];
const row=y=>{gLink(300,y,700,y);gLink(700,y,1100,y);['5877417','4875343','5205c4d'].forEach((h,i)=>gDot(xs[i],y,h));};
text('before',70,315,46,'start',GREY);
row(500);
gBox('main',300,385); line(300,418,300,472,{strokeWidth:2.4});
gBox('HEAD -> add-top-listings',1100,385); line(1100,418,1100,472,{strokeWidth:2.4});
frame(100,620,1300,330,'terminal');
text('$ git switch main',140,745,38,'start');
text('$ git merge add-top-listings',140,795,38,'start');
text('Updating 5877417..5205c4d',140,845,38,'start',GREY);
text('Fast-forward',140,900,38,'start');
text('after',90,1030,46,'start',GREY);
row(1200);
gBox('HEAD -> main',1100,1085); line(1100,1118,1100,1172,{strokeWidth:2.4});
line(1100,1286,1100,1315,{strokeWidth:2.4}); gBox('add-top-listings',1100,1350);
arrow([[310,1160],[560,1080],[940,1085]],{stroke:BLUE,strokeWidth:3.6});
text('main slides forward',600,1050,40);
const gy=1890,s=0.57,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'happy',look:1});
cLabel('an',295,gy-170);
cBubble('i stand on main, then i merge the branch in.',780,1580,{to:[300,head],size:50,maxW:520});
signature();
