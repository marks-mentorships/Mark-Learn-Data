// size: 1500x2000
// out: comics/docker/images/1-05-docker-run.png
// kit: tools/comic-kit.js
// Reader gets: in docker run, flags for Docker come before the image name, and the command for the container comes after it.
cCaption('an runs the right python without installing it',150,{size:66,maxW:1200});
const ty=frame(30,330,1440,300,'terminal');
text('$ docker run --rm python:3.13.18-slim-bookworm python --version',70,ty+90,40,'start');
text('Python 3.13.18',70,ty+170,40,'start');
const br=(a,b,y,t)=>{line(a,y,b,y);line(a,y,a,y+30);line(b,y,b,y+30);text(t,(a+b)/2,y-25,42);};
br(30,415,790,'for docker');br(1090,1470,790,'for the container');
highlight(465,862,590,76);
[[30,230,'docker run'],[290,125,'--rm'],[445,625,'python:3.13.18-slim-bookworm'],[1100,370,'python --version']].forEach(([x,w,t])=>{
  rect(x,850,w,100,{strokeWidth:2.6});text(t,x+w/2,913,38);});
const note=(x,y,ls,from)=>{line(from,960,x,y-42,{strokeWidth:2,stroke:GREY});ls.forEach((l,i)=>text(l,x,y+i*50,38,'middle',GREY));};
note(145,1030,['make a','container','and start it'],145);
note(420,1200,['remove it','when it ends'],355);
note(757,1040,['the image'],757);
note(1285,1040,['the command','to run inside'],1285);
const gy=1870,s=0.6,head=gy-790*s;
person(350,gy,{s,mood:'happy',look:1});
cBubble('one line. and my laptop is as clean as before.',950,1470,{to:[380,head],size:48,maxW:540});
cLabel('an',350-70*s,gy-380*s,{side:'left'});
signature();
