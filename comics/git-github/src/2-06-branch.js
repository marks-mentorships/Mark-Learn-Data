// size: 1500x2000
// out: comics/git-github/images/2-06-branch.png
// kit: tools/comic-kit.js
// Reader gets: a branch is only a movable label on a commit, and new commits move the label of the branch you are on.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('an wants to try a new report without touching main. she makes a branch.',140,{size:60});
highlight(660,558,500,92);
frame(100,300,1300,200,'terminal');
text('$ git switch -c add-top-listings',140,425,38,'start');
text('Switched to a new branch \'add-top-listings\'',140,475,38,'start',GREY);
gLink(350,720,910,720); gDot(350,720,'5877417'); gDot(910,720,'4875343');
text('Add top listings report',910,835,38);
gBox('main',350,605); line(350,638,350,692,{strokeWidth:2.4});
rect(670,571,480,66,{strokeWidth:2.6}); text('HEAD -> add-top-listings',910,617,38); line(910,638,910,692,{strokeWidth:2.4});
const folder=(x,t)=>{line(x,940,x+40,900,{strokeWidth:2.8});line(x+40,900,x+220,900,{strokeWidth:2.8});line(x+220,900,x+260,940,{strokeWidth:2.8});rect(x,940,580,200,{strokeWidth:3});text(t,x+290,995,40);};
folder(100,'on add-top-listings'); folder(820,'on main');
rect(220,1025,340,80,{strokeWidth:2.4}); text('top_listings.sql',390,1078,40);
rect(940,1025,340,80,{strokeWidth:1.8,stroke:GREY,strokeLineDash:[12,12]}); text('no file here',1110,1078,40,'middle',GREY);
text('$ git switch main',1110,1195,38);
text('not deleted, it lives on the branch',1070,1250,40);
const gy=1880,s=0.63,head=gy-790*s;
person(1170,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('an',1220,gy-190);
cBubble('not a copy of the folder. just a label that moves.',520,1470,{to:[1110,head+20],size:50,maxW:520});
signature();
