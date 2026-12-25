// size: 1500x2000
// out: comics/index-vs-partition/images/1-09-the-filter-decides.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: each of the three mostly helps questions that filter on its own column, and a function around that column may switch the help off.
cCaption('each one mostly helps questions that\nfilter on its own column.',150,{size:64,maxW:1440});
const X=[425,778,1131],Yr=[525,850,1175],all=[1,2,3,4,5,6,7,8];
[['an index','on user_id','in Postgres'],['a partition','by month','in BigQuery'],['clustered','by city','in Snowflake']].forEach((h,i)=>{text(h[0],X[i]+150,355,48);text(h[1],X[i]+150,407,42);text(h[2],X[i]+150,460,38,'middle',GREY);});
[['guest 12','user_id = 12'],['february 10','created_at ...'],['Da Nang','city_name = ...']].forEach((q,j)=>{text(q[0],45,Yr[j]+95,50,'start');text('WHERE '+q[1].split(' ')[0],45,Yr[j]+155,38,'start',GREY);});
const cell=[[[1,2,3],all,all],[all,[4],[1,2,3,5,6,7,8]],[all,all,[2,3]]];
cell.forEach((r,j)=>r.forEach((o,i)=>{const good=i===j;
  cabinet(X[i],Yr[j],300,200,4,2,{open:o,sw:2,gap:12,knob:false});
  text('opens '+o.length+' of 8',X[i]+150,Yr[j]+252,good?46:42,'middle',good?INK:GREY);
  if(good)rect(X[i]-16,Yr[j]-18,332,302,{strokeWidth:7});}));
line(35,482,1450,482,{strokeWidth:2.4});
text('careful: a function around the column may switch the help off.',750,1600,46);
highlight(330,1642,840,86);text("WHERE lower(city_name) = 'da nang'",750,1702,46);
text('our 400 bookings in 8 drawers. each table has only one of the three.',750,1810,38,'middle',GREY);
signature();
