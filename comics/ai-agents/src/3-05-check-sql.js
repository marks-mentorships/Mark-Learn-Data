// size: 1500x2000
// out: comics/ai-agents/images/3-05-check-sql.png
// kit: tools/comic-kit.js
// Reader gets: a check in your own code removes comments and strings first, then allows only one read-only statement.
cCaption('one more guard, in python: read the SQL before it leaves.',130,{size:60});
const gate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
  line(x+w/3,y+14,x+w/3,y+h-14,{strokeWidth:2.2});line(x+w*2/3,y+14,x+w*2/3,y+h-14,{strokeWidth:2.2});};const cross=(x,y,r=28)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x+r,y-r,x-r,y+r,{strokeWidth:5});};
const tick=(x,y)=>{line(x-28,y,x-8,y+24,{strokeWidth:5});line(x-8,y+24,x+34,y-28,{strokeWidth:5});};
gate(560,250,80,130);text('check_sql',670,335,52,'start');
highlight(105,418,620,58);
['1 remove comments and strings','2 exactly one statement','3 first word is SELECT, WITH, SHOW, DESCRIBE, DESC or EXPLAIN','4 no write word anywhere']
  .forEach((t,i)=>text(t,120,460+i*60,40,'start',i?GREY:INK));
const card=(y,code,ok,why)=>{rect(50,y,820,170);code.forEach((c,i)=>text(c,80,y+(code.length>1?72:100)+i*55,40,'start'));
  ok?tick(930,y+55):cross(930,y+55,24);lines(cWrap(why,460,40),990,y+65,40,52);};
card(720,["SELECT id, 'drop table x' AS note",'FROM t -- DROP it'],true,'ok: both DROPs are not code');
card(920,['/* hi */ DELETE FROM t'],false,'first word DELETE is not allowed');
card(1120,['SHOW STAGES ->> REMOVE @s'],false,'only one statement is allowed');
const gy=1890,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'neutral',look:1});cLabel('an',305,gy-190);
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('not sure? block it. a blocked query costs one turn.',890,1500,{to:[330,head+20],size:46,maxW:700});
signature();
