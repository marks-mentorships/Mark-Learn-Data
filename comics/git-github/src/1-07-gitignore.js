// size: 1500x2000
// out: comics/git-github/images/1-07-gitignore.png
// kit: tools/comic-kit.js
// Reader gets: .gitignore lists files Git should leave alone, such as passwords, logs and exports, and you commit that list too.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('one file holds the warehouse password. it must never go into the history.',150,{size:62,maxW:1200});
const st=(x,y,n)=>{rect(x,y,55,62,{strokeWidth:2});rect(x+55,y,55,62,{strokeWidth:2});text('?',x+27,y+45,40);text('?',x+82,y+45,40);text(n,x+130,y+45,40,'start');};
text('git status -s',240,450,40);text('before',240,500,38,'middle',GREY);
['.env','export.log','exports/','notes.txt'].forEach((n,i)=>st(60,550+i*95,n));
pg(520,420,370,510);text('.gitignore',705,500,46);line(550,530,860,530,{strokeWidth:2});
highlight(565,568,140,64);
lines(['.env','*.log','exports/','notes.txt'],580,615,46,85);
text('git status -s',1200,450,40);text('after',1200,500,38,'middle',GREY);
st(1040,550,'.gitignore');
arrow([[410,730],[455,710],[505,730]]);arrow([[905,730],[955,710],[1010,730]]);
text('it only works on files git does not track yet.',W/2,1060,40,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(750,gy,{s,pose:'think',mood:'unsure'});
cBubble('and if a password was already committed?',350,1260,{to:[700,head],size:46,maxW:420});
cBubble('then change the password. the old commit still has it.',1170,1300,{to:[825,head+60],size:44,maxW:470,think:true});
cLabel('an',815,1730);
signature();
