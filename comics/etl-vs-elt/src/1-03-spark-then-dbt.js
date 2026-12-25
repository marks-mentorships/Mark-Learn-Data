// size: 1500x2000
// out: comics/etl-vs-elt/images/1-03-spark-then-dbt.png
// kit: tools/comic-kit.js
// Reader gets: in ETL the data is cleaned on other machines, here with Spark. Only the clean table is loaded, and dbt starts from there.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};
// tab(x,y,cols,rows): a table with a header line. cols = [[name, x offset, 'end'?]]
const tab=(x,y,w,cols,rows,o={})=>{const z=o.size||42,rh=o.rh||62;rect(x,y,w,rh*(rows.length+1)+14,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
  line(x,y+rh+4,x+w,y+rh+4,{strokeWidth:2.4});
  cols.forEach(([n,dx,a])=>text(n,x+dx,y+rh*0.72,z*0.95,a||'start',GREY));
  rows.forEach((r,j)=>r.forEach((v,i)=>text(String(v),x+cols[i][1],y+4+rh*(j+1)+rh*0.72,z,cols[i][2]||'start',(o.grey||[]).includes(j)?GREY:INK)));return y+rh*(rows.length+1)+14;};

// a loose strip of paper with one row on it, turned by a few degrees
const strip=(s,cx,cy,w,deg)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');const r=rect(cx-w/2,cy-34,w,68,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'}),t=text(s,cx,cy+14,42);
  g.setAttribute('transform','rotate('+deg+' '+cx+' '+cy+')');svg.appendChild(g);g.appendChild(r);g.appendChild(t);};
cCaption('tuan\u2019s plan is ETL. clean the files first, then load the result.',140,{size:62,maxW:1200});
text('bookings.csv',45,425,46,'start');
tab(40,450,415,[['id',95,'end'],['state',125]],[[365,'checked_in'],[366,'cancelled'],[367,'checked_out'],[368,'confirmed']]);
text('400 rows',240,825,42,'middle',GREY);
arrow([[463,610],[486,604],[512,610]],{strokeWidth:3.4});
text('Spark',680,390,54);
rect(520,415,320,440,{strokeWidth:3.4});
[0,1,2].forEach(i=>{rect(560,445+i*105,240,82,{strokeWidth:2.8});text('machine '+(i+1),680,500+i*105,42);});
text('share the work',680,815,38,'middle',GREY);
cyl(980,340,470,800,{strokeWidth:3.6});
openDoor(980,520,260,95);
arrow([[850,635],[930,628],[1010,635]],{strokeWidth:3.4});
highlight(1038,540,374,64);
text('finished_stays',1225,588,48);
tab(1025,620,400,[['id',88,'end'],['state',114]],[[367,'checked_out']]);
text('310 rows',1225,805,42,'middle',GREY);
arrow([[1225,830],[1220,870],[1225,915]],{strokeWidth:3.2});
text('dbt starts here',1225,970,46);
text('the warehouse',1225,1205,44,'middle',GREY);
strip('365 checked_in',650,960,350,-7);strip('368 confirmed',755,1055,340,5);strip('366 cancelled',560,1130,340,-4);
text('90 rows stay outside',650,1240,46);
const gy=1840,s=0.72;
person(230,gy,{s,look:1,mood:'happy'});
cBubble('only finished stays count as revenue. why load the rest?',760,1480,{to:[285,gy-700*s],size:50,maxW:560});
cLabel('tuan',290,gy-200*s);
signature();
