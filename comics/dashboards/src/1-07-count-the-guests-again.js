// size: 1500x2000
// out: comics/dashboards/images/1-07-count-the-guests-again.png
// kit: tools/comic-kit.js
// Reader gets: a distinct count cannot be added up over months, because the same guest would count more than once.
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('how many guests paid this quarter? adding three months counts some guests twice.',150,{size:60,maxW:1420});
[[70,'january','2,064'],[560,'february','1,667'],[1050,'march','1,989']].forEach(([x,m,n])=>{rect(x,360,380,430,{strokeWidth:3});text(m,x+190,430,48,'middle',GREY);text(n,x+190,540,80);});
[130,1110].forEach(x=>{rect(x,600,260,90,{strokeWidth:2.4});text('user_id 35',x+130,658,40);text('same guest',x+130,750,38,'middle',GREY);});
text('2,064 + 1,667 + 1,989 = 5,720',690,920,58);nope(1210,900);
text('count(DISTINCT user_id)',W/2,1040,48);
text('over the whole quarter',W/2,1095,40,'middle',GREY);
highlight(600,1125,300,100);
text('= 3,906',W/2,1205,84);tick(980,1180);
const gy=1890,s=0.6,head=gy-790*s;
person(150,gy,{s,mood:'neutral',look:1});
person(1350,gy,{s,mood:'happy',look:-1});
cBubble('so we had 5,720 guests?',600,1400,{to:[175,head],size:48,maxW:420});
cBubble('3,906. many of them came back.',840,1680,{to:[1325,head],size:48,maxW:420});
text('hoa',150,1950,44);
cLabel('an',1300,1780,{side:'left'});
signature();
