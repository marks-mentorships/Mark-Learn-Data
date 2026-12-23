// size: 1500x2000
// out: comics/cicd/images/3-02-many-jobs.png
// kit: tools/comic-kit.js
// Reader gets: separate jobs run at the same time and each gives its own answer, and needs makes one job wait for the others.
cCaption('one long job stops at the first mistake.\nthree jobs each give an answer.',150,{size:62,maxW:1350});
const t=frame(60,340,520,620,'editor','ci.yml');
highlight(152,t+396,340,58);
lines(['jobs:','  lint:','    ...','  test:','    ...','  warehouse:','    needs: [lint, test]','    ...'],100,t+70,40,62);
const mk302=(x,y,ok)=>{ell(x,y,66,66,{strokeWidth:3});
  if(ok){line(x-17,y+1,x-4,y+15,{strokeWidth:3.4});line(x-4,y+15,x+19,y-15,{strokeWidth:3.4});}
  else{line(x-15,y-15,x+15,y+15,{strokeWidth:3.4});line(x+15,y-15,x-15,y+15,{strokeWidth:3.4});}};
[[400,'lint'],[610,'test']].forEach(([y,n])=>{rect(670,y-50,260,100);text(n,800,y+15,46);arrow([[606,y],[636,y],[666,y]]);arrow([[930,y],[990,y-3],[1050,y]]);});
mk302(1095,400,false);text('failure',1150,415,46,'start');
text('F401 [*] `os` imported but unused',1040,500,38);
mk302(1095,610,true);text('success',1150,625,46,'start');
rect(670,800,330,110,{strokeLineDash:[18,14],roughness:0.8});text('warehouse',835,870,46);
arrow([[760,662],[775,730],[800,792]]);
arrow([[690,452],[640,520],[625,650],[650,750],[700,792]]);
arrow([[1010,855],[1050,852],[1090,855]]);
rect(1100,805,250,100,{strokeLineDash:[18,14],roughness:0.8});text('skipped',1225,870,46);
cCaption('each job gets its own empty machine, so each one installs again',1090,{size:42,color:GREY,maxW:900});
const gy=1880,s=0.66,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('lint is red, and i still see that the tests pass.',920,1450,{to:[345,head+10],size:50,maxW:520});
cLabel('an',300-60*s,gy-380*s,{side:'left'});
signature();
