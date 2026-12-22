// size: 1500x2000
// out: comics/snowflake/images/1-06-guardrails.png
// kit: tools/comic-kit.js
// Reader gets: three settings stop a surprise bill: auto-suspend, a statement timeout and a resource monitor.
cCaption('before running anything big, an puts three limits in place',150,{size:62,maxW:1200});
frame(90,300,1320,550,'editor');
highlight(165,474,445,56);
text('ALTER WAREHOUSE LEARN_WH_LOAD SET',140,440,42,'start');
[['AUTO_SUSPEND = 60','stops after 60 idle seconds'],['STATEMENT_TIMEOUT_IN_SECONDS = 600','kills a query after 10 minutes'],['RESOURCE_MONITOR = LEARN_MONITOR;','a quota of 10 credits']].forEach(([c,n],i)=>{
  const y=515+i*120;text('  '+c,140,y,42,'start');text(n,220,y+52,38,'start',GREY);});
const cx=700,cy=1100,R=220,pt=(p,r=R)=>[cx+Math.cos(Math.PI*(1-p))*r,cy-Math.sin(Math.PI*(1-p))*r];
curve(Array.from({length:21},(_,i)=>pt(i/20)),{roughness:0.8});line(cx-R,cy,cx+R,cy);
[0.8,1].forEach(p=>line(...pt(p,R-30),...pt(p,R+25),{strokeWidth:5}));
arrow([[cx,cy],pt(0.25,R-60)],{strokeWidth:3});
text('80%: tell me',pt(0.8)[0]+50,pt(0.8)[1]-15,42,'start');
text('100%: suspend',cx+R+70,cy+8,42,'start');
ell(cx+R,cy,100,90,{stroke:BLUE,strokeWidth:3.4});
text('LEARN_MONITOR',cx,cy+60,42);
const gy=1890,s=0.5,head=gy-790*s;
person(270,gy,{s,pose:'think',mood:'unsure',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cLabel('tuan',230,gy-200,{side:'left'});cLabel('an',1270,gy-200);
cBubble('what\u2019s the default timeout?',370,1295,{to:[280,head],size:46,maxW:400});
cBubble('two days. one bad query could run all weekend.',1030,1295,{to:[1225,head],size:44,maxW:620});
signature();
