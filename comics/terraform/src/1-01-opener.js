// size: 1500x2000
// out: comics/terraform/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about describing one small thing in a text file and letting Terraform build it.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};
const pail=(cx,y,w,h)=>{line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);ell(cx,y,w,w*0.24,{fill:'#fff',fillStyle:'solid'});};

cChapter('chapter 1','write it down','nobody remembers how the old bucket was made');
rect(150,940,330,120);text('Create',315,1022,60);
// mouse pointer
rc.polygon && add(rc.polygon([[410,1030],[410,1170],[447,1137],[475,1197],[505,1183],[478,1125],[525,1122]],O({fill:'#fff',fillStyle:'solid'})));
pail(340,1400,300,270);text('?',340,1600,150);
paper(880,900,420,420);text('main.tf',1090,975,52);line(880,1005,1300,1005,{strokeWidth:2});
[1070,1130,1190,1250].forEach((y,i)=>line(920+(i===1||i===2?40:0),y,[1220,1260,1230,1000][i],y,{strokeWidth:2.4}));
pail(1090,1500,300,270);
arrow([[1090,1335],[1100,1390],[1090,1450]],{stroke:BLUE,strokeWidth:5});
line(750,900,750,1750,{stroke:GREY,strokeWidth:2,strokeLineDash:[10,18]});
signature();
