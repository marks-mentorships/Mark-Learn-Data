// size: 1500x2000
// out: comics/cicd/images/3-05-secret-for-one-step.png
// kit: tools/comic-kit.js
// Reader gets: a secret is stored on GitHub, the file holds only its name, and only the step that needs it should get it.
cCaption('one step calls the booking API. it needs a token. the others do not.',130,{size:60,maxW:1200});
const t=frame(60,300,1380,420,'editor','ci.yml');
highlight(580,t+207,694,58);
lines(["- name: Check the API token","  if: github.event_name == 'push'","  env:","    BOOKING_API_TOKEN: ${{ secrets.BOOKING_API_TOKEN }}","  run: uv run python scripts/check_api.py"],100,t+65,40,62);
[['uv sync --locked',785],['uv run pytest',925]].forEach(([c,y])=>{rect(100,y,460,105);text(c,330,y+68,42);});
// locked box
rect(820,830,520,230,{strokeWidth:3.6});
curve([[1030,830],[1035,780],[1080,762],[1125,780],[1130,830]],{strokeWidth:3.6,roughness:0.7});
text('repo secrets',1080,895,46);rect(860,935,440,80);text('BOOKING_API_TOKEN',1080,989,38);
curve([[1340,975],[1410,880],[1405,700],[1292,610]],{stroke:BLUE,strokeWidth:4,roughness:0.8});
ell(1290,609,22,22,{stroke:BLUE,fill:BLUE,fillStyle:'solid'});
text('logs show ***',750,1120,42,'middle',GREY);
text('a pull request from a fork gets no secrets, so this step runs on push only',750,1175,38,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(210,gy,{s,mood:'neutral',look:1});
person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('can i just put it at the top of the file?',390,1335,{to:[225,head-4],size:44,maxW:520});
cBubble('then every step can read it. give it to one.',1090,1325,{to:[1280,head-4],size:44,maxW:640});
cLabel('an',210+60*s,gy-380*s);
cLabel('tuan',1290-60*s,gy-380*s,{side:'left'});
signature();
