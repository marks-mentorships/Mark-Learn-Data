// size: 1500x2000
// out: comics/airflow/images/2-09-catchup.png
// kit: tools/comic-kit.js
// Reader gets: With catchup on, Airflow creates one run for every window missed since the start date.
cCaption('an switches on nightly_revenue on april 13. its start date is april 10.',140,{size:62,maxW:1200});
text('nightly_revenue',W/2,345,50);
const day=(x,y,d,on)=>{rect(x,y,270,170,on?{}:{stroke:GREY,strokeLineDash:[16,14]});text(d,x+135,y+65,46,'middle',on?INK:GREY);
  if(on){line(x+95,y+115,x+125,y+145,{strokeWidth:6});line(x+125,y+145,x+180,y+90,{strokeWidth:6});}
  else text('no run',x+135,y+130,40,'middle',GREY);};
highlight(90,400,320,62);
text('catchup=True',100,445,46,'start');
[0,1,2].forEach(i=>day(100+i*320,480,'apr '+(10+i),true));
text('3 runs',1240,585,54);
text('catchup=False',100,745,46,'start');
[0,1,2].forEach(i=>day(100+i*320,780,'apr '+(10+i),i==2));
text('1 run',1240,885,54);
text('one run per day, midnight to midnight',W/2,1030,42,'middle',GREY);
text('False is the default in airflow 3',W/2,1085,42,'middle',GREY);
rect(160,1135,1180,100,{strokeWidth:4}); text('start date years ago + catchup=True = a flood of runs',W/2,1198,40);
const gy=1900,s=0.62,head=gy-790*s;
person(1170,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('an',1225,gy-230);
cBubble('true fills the gap. false starts from the latest day.',600,1450,{to:[1110,head+20],size:48,maxW:500});
signature();
