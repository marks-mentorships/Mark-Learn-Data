// size: 1500x2000
// out: comics/dashboards/images/4-06-how-old-is-this.png
// kit: tools/comic-kit.js
// Reader gets: show the date of the newest data, not the time the job ran, and warn when it is too old.
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('linh asks the page: how new is this?',170,{size:66,maxW:1250});
rect(70,290,640,360);rect(790,290,640,360);
text('Updated at 05:10',390,390,52);nope(390,465);text('a job ran. maybe it',390,560,40,'middle',GREY);text('loaded nothing new.',390,610,40,'middle',GREY);
highlight(815,340,590,70);
text('Data through 2026-03-31',1110,390,46);tick(1110,465);text('the newest booking',1110,560,40,'middle',GREY);text('on the page',1110,610,40,'middle',GREY);
[[70,'on 1 april'],[790,'on 3 april, if nothing loads']].forEach(([x,t],i)=>{text(t,x+320,760,44);frame(x,790,640,480,'browser');
  text('Data through 2026-03-31',x+40,930,40,'start',GREY);
  if(i){rect(x+30,970,580,90,{strokeWidth:3});text('The data is 3 days old.',x+320,1030,44);}
  [1120,1165,1210].forEach(y=>line(x+40,y,x+520,y,{strokeWidth:2,stroke:GREY}));});
text('if age > 2:',W/2,1345,48);arrow([[885,1350],[950,1345],[1000,1290]]);
const gy=1890,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('and if i forget to look at the date?',570,1492,{to:[200,head],size:48,maxW:480});
cBubble('after two days, the page warns you itself.',820,1785,{to:[1285,head+10],size:48,maxW:460});
text('linh',170,1950,44);cLabel('an',1285,1800,{side:'left'});
signature();
