// size: 1500x2000
// out: comics/dashboards/images/4-05-a-robot-reader.png
// kit: tools/comic-kit.js
// Reader gets: AppTest runs the app without a browser, so a test can pick a city and read the number.
cCaption('clicking through the page after every change gets boring. a test does it instead.',150,{size:60,maxW:1250});
highlight(120,826,430,60);
frame(40,340,1000,720,'editor','test_app.py');
['from streamlit.testing.v1 import AppTest','','def test_da_nang():','    at = AppTest.from_file("revenue_app.py").run()','    at.selectbox(key="city").select("Da Nang").run()','    assert not at.exception','    assert at.metric[0].value == "$316,520"'].forEach((l,i)=>text(l,70,480+i*77,38,'start'));
// dashed page: it only exists in memory
const dash=(x1,y1,x2,y2)=>{const n=Math.round(Math.hypot(x2-x1,y2-y1)/45);for(let i=0;i<n;i++)line(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,x1+(x2-x1)*(i+0.6)/n,y1+(y2-y1)*(i+0.6)/n,{strokeWidth:2.6,roughness:0.5});};
dash(1090,340,1480,340);dash(1480,340,1480,1070);dash(1480,1070,1090,1070);dash(1090,1070,1090,340);
text('revenue_app.py',1285,400,38);text('in memory,',1285,450,38,'middle',GREY);text('no browser',1285,498,38,'middle',GREY);
text('1 run',1130,580,40,'start');
text('City',1130,655,38,'start',GREY);rect(1130,675,310,80,{strokeWidth:2.4});text('Da Nang',1155,729,42,'start');
text('2 select Da Nang',1130,810,40,'start');
text('Paid revenue',1130,890,38,'start',GREY);text('$316,520',1130,965,64,'start');
text('3 read $316,520',1130,1035,40,'start');
arrow([[955,706],[1030,600],[1118,568]]);
arrow([[930,775],[1030,745],[1118,720]],{stroke:BLUE});
arrow([[1115,975],[980,1000],[830,955]]);
frame(40,1100,600,170,'terminal');text('1 passed',80,1232,44,'start');
text('without .run() after .select(), you still read the old page',W/2,1350,40,'middle',GREY);
text('it cannot see an ugly chart. look at the page too.',W/2,1410,40,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('it clicks, it reads, it never gets bored.',900,1620,{to:[345,head],size:48,maxW:520});
cLabel('an',345,1770);
signature();
