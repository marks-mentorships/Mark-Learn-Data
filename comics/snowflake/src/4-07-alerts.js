// size: 1500x2000
// out: comics/snowflake/images/4-07-alerts.png
// kit: tools/comic-kit.js
// Reader gets: an alert checks a condition on a schedule and acts only when the condition returns a row.
cCaption("an can't watch the tables all day. an alert does the checking.",150,{size:60,maxW:1200});
highlight(555,625,300,50);
const y0=frame(130,310,1240,430,'editor');
lines(["CREATE ALERT WORK.ORDERS_ALERT","  WAREHOUSE = LEARN_WH","  SCHEDULE = '60 MINUTE'","  IF (EXISTS (SELECT 1 FROM RAW.RAW_ORDERS","              HAVING COUNT(*) > 50))","  THEN INSERT INTO WORK.ALERT_LOG ..."],190,y0+66,40,54);
const n0=svg.childElementCount;
// bell
curve([[260,1060],[300,1040],[310,930],[380,880],[450,930],[460,1040],[500,1060]]);
line(260,1060,500,1060); ell(380,1085,44,40); ell(380,868,26,26);
text('99 > 50',380,1170,52);
arrow([[520,990],[700,940],[890,990]],{stroke:BLUE,strokeWidth:3.6});
rect(930,860,360,290); line(975,860,975,1150,{strokeWidth:2});
text('ALERT_LOG',1135,925,44); line(975,950,1290,950,{strokeWidth:2});
text('99',1135,1030,50); line(1000,1080,1265,1080,{strokeWidth:1.4,stroke:GREY});
const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform','translate(0,-90)');[...svg.children].slice(n0).forEach(e=>g.appendChild(e));svg.appendChild(g);
const gy=1880,s=0.46,head=gy-790*s;
person(370,gy,{s,pose:'think',mood:'neutral',look:1});
person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',325,gy-200,{side:'left'}); cLabel('an',1175,gy-200);
cBubble('does it run right now?',390,1285,{to:[378,head],size:46,maxW:460});
cBubble('not yet. new alerts are suspended. EXECUTE ALERT tries it once.',1050,1285,{to:[1125,head],size:44,maxW:620});
signature();
