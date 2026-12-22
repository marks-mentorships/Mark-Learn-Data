// size: 1500x2000
// out: comics/spark/images/2-08-filter-select-withcolumn.png
// kit: tools/comic-kit.js
// Reader gets: filter keeps rows, select keeps columns, withColumn adds one, and each returns a new DataFrame.
cCaption('three small steps, chained into one',170,{size:66});
frame(70,300,1360,490,'editor');
lines(['(df','  .filter(col("listing_id") == 2)','  .select("id", "user_id")','  .withColumn("source", lit("app"))','  .show())'],120,450,44,72);
['keep rows','keep columns','add a column'].forEach((n,i)=>{const y=522+i*72;
  arrow([[1060,y-14],[1020,y-14],[975,y-14]],{strokeWidth:2.6});text(n,1085,y,44,'start',GREY);});
const x=300,y=880,cw=[220,340,340],rh=80,tw=900;
highlight(x+560,y+4,340,rh*3-8);
rect(x,y,tw,rh*3); line(x,y+rh,x+tw,y+rh,{strokeWidth:2.4});
[x+220,x+560].forEach(c=>line(c,y,c,y+rh*3,{strokeWidth:1.8,stroke:GREY}));
[['id','user_id','source'],['44','5','app'],['45','7','app']].forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+55,46);c+=cw[j];});});
const gy=1880,s=0.65,head=gy-790*s;
person(400,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('still lazy. only show() makes it run.',940,1360,{to:[480,head+20],size:50,maxW:480});
cLabel('an',350,gy-240,{side:'left'});
signature();
