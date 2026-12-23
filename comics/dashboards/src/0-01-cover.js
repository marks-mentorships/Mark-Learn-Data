// size: 1500x2000
// out: comics/dashboards/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about turning a table into a dashboard that people trust.
// tb: sketched table, one text() per cell; cols = [name, width, 'end' for numbers]
const tb=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al],i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const tx=al==='end'?cx+cw-18:cx+18,an=al==='end'?'end':'start';text(n,tx,y+rh*0.7,sz,an,GREY);
    rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,an));cx+=cw;});return y+h;};
text('dashboards and metrics,',W/2,230,120);
text('drawn',W/2,370,120);
text('from a table to a number people trust',W/2,490,56,'middle',GREY);
text('fct_bookings',80,635,46,'start');
tb(80,660,[['booking_id',240,'end'],['status',160],['amount',160,'end']],[['1','paid','600'],['2','paid','180'],['3','paid','1150']],38,66);
arrow([[360,924],[250,1060],[620,1062],[1010,1060],[1170,1150],[1010,1242],[620,1240],[240,1244],[250,1450],[465,1560]],{stroke:BLUE,strokeWidth:3.6});
[['definition',270,1060],['query',660,1060],['chart',1020,1060],['app',1020,1240],['test',660,1240],['owner',270,1240]].forEach(([s,x,y])=>{
  rect(x-120,y-42,240,84,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(s,x,y+16,46);});
highlight(580,1612,465,100);
frame(480,1380,660,420,'browser','Homestay revenue');
text('Paid revenue',810,1570,52,'middle',GREY);
text('$1,200,000',810,1692,92);
person(1330,1850,{s:0.55,pose:'point',look:-1,mood:'happy',to:[1130,1660]});
text('an',1330,1900,44);
text('a comic in the marklearndata.com series',650,1940,40,'middle',GREY);
signature();
