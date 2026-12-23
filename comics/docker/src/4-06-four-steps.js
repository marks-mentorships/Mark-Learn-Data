// size: 1500x2000
// out: comics/docker/images/4-06-four-steps.png
// kit: tools/comic-kit.js
// Reader gets: when a container will not work, go in order: state, logs, settings, look inside; then change one thing.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('a small job is broken. an does not guess. an goes in order.',120,{size:62,maxW:1200});
const head4=(t,y,note)=>{text(t,70,y,48,'start');if(note)text(note,1430,y,38,'end',GREY);};
head4('1  state',330,'two of the columns');
text('$ docker ps -a',130,388,38,'start');text('homestay-job',130,440,38,'start');text('Exited (1) 3 seconds ago',620,440,38,'start');
head4('2  logs',540,'the last line of a longer error');
text('$ docker logs homestay-job',130,598,38,'start');
highlight(120,618,305,52);
text("KeyError: 'CITY'",130,655,38,'start');
head4('3  settings',755,'no CITY in the list');
text("$ docker inspect --format '{{json .Config.Env}}' homestay-job",130,813,38,'start');
head4('4  look inside',920,'not needed this time');
text('$ docker run --rm -it homestay-job sh',130,978,38,'start');
line(60,1045,1440,1045);
head4('the fix',1125);
text('$ docker run --rm -e CITY=Hanoi homestay-job',130,1185,38,'start');text('report for Hanoi',130,1237,38,'start');
const gy=1880,s=0.6,head=gy-790*s;
person(850,gy,{s,pose:'point',to:[1130,1265],mood:'neutral',look:-1});
cBubble('the job wants a city. nobody gave it one.',390,1540,{to:[800,head+15],size:50,maxW:520});
cLabel('an',850+70*s,gy-380*s);
signature();
