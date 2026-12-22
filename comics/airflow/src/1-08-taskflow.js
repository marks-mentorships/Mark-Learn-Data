// size: 1500x2000
// out: comics/airflow/images/1-08-taskflow.png
// kit: tools/comic-kit.js
// Reader gets: Calling one task with another task’s result sets the order and passes the value.
cCaption('now the real one. an writes it like three normal functions.',130,{size:60,maxW:1250});
const ft=frame(120,250,1260,710,'editor','bookings_daily.py');
highlight(155,ft+540,520,56);
['@task','def extract():','    return {"rows": 10000}',null,'@task','def transform(data):','    return {**data, "clean": True}',null,'@task','def load(data):','    print(f"Loading {data[\'rows\']} rows")',null,'load(transform(extract()))']
.reduce((y,l)=>{if(l===null)return y+25;text(l,170,y,40,'start');return y+50;},ft+55);
const y=1010;
[['extract',80],['transform',640],['load',1140]].forEach(([n,x])=>{rect(x,y,280,100);text(n,x+140,y+68,46);});
arrow([[365,y+50],[500,y+44],[632,y+50]]);text('{"rows": 10000}',500,y+25,38);
arrow([[925,y+50],[1030,y+44],[1132,y+50]]);
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,look:1});person(1110,gy,{s,mood:'happy',look:-1});
cBubble('one line sets the order and passes the data.',1100,1240,{to:[1105,head],size:46,maxW:560});
cBubble('small data only. more on that later.',400,1340,{to:[340,head],size:46,maxW:560});
cLabel('tuan',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
