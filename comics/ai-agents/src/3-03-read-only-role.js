// size: 1500x2000
// out: comics/ai-agents/images/3-03-read-only-role.png
// kit: tools/comic-kit.js
// Reader gets: the strongest guard is a database role that can only read, with secondary roles switched off.
cCaption('bao asks the agent to delete the returned orders. the first guard is the role.',130,{size:58,maxW:1420});
const gate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
  line(x+w/3,y+14,x+w/3,y+h-14,{strokeWidth:2.2});line(x+w*2/3,y+14,x+w*2/3,y+h-14,{strokeWidth:2.2});};const cross=(x,y,r=28)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x+r,y-r,x-r,y+r,{strokeWidth:5});};
const tick=(x,y)=>{line(x-28,y,x-8,y+24,{strokeWidth:5});line(x-8,y+24,x+34,y-28,{strokeWidth:5});};
frame(90,320,1320,250,'editor');
highlight(130,480,700,66);
text('USE ROLE LEARN_READER;',140,455,46,'start');text('USE SECONDARY ROLES NONE;',140,528,46,'start');
text('without this line, your admin role could still say yes.',1410,625,40,'end',GREY);
rect(50,780,320,280);text('the agent',210,935,52);
text('LEARN_READER: read only',820,720,42);gate(780,750,80,340);
cyl(1170,780,270,290);text('snowflake',1305,960,46);
text('DELETE ...',560,815,44);arrow([[375,850],[560,846],[730,850]]);cross(750,850);
text('SELECT ...',560,995,44);arrow([[375,1025],[780,1030],[1165,1022]]);
const gy=1890,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('bao',250+45,gy-190);cLabel('an',1200-45,gy-190,{side:'left'});
cBubble('it was only four orders!',320,1300,{to:[260,head],size:44,maxW:340});
cBubble('it can read them. nobody deletes through the agent.',1050,1290,{to:[1185,head],size:44,maxW:680});
signature();
