// size: 1500x2000
// out: comics/cicd/images/4-05-tag-a-release.png
// kit: tools/comic-kit.js
// Reader gets: a tag marks one commit for good, and pushing it can start a workflow that publishes the release.
const measure=(s,z)=>{const t=text(s,0,0,z,'start');const w=t.getComputedTextLength();t.remove();return w;};
const dashed={strokeLineDash:[14,12],disableMultiStroke:true};
cCaption('a branch moves. a tag stays. an tags the version that readers have today.',150,{size:62});
// commits on main
line(60,560,400,560,{strokeWidth:3});
[100,230,360].forEach(x=>ell(x,560,56,56,{fill:'#fff',fillStyle:'solid'}));
line(360,532,360,390,{strokeWidth:3});
highlight(368,398,measure('v1.3.0',44)+24,60);
rect(360,390,175,76,{strokeWidth:2.8});text('v1.3.0',448,443,44);
text('main',360,645,48);
line(420,630,590,630,{...dashed,strokeWidth:2.8});line(590,630,568,618,{strokeWidth:2.8});line(590,630,568,642,{strokeWidth:2.8});
text('moves on',510,690,38,'middle',GREY);
arrow([[550,425],[610,410],[672,425]],{stroke:BLUE,strokeWidth:3.6});
rect(690,370,370,170);text('release.yml',875,440,46);text('tags: ["v*"]',875,505,40);
arrow([[1072,455],[1110,445],[1155,455]],{strokeWidth:3});
rect(1170,370,280,170);text('release',1310,440,46);text('page',1310,500,46);
text('tag and version',875,605,40,'middle',GREY);text('differ? stop.',875,655,40,'middle',GREY);
const t=frame(60,760,1380,390,'terminal','stays');
lines(['$ git tag -a v1.3.0 -m "Release 1.3.0"','$ git log --oneline --decorate -1','5d941f5 (HEAD -> main, tag: v1.3.0) Test listings before the join','$ git push origin v1.3.0'],100,t+65,40,75);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'rest',mood:'happy',look:1});
person(1310,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('git push did not send my tag.',560,1340,{to:[250,head+40],size:44,maxW:500});
cBubble('push it by name. and never move it after that.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
