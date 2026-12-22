// size: 1500x2000
// out: comics/git-github/images/5-01-fork.png
// kit: tools/comic-kit.js
// Reader gets: a fork is your own copy of someone else's repo on GitHub, and a pull request from it offers your change back.
cCaption('epilogue: an finds a typo in a public project. she may not push there. so she forks it.',140,{size:56});
highlight(150,385,310,66);
rect(70,370,500,200);text('an\u2019s fork',320,432,48);text('an/learn_terminal',320,490,40);text('origin',320,545,38,'middle',GREY);
rect(840,370,630,200);text('the original',1155,432,48);text('marks-mentorships/learn_terminal',1155,490,34+4,'middle');text('upstream',1155,545,38,'middle',GREY);
rect(520,780,460,90);text('an\u2019s laptop',750,842,48);
// fork / pull request
arrow([[830,410],[710,390],[585,410]]);text('fork',710,370,40);
arrow([[585,525],[710,545],[830,525]],{stroke:BLUE,strokeWidth:3.6});text('pull request',710,600,40);
// clone / push
arrow([[220,585],[320,730],[515,820]]);text('clone',270,750,40,'end');
arrow([[590,770],[500,690],[420,585]]);text('push',525,680,40,'start');
arrow([[1150,585],[1100,730],[990,820]]);text('fetch upstream',1140,720,40,'start');
['$ gh repo fork marks-mentorships/learn_terminal --clone','$ cd learn_terminal && git switch -c fix-typo','$ git push -u origin fix-typo','$ gh pr create --fill']
  .forEach((l,i)=>text(l,130,935+i*52,40,'start'));
text('(fix the typo, add, commit)',990,987,38,'start',GREY);
const gy=1870,s=0.48,head=gy-790*s;
person(280,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cBubble('same steps as at work. branch, push, pull request.',420,1265,{to:[285,head-6],size:44,maxW:460});
cBubble('one small fix. the best first contribution.',1080,1265,{to:[1148,head-6],size:44,maxW:420});
cLabel('an',220,1740,{side:'left'});cLabel('tuan',1210,1740);
signature();
