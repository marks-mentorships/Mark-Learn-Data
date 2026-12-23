// size: 1500x2000
// out: comics/sql/images/3-03-the-not-in-trap.png
// kit: tools/comic-kit.js
// Reader gets: NOT IN returns nothing at all when its list holds a NULL, so take the NULLs out first.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('hoa wants to thank users who bring friends, and nudge the rest. who never referred anybody?',110,{size:60,maxW:1480});
const n0=svg.children.length;
frame(30,280,1025,240,'editor','trap.sql');
lines(['SELECT name','FROM users','WHERE id NOT IN (SELECT referred_by FROM users);'],55,395,38,48);
tbl(1085,300,[370],52,[['name']],'l');
text('0 rows, no error',1270,410,44);
// the list from the subquery, as a bag
curve([[230,575],[140,600],[60,700],[90,780],[300,800],[510,780],[540,700],[460,600],[370,575]],{strokeWidth:3.4});
line(230,575,370,575,{strokeWidth:3.4});
['1','2','3','4','5','6'].forEach((n,i)=>text(n,160+i*56,665,42));
['7','8','10','11'].forEach((n,i)=>text(n,130+i*62,740,42));
text('NULL',435,742,42,'middle',GREY);
ell(435,728,140,78,{stroke:BLUE,strokeWidth:4});
['23 users came on their own:','referred_by is NULL'].forEach((t,i)=>text(t,610,610+i*46,40,'start'));
['is 9 different from an unknown number?','nobody can say. so: no row'].forEach((t,i)=>text(t,610,718+i*46,38,'start',GREY));
frame(30,830,1025,330,'editor','repaired.sql');
const q='                 WHERE referred_by IS NOT NULL)';
highlight(307,1057,652,48);
lines(['SELECT name','FROM users','WHERE id NOT IN (SELECT referred_by FROM users',q,'ORDER BY id;'],55,945,38,48);
tbl(1085,850,[370],50,[['name'],['Isabel Cruz'],['Lena Fischer'],['Minh Do'],['...']],'l');
text('30 rows',1270,1150,42,'middle',GREY);
text('NOT EXISTS has no such trap',55,1210,40,'start',GREY);
// move the middle of the page up, clear of the caption and the bubbles
[...svg.children].slice(n0).forEach(e=>e.setAttribute('transform','translate(0,-35)'));
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'unsure',look:1});
person(1360,gy,{s,pose:'think',mood:'neutral',look:-1});
cLabel('hoa',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('zero? everybody brought a friend?',400,1340,{to:[165,head],size:46,maxW:420});
cBubble('no. one NULL in the list, and nothing gets through.',1085,1340,{to:[1340,head],size:44,maxW:470});
signature();
