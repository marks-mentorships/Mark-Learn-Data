// size: 1500x2000
// out: comics/cicd/images/2-05-slow-tests.png
// kit: tools/comic-kit.js
// Reader gets: a marker names a group of tests, so the slow ones stay out of the quick run and still run when you ask.
cCaption('one test reads every booking. an does not want to wait for it after each small edit.',120,{size:60,maxW:1350});
text('quick',440,330,50);text('slow',1185,330,50);
const tray=(x,w)=>{curve([[x,500],[x+6,600],[x+40,615]]);line(x+40,615,x+w-40,615);curve([[x+w-40,615],[x+w-6,600],[x+w,500]]);};
tray(60,760);tray(940,500);
for(let i=0;i<9;i++){const x=110+(i%5)*135+(i>4?67:0),y=i>4?495:375;rect(x,y,105,100,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});line(x+18,y+38,x+86,y+38,{strokeWidth:1.6});line(x+18,y+64,x+70,y+64,{strokeWidth:1.6});}
rect(985,375,410,220,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('@pytest.mark.slow',1190,495,38);
let y=frame(60,650,1380,300,'terminal','stays');
lines(['$ pytest -q','9 passed, 1 deselected in 0.07s','$ pytest -q -m slow','1 passed, 9 deselected in 0.04s'],90,y+52,40,52);
highlight(730,1116,182,52);
y=frame(60,985,1380,205,'editor','pyproject.toml');
lines(['markers = ["slow: reads every booking, runs on main only"]','addopts = ["--strict-markers", "-m", "not slow"]'],90,y+52,40,54);
text('`--strict-markers`: a typo in a marker name is an error.'.replace(/`/g,''),750,1250,38,'middle',GREY);
text('no tests at all: exit code 5',750,1302,38,'middle',GREY);
const gy=1800,s=0.55,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'happy',look:1});
text('an',220,gy+80,48);

cBubble('quick tests all day. the slow one when i ask.',870,1540,{to:[270,head+10],size:48,maxW:640});
signature();
