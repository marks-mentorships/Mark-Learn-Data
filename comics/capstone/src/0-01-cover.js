// size: 1500x2000
// out: comics/capstone/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this comic follows one booking from the app to a page the whole company reads.
text('the capstone,',W/2,230,120);text('drawn',W/2,380,120);
text('one stack, from end to end. a comic in four chapters',W/2,480,50,'middle',GREY);
rect(50,800,310,150);text('booking 44',205,890,48);
arrow([[375,875],[475,875]]);
cyl(495,710,400,340);text('homestay.duckdb',695,920,40);
arrow([[910,875],[1005,875]]);
const by=frame(1020,710,440,340,'browser');
highlight(1060,by+140,360,86);
text('Revenue',1240,by+90,52);text('$1,200,000',1240,by+205,66);
const g={stroke:GREY,strokeWidth:2.6};
// gear
ell(930,1280,130,130,g);ell(930,1280,46,46,g);
for(let i=0;i<8;i++){const a=i*Math.PI/4;line(930+65*Math.cos(a),1280+65*Math.sin(a),930+95*Math.cos(a),1280+95*Math.sin(a),{stroke:GREY,strokeWidth:9});}
// clock
ell(1270,1440,180,180,g);line(1270,1440,1270,1380,g);line(1270,1440,1312,1462,g);
// ruler
rect(830,1630,460,80,g);for(let i=1;i<15;i++)line(830+i*30,1630,830+i*30,1630+(i%5?22:40),{stroke:GREY,strokeWidth:2,roughness:0.8});
const gy=1840,s=0.72;
person(330,gy,{s,pose:'point',mood:'happy',look:1,to:[560,1370]});
text('an',330,gy+85,56);
signature();
