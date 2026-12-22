// size: 1500x2000
// out: comics/terminal/images/4-10-first-pull-request.png
// kit: tools/comic-kit.js
// Reader gets: gh does GitHub jobs from the terminal, so a branch, a push and one command open a pull request.
cCaption('git keeps the history. gh talks to github. together they share an\u2019s work.',125,{size:56,maxW:1250});
rect(80,250,1340,110,{strokeWidth:2.4});text('$ gh auth login',110,320,42,'start');text('once: log in with the browser',650,320,40,'start',GREY);
text('the folder is already a git repo. tuan set it up',750,415,38,'middle',GREY);
let y=frame(80,445,1340,540,'terminal','~/homestay');
highlight(140,y+338,350,50);
[['$ git switch -c add-report','new branch'],['$ git add .','pick all your changes'],['$ git commit -m "Add daily report"','save a snapshot'],['$ git push -u origin add-report','send it to github'],['$ gh pr create --fill','ask for a review']].forEach(([c,d],i)=>{
  const b=y+65+i*76;text(c,110,b,40,'start');text(d,960,b,38,'start',GREY);});
text('https://github.com/your-name/homestay/pull/12',110,y+440,40,'start');
const before=svg.children.length;
// branch picture
line(200,1230,1300,1230,{strokeWidth:4});text('main',130,1242,42);
curve([[330,1230],[420,1150],[520,1110],[720,1110]],{strokeWidth:3});ell(720,1110,34,34,{fill:INK,fillStyle:'solid'});
text('add-report',640,1175,40);
arrow([[740,1110],[930,1130],[1060,1222]],{stroke:BLUE});text('pull request #12',1150,1130,40);
[...svg.children].slice(before).forEach(n=>n.setAttribute('transform','translate(0,-60)'));
const gy=1910,s=0.48,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cLabel('an',320,1770);cLabel('tuan',1270,1770);
cBubble('please look at my change.',450,1320,{to:[268,head],size:46,maxW:420});
cBubble('number 12. looks good. merging it.',1050,1320,{to:[1195,head],size:46,maxW:460});
signature();
