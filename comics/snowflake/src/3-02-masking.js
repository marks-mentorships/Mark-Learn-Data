// size: 1500x2000
// out: comics/snowflake/images/3-02-masking.png
// kit: tools/comic-kit.js
// Reader gets: a masking policy shows the real value to one role and stars to another, from the same table and the same query.
const tb=(x,y,cw,rh,rows,fs=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x;cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,fs,'middle',i?INK:GREY);c+=cw[j];});});};
cCaption('hoa needs to count customers, but not to read their email addresses.',150,{size:62});
text('SELECT ID, FIRST_NAME, EMAIL FROM WORK.CUSTOMERS_PII',W/2,310,40);
const ids=[['1','Michael'],['2','Shawn'],['3','Kathleen']],w=[140,300,600];
text('as ACCOUNTADMIN',230,385,42,'start');
tb(230,400,w,52,[['ID','FIRST_NAME','EMAIL'],...ids.map((r,i)=>[...r,['michael.1','shawn.2','kathleen.3'][i]+'@example.com'])]);
text('as LEARN_READER',230,675,42,'start');
highlight(680,747,580,150);
tb(230,695,w,52,[['ID','FIRST_NAME','EMAIL'],...ids.map(r=>[...r,'***MASKED***'])]);
lines(["CASE WHEN CURRENT_ROLE() = 'ACCOUNTADMIN'","     THEN val ELSE '***MASKED***' END"],260,965,40,55);
const gy=1850,s=0.55,head=gy-790*s;

person(330,gy,{s,mood:'neutral',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('hoa',280,1650,{side:'left'});cLabel('an',1200,1650);
cBubble('i can still count them: 100.',390,1220,{to:[330,head],size:44,maxW:480});
cBubble('yes. and there\u2019s still only one table.',1080,1220,{to:[1145,head],size:44,maxW:520});
signature();
