// size: 1500x2000
// out: comics/snowflake/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about what else an account can do: share, use open files, ask in words, watch itself and forecast.
cChapter('chapter 4','beyond the table','hoa has a dashboard. the account keeps growing.');
rect(80,920,960,800,{strokeWidth:3.6});
text('snowflake',560,995,56);
const drawer=(x,y,label)=>{rect(x,y,400,180,{strokeWidth:3});line(x+160,y+55,x+240,y+55,{strokeWidth:5});text(label,x+200,y+135,48);};
drawer(130,1040,'sharing'); drawer(580,1040,'open files');
drawer(130,1260,'ai'); drawer(580,1260,'as code');
drawer(130,1480,'alerts');
// the python drawer, half open
rect(580,1480,400,180,{strokeWidth:2,stroke:GREY});
rect(625,1530,400,180,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
line(785,1585,865,1585,{strokeWidth:5});text('python',825,1665,48);
line(580,1480,625,1530,{strokeWidth:2.4});line(980,1480,1025,1530,{strokeWidth:2.4});
const gy=1780,s=0.75;
person(1260,gy,{s,pose:'point',to:[1040,1540],mood:'happy',look:-1});
cLabel('an',1315,gy-200);
signature();
