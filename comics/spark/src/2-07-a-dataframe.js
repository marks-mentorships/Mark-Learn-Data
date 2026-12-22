// size: 1500x2000
// out: comics/spark/images/2-07-a-dataframe.png
// kit: tools/comic-kit.js
// Reader gets: a DataFrame is a table with named, typed columns; writing the schema yourself avoids guesses.
cCaption('RDDs hold anything. most of the time, an wants a table with columns.',150,{size:62});
frame(100,330,1300,390,'editor');
lines(['schema = """id INT, user_id INT,','          listing_id INT, created_at STRING"""','df = spark.createDataFrame(rows, schema)','df.show()'],150,480,42,62);
const x=150,y=830,cw=[150,230,270,330],rh=78,tw=980;
highlight(x,y+4,tw,rh-8);
rect(x,y,tw,rh*4); line(x,y+rh,x+tw,y+rh,{strokeWidth:2.4});
let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*4,{strokeWidth:1.8,stroke:GREY});});
[['id','user_id','listing_id','created_at'],['43','12','8','2020-01-04'],['44','5','2','2020-01-04'],['45','7','2','2020-01-05']]
  .forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+54,42);c+=cw[j];});});
text('names and',1300,835,42); text('types',1300,885,42);
arrow([[1235,873],[1192,873],[1150,873]],{strokeWidth:2.8});
text('underneath, spark still runs RDDs',W/2,1210,42,'middle',GREY);
const gy=1880,s=0.62,head=gy-790*s;
person(380,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('these look like our bookings. finally, columns!',940,1420,{to:[470,head+30],size:48,maxW:500});
cLabel('an',330,gy-220,{side:'left'});
signature();
