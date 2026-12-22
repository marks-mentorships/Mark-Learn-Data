// size: 1500x2000
// out: comics/git-github/images/4-06-bisect.png
// kit: tools/comic-kit.js
// Reader gets: git bisect finds the commit that broke something by testing the middle one and dropping half each time.
cCaption('the city targets no longer add up. eighteen commits, and one of them is guilty.',140,{size:60});
const X=i=>112+i*75,Y=450;
line(X(0),Y,X(17),Y);
for(let i=0;i<18;i++)ell(X(i),Y,50,50,{fill:'#fff',fillStyle:'solid'});
[[8,1],[12,2],[10,3],[11,4]].forEach(([i,n])=>text(String(n),X(i),Y+14,40));
ell(X(11),Y,86,86,{stroke:BLUE,strokeWidth:3.6});
text('#10 good',60,385,40,'start');text('#27 bad',1440,385,40,'end');
[['1','#18','ok: 330 = 330'],['2','#22','bad: 504, total says 494'],['3','#20','ok: 437 = 437'],['4','#21','bad: 462, total says 452']]
  .forEach((r,i)=>r.forEach((c,j)=>text(c,[100,170,290][j],580+i*58,42,'start')));
['$ git bisect start','$ git bisect bad','$ git bisect good aea8b2a'].forEach((l,i)=>text(l,100,860+i*56,42,'start'));
text('run ./check.sh, mark good or bad, repeat',100,1030,40,'start',GREY);
highlight(80,1070,880,66);
text('b1b24cd Add cantho target (#21)',100,1118,46,'start');text('the first bad commit',100,1172,40,'start',GREY);
text('$ git bisect reset',1000,905,42,'start');text('always finish',1000,960,38,'start',GREY);text('with this',1000,1005,38,'start',GREY);
const gy=1850,s=0.6,head=gy-790*s;
person(1100,gy,{s,mood:'happy',look:-1});
cBubble('four tests instead of eighteen.',600,1380,{to:[1092,head-6],size:50,maxW:480});
cLabel('an',1170,1710);
signature();
