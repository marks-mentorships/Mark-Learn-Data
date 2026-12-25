// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-04-inside-parquet.png
// kit: tools/comic-kit.js
// Reader gets: a Parquet file is cut into row groups. Inside a row group each column has its own column chunk. A footer at the end says where everything is.
cCaption('what is inside the small one? think of a chest: shelves and drawers.',150,{size:64,maxW:1250});
const R=[[41,'2019-12-31','Da Lat','5,400,000'],[42,'2019-12-31','Hanoi','3,000,000'],[43,'2020-01-04','Hanoi','3,000,000'],[44,'2020-01-04','Hanoi','1,500,000']];
const cw=[150,300,220,300],x=390;let cx=x;
// the table
rect(x,330,970,370,{strokeWidth:3.2});line(x,400,x+970,400,{strokeWidth:2.6});
['id','created_at','city_name','amount_vnd'].forEach((n,j)=>{text(n,cx+cw[j]/2,382,42,'middle',GREY);R.forEach((r,i)=>text(String(r[j]),j===3?cx+cw[j]-42:cx+cw[j]/2,455+i*68+(i>1?6:0),46,j===3?'end':'middle'));cx+=cw[j];});
line(x-60,548,x+1030,548,{strokeWidth:3,strokeLineDash:[18,14],roughness:0.6});
text('cut 1: rows',300,562,46,'end');
arrow([[875,715],[875,745],[875,785]],{strokeWidth:4});
text('cut 2: columns',915,765,46,'start');
// the chest
const y=820,rh=310;highlight(x+682,y+12,276,rh-24);
rect(x,y,970,2*rh+120,{strokeWidth:5});line(x,y+rh,x+970,y+rh,{strokeWidth:5});line(x,y+2*rh,x+970,y+2*rh,{strokeWidth:5});
cx=x;cw.forEach((c,j)=>{if(j)line(cx,y,cx,y+2*rh,{strokeWidth:3});
  [0,1].forEach(k=>{text(['id','created_at','city_name','amount_vnd'][j],cx+c/2,y+k*rh+52,40,'middle',GREY);
    [0,1].forEach(i=>text(String(R[k*2+i][j]),j===3?cx+c-42:cx+c/2,y+k*rh+125+i*66,46,j===3?'end':'middle'));ell(cx+c/2,y+k*rh+rh-42,38,24,{strokeWidth:2.8});});cx+=c;});
text('footer: where everything is',x+485,y+2*rh+76,52);
[0,1].forEach(k=>{text('row group '+(k+1),320,y+k*rh+rh/2+14,46,'end');text('a shelf',320,y+k*rh+rh/2+72,42,'end',GREY);line(332,y+k*rh+rh/2,378,y+k*rh+rh/2,{strokeWidth:3});});
arrow([[1412,1638],[1452,1300],[1372,1010]],{strokeWidth:4,stroke:BLUE});
text('a drawer: one column chunk',1440,1700,50,'end');
lines(['a small example. our big file has 82 groups of up to 122,880 rows,','measured on one laptop, 10 million made-up bookings.'],W/2,1800,38,54,'middle',GREY);
signature();
