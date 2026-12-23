// size: 1500x2000
// out: comics/docker/images/3-04-dockerignore.png
// kit: tools/comic-kit.js
// Reader gets: COPY . . takes everything in the folder, secrets too, so .dockerignore lists what must stay out of the image.
cCaption('an tries a shorter recipe: COPY . .\nit takes the whole folder.\neven the password file.',140,{size:60,maxW:1450});
// the folder
curve([[60,420],[70,380],[200,378],[230,420]]);rect(60,420,380,480);
lines(['report.py','bookings.csv','Dockerfile','db.secret','.venv','raw'],110,490,44,72);
// the fence
const e=frame(500,380,420,370,'editor');
text('.dockerignore',770,429,36);
highlight(550,e+28,230,58);
lines(['db.secret','.venv','raw','Dockerfile'],565,e+72,44,64);
for(let x=510;x<=910;x+=50)line(x,800,x,890,{strokeWidth:3});
line(500,825,925,825);line(500,865,925,865);
// the image
rect(1040,440,330,300,{fill:'#fff',fillStyle:'solid'});
line(1040,440,1370,740,{strokeWidth:2,stroke:GREY});line(1370,440,1040,740,{strokeWidth:2,stroke:GREY});
rect(1125,550,160,80,{fill:'#fff',fillStyle:'solid'});text('image',1205,603,44);
arrow([[1205,760],[1200,840],[1195,915]]);
const t=frame(560,930,880,330,'terminal');
lines(['$ docker run --rm homestay-ignore ls -A','.dockerignore','bookings.csv','report.py'],590,t+60,38,58);
lines(['a later RUN rm','only hides a secret.','the layer below','still holds it.'],300,1000,40,54,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(200,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1300,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('you almost shipped our password.',510,1425,{to:[228,head+8],size:46,maxW:400});
cBubble('not any more. it never enters the build.',880,1720,{to:[1245,head+35],size:46,maxW:420});
cLabel('tuan',200+60*s,gy-380*s);
cLabel('an',1300+60*s,gy-250*s);
signature();
