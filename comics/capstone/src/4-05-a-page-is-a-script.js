// size: 1500x2000
// out: comics/capstone/images/4-05-a-page-is-a-script.png
// kit: tools/comic-kit.js
// Reader gets: a Streamlit page is a Python file that runs again from the top each time somebody changes a filter.
cCaption('hoa and bao will not write SQL. they need a page.',140,{size:62,maxW:1100});
let ty=frame(30,420,640,720,'browser','localhost:8501');
text('Homestay revenue',60,ty+80,50,'start');
text('City',60,ty+180,42,'start');rect(170,ty+135,300,66);text('Hanoi',195,ty+182,42,'start');
line(420,ty+158,436,ty+178);line(436,ty+178,452,ty+158);
text('Revenue',60,ty+290,40,'start',GREY);text('Paid bookings',400,ty+290,40,'start',GREY);
highlight(52,ty+318,278,76);text('$461,677',60,ty+376,62,'start');text('1,861',400,ty+376,62,'start');
curve([[70,ty+580],[170,ty+550],[260,ty+565],[350,ty+510],[450,ty+525],[620,ty+440]]);
ty=frame(720,420,750,400,'editor','dashboard/app.py');
['choice = st.selectbox("City", ...)','frame = daily_revenue(...)','left.metric("Revenue", ...)','st.line_chart(frame, ...)']
 .forEach((s,i)=>text(s,745,ty+80+i*75,38,'start'));
arrow([[475,645],[560,560],[640,390],[700,420],[738,540]],{stroke:BLUE,strokeWidth:4});
text('runs again from the top',690,345,40,'start');
cCaption('daily_revenue reads mart_daily_revenue',900,{size:38,maxW:600,x:1095,color:GREY});
text('whole quarter loaded',1095,1020,38,'middle',GREY);
const gy=1900,s=0.42,head=gy-790*s;
person(150,gy,{s,pose:'point',to:[330,1560],mood:'happy'});person(1150,gy,{s,mood:'happy',look:-1});
text('hoa',150,gy+75,46);text('an',1150,gy+75,46);
cBubble('i pick hanoi, and everything changes.',540,1340,{to:[160,head],size:44,maxW:440});
cBubble('it opens the warehouse, reads, and closes it.',1110,1330,{to:[1148,head],size:44,maxW:460});
signature();
