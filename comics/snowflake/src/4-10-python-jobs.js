// size: 1500x2000
// out: comics/snowflake/images/4-10-python-jobs.png
// kit: tools/comic-kit.js
// Reader gets: whole python programs run on snowflake too: a code bundle packs the files, and one SQL statement runs them on a warehouse.
cCaption('tuan has a small python program. an packs it into a code bundle.',150,{size:60,maxW:1200});
const n0=svg.childElementCount;
rect(100,375,310,200); rect(430,375,260,200);
text('code_bundle.yml',255,430,38); text('how to run it',255,485,38,'middle',GREY);
text('main.py',560,430,40); text('the work',560,485,38,'middle',GREY);
rect(90,520,620,240,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
text('ORDER_REPORT',400,660,52);
arrow([[730,640],[830,600],[940,630]],{stroke:BLUE,strokeWidth:3.6});
rect(960,530,460,220); text('warehouse',1190,625,46); text('LEARN_WH',1190,695,46);
const y0=frame(190,855,1120,215,'editor');
lines(["EXECUTE CODE BUNDLE WORK.ORDER_REPORT","  ENTRYPOINT = 'main.py:run';"],240,y0+58,40,56);
highlight(620,1175,260,54);
rect(540,1095,420,150); line(540,1165,960,1165,{strokeWidth:2.4});
text('RETURN_VALUE',750,1145,40,'middle',GREY); text('99 orders',750,1217,44);
text('pyspark jobs can use a warehouse too, with snowpark connect',750,1300,38,'middle',GREY);
const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform','translate(0,-80)');[...svg.children].slice(n0).forEach(e=>g.appendChild(e));svg.appendChild(g);
const gy=1900,s=0.44,head=gy-790*s;
person(370,gy,{s,pose:'think',mood:'neutral',look:1});
person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',325,gy-190,{side:'left'}); cLabel('an',1175,gy-190);
cBubble('no server to\nlook after?',300,1355,{to:[368,head],size:44,maxW:460});
cBubble('none. it runs next to the data\nand then stops.',1030,1355,{to:[1128,head],size:44,maxW:760});
signature();
