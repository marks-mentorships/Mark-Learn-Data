// size: 1500x2000
// out: comics/snowflake/images/1-07-roles.png
// kit: tools/comic-kit.js
// Reader gets: access goes to roles, not people, and a reader needs a privilege at every level: database, schema, table and warehouse.
cCaption('nobody gets access directly. a role holds it, and the role needs every step.',150,{size:60,maxW:1250});
rect(60,320,890,630);text('database LEARN_SNOWFLAKE',90,395,42,'start');
rect(110,470,780,440);text('schema RAW',140,545,42,'start');
rect(170,640,660,220);text('tables',200,720,42,'start');
rect(1010,320,430,220);text('warehouse',1225,385,42);text('LEARN_WH',1225,440,42);
highlight(1050,936,360,60);
const tags=[[720,355,'USAGE'],[690,505,'USAGE'],[600,680,'SELECT'],[1150,465,'USAGE']];
[[[1170,790],[870,385]],[[1165,820],[842,535]],[[1170,850],[778,710]],[[1235,760],[1225,527]]].forEach(([a,b])=>{
  line(...a,...b,{strokeWidth:2.2});
  const d=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d,at=(k,o=0)=>[a[0]+ux*k-uy*o,a[1]+uy*k+ux*o];
  ell(...a,34,34,{strokeWidth:5});line(...at(16),...at(90),{strokeWidth:6});[68,86].forEach(k=>line(...at(k),...at(k,20),{strokeWidth:5}));});
tags.forEach(([x,y,t])=>{const tw=t==='SELECT'?176:150;rect(x,y,tw,60,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text(t,x+tw/2,y+43,38);});
ell(1235,825,150,150,{strokeWidth:6});
text('LEARN_READER',1230,980,44);
lines(['GRANT SELECT ON FUTURE TABLES IN SCHEMA RAW','  TO ROLE LEARN_READER;'],120,1060,42,62);
const gy=1890,s=0.5,head=gy-790*s;
person(270,gy,{s,pose:'think',mood:'unsure',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cLabel('tuan',230,gy-200,{side:'left'});cLabel('an',1270,gy-200);
cBubble('the schema is still empty.',370,1270,{to:[280,head],size:46,maxW:400});
cBubble('FUTURE TABLES covers\neach table i create later.',1040,1270,{to:[1220,head],size:44,maxW:620});
signature();
