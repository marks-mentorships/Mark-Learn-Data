// size: 1500x2000
// out: comics/git-github/images/3-05-pull-request.png
// kit: tools/comic-kit.js
// Reader gets: a pull request asks to merge your branch into main and gives the team one page to look at it first.
rc.getDefaultOptions().curveFitting=1;
cCaption('they agree on a rule: nobody pushes to main. every change starts as a request.',140,{size:60,maxW:1250});
const t=frame(80,290,1340,610,'terminal');
[['$ git switch main',INK],['$ git pull',INK],['$ git switch -c add-new-guests',INK],['(write new_guests.sql, add, commit)',GREY],['$ git push -u origin add-new-guests',INK],
 ['$ gh pr create --title "Add new guests report" \\',INK],['    --body "Counts new users per day."',INK]]
 .forEach(([s,c],i)=>text(s,130,t+70+i*70,38,'start',c));
const b=frame(80,950,1090,390,'browser','our-team/booking-reports/pull/1');
highlight(125,b+30,690,76);
text('Add new guests report #1',140,b+85,54,'start');
text('main',140,b+185,40,'start');arrow([[500,b+172],[380,b+166],[260,b+172]]);text('add-new-guests',520,b+185,40,'start');
line(80,b+235,1170,b+235,{strokeWidth:2});
[['conversation',270],['checks',600],['files changed',930]].forEach(([n,x])=>{text(n,x,b+292,40);});
const gy=1900,s=0.55,head=gy-790*s;
person(1270,gy,{s,mood:'happy',look:-1});cLabel('an',1315,gy-200);
cBubble('it is a question: may this branch join main?',640,1560,{to:[1230,head-5],size:48,maxW:520});
signature();
