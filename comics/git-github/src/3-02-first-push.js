// size: 1500x2000
// out: comics/git-github/images/3-02-first-push.png
// kit: tools/comic-kit.js
// Reader gets: a remote is a shared copy of the repo, origin is its nickname, and git push sends your commits there.
cCaption('an gives the repo a second home: a private repo on github.',150,{size:62,maxW:1200});
const t=frame(80,320,1340,500,'terminal');
highlight(118,t+343,800,54);
[['$ gh repo create our-team/booking-reports --private',INK],['$ git remote add origin \\',INK],['    https://github.com/our-team/booking-reports.git',INK],
 ['$ git push -u origin main',INK],[' * [new branch]      main -> main',GREY],["branch 'main' set up to track 'origin/main'.",INK]]
 .forEach(([s,c],i)=>text(s,130,t+65+i*63,38,'start',c));
rect(150,890,270,160);line(115,1080,455,1080);line(150,1050,115,1080);line(420,1050,455,1080);text('laptop',285,985,44);
rect(720,890,700,180);text('github:',1070,955,44);text('our-team/booking-reports (private)',1070,1025,38);
arrow([[450,975],[575,950],[705,975]],{stroke:BLUE,strokeWidth:4});text('push',575,925,44);
const gy=1890,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});person(1220,gy,{s,mood:'neutral',look:-1});
cLabel('an',225,gy-200,{side:'left'});cLabel('tuan',1265,gy-200);
cBubble('origin is only a nickname for that long address.',420,1255,{to:[285,head],size:44,maxW:540});
cBubble('now i can clone it.',1140,1260,{to:[1215,head],size:44,maxW:460});
signature();
