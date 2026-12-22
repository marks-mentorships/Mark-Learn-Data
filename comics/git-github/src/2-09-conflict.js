// size: 1500x2000
// out: comics/git-github/images/2-09-conflict.png
// kit: tools/comic-kit.js
// Reader gets: a merge conflict happens when two branches changed the same line in different ways, and Git asks a person to choose.
cCaption('hoa and bao each asked for a change to revenue. an made one branch for each.',130,{size:60});
highlight(100,816,230,52);
text('$ git merge paid-only',90,330,40,'start'); text('(slides forward)',640,330,38,'start',GREY);
text('$ git merge with-pending',90,390,40,'start');
text('CONFLICT (content): Merge conflict in revenue.sql',90,450,40,'start');
frame(80,500,920,490,'editor','revenue.sql');
['select sum(amount) as revenue','from orders','<<<<<<< HEAD','where status = \'paid\'','=======','where status in (\'paid\', \'pending\')','>>>>>>> with-pending']
  .forEach((l,i)=>text(l,110,630+i*55,40,'start'));
const brace=(a,b)=>{line(1030,a,1055,a,{strokeWidth:2.4});line(1055,a,1055,b,{strokeWidth:2.4});line(1055,b,1030,b,{strokeWidth:2.4});};
brace(705,815); brace(875,975);
text('main, where',1090,750,42,'start'); text('an stands',1090,802,42,'start');
text('the branch',1090,915,42,'start'); text('coming in',1090,967,42,'start');
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'neutral',look:1});
person(750,gy,{s,pose:'think',mood:'unsure'});
person(1270,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('hoa',190,gy-150,{side:'left'}); cLabel('an',795,gy-150); cLabel('bao',1310,gy-150);
cBubble('revenue is paid orders.',260,1300,{to:[235,head-4],size:44,maxW:300});
cBubble('git can\u2019t decide this. people must.',750,1200,{to:[750,head-4],size:44,maxW:330,think:true});
cBubble('i need to see pending ones.',1240,1300,{to:[1265,head-4],size:44,maxW:300});
signature();
