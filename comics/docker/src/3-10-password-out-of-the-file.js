// size: 1500x2000
// out: comics/docker/images/3-10-password-out-of-the-file.png
// kit: tools/comic-kit.js
// Reader gets: compose.yaml takes the password from a .env file that stays out of git, and it stops with a clear message when the value is missing.
cCaption('compose.yaml goes to git. the password must not.',150,{size:66,maxW:1300});
const e=frame(60,280,1380,190,'editor','compose.yaml');
highlight(572,e+42,778,58);
text('POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?set it in .env}',100,e+82,40,'start');

const stamp=(s,cx,y)=>{rect(cx-135,y,270,66,{strokeWidth:4,roughness:2});text(s,cx,y+46,40);};
const paper=(x,y,w,name,l)=>{rect(x,y,w,230);text(name,x+w/2,y+55,46);if(l)text(l,x+w/2,y+120,38);};
paper(30,500,700,'.env','POSTGRES_PASSWORD=learn-docker');stamp('not in git',380,645);
paper(770,500,700,'env.example','POSTGRES_PASSWORD=change-me');stamp('in git',1120,645);
rect(530,760,440,170,{fill:'#fff',fillStyle:'solid'});text('compose.yaml',750,815,46);stamp('in git',750,840);
const t=frame(130,970,1240,330,'terminal','without .env');
lines(['$ docker compose config','error while interpolating ...: required variable','POSTGRES_PASSWORD is missing a value: set it in .env'],170,t+70,38,66);
text('.env fills in compose.yaml. it does not go into the box by itself.',750,1375,38,'middle',GREY);
const gy=1905,s=0.52,head=gy-790*s;
person(160,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1340,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('what if somebody forgets the file?',500,1530,{to:[200,head+30],size:46,maxW:520});
cBubble('then it stops, and says what is missing.',880,1790,{to:[1285,head+35],size:46,maxW:380});
cLabel('tuan',160+60*s,gy-330*s);
cLabel('an',1340-40*s,gy-250*s,{side:'left'});
signature();
