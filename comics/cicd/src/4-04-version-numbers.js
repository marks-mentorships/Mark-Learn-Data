// size: 1500x2000
// out: comics/cicd/images/4-04-version-numbers.png
// kit: tools/comic-kit.js
// Reader gets: a version number tells readers what a change means for them: major breaks something, minor adds something, patch fixes something.
cCaption('main is version 1.3.0 today. what will pull request 12 make it?',140,{size:60});
text('1.3.0',750,470,200);
const cards=[['major','you must change','something. a column','is renamed.','2.0.0'],['minor','something new,','old things','still work.','1.4.0'],['patch','a fix,','nothing new.','','1.3.1']];
highlight(540,618,420,310);
[607,699,843].forEach((px,i)=>{const cx=270+i*480,c=cards[i];
  line(px,500,cx,600,{strokeWidth:2.8});
  rect(cx-220,610,440,320);
  text(c[0]+':',cx,668,48);lines(c.slice(1,4),cx,726,38,46,'middle',GREY);text(c[4],cx,900,56);});
const t=frame(90,960,1320,200,'terminal','stays');
lines(['$ uv version 1.4.0','stays 1.3.0 => 1.4.0'],130,t+52,40,54);
const e=frame(90,1185,1320,215,'editor','CHANGELOG.md');
lines(['## 1.4.0','- Add the `paid_nights` column to `city_revenue`.'],130,e+55,40,68);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});
person(1310,gy,{s,mood:'neutral',look:-1});
cBubble('do i have to change my report?',850,1545,{to:[1250,head+40],size:44,maxW:500});
cBubble('no. one new column, nothing else moves. so 1.4.0.',660,1795,{to:[250,head+60],size:44,maxW:660});
cLabel('an',170,1720,{side:'left'});cLabel('linh',1280,1720,{side:'left'});
signature();
