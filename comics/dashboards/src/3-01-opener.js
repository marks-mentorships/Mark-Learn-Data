// size: 1500x2000
// out: comics/dashboards/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about turning a script into a web page that others can use on their own.
cChapter('chapter 3','a page linh can open','a python script becomes a web page');
frame(70,1100,560,460,'editor','revenue_app.py');
[[110,1240,380],[110,1300,470],[160,1360,330],[160,1420,400],[110,1480,290]].forEach(([x,y,w])=>curve([[x,y],[x+w*0.3,y-9],[x+w*0.6,y+8],[x+w,y-3]],{stroke:GREY,strokeWidth:2.6}));
arrow([[660,1330],[730,1310],[810,1330]],{stroke:BLUE,strokeWidth:4});
frame(840,1100,590,460,'browser');
text('City',890,1228,44,'start');
rect(890,1260,490,80);text('Hanoi',920,1315,44,'start');line(1310,1290,1330,1310);line(1330,1310,1350,1290);
text('$394,020',1135,1480,100);
signature();
