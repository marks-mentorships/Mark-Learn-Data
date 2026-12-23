// size: 1500x2000
// out: comics/sql/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about asking one table for exactly the rows you want.
cChapter('chapter 1','ask one table','a wrong number sends an back to the first line');
const x0=300,y0=950,cw=170,rh=110,g={stroke:GREY,strokeWidth:2};
for(let i=0;i<=5;i++)line(x0+i*cw,y0,x0+i*cw,y0+6*rh,g);
for(let j=0;j<=6;j++)line(x0,y0+j*rh,x0+5*cw,y0+j*rh,g);
rect(x0+cw,y0,cw,6*rh,{strokeWidth:5});
rect(x0,y0+3*rh,5*cw,rh,{strokeWidth:5});
// paper note leaning on the table
add(rc.polygon([[1105,1400],[1350,1350],[1400,1610],[1155,1660]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));
text('24?',1252,1535,90);
ell(1252,1505,215,150,{stroke:BLUE,strokeWidth:4});
line(1100,1665,1430,1665,g);
signature();
