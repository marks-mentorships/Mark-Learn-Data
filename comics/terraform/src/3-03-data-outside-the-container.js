// size: 1500x2000
// out: comics/terraform/images/3-03-data-outside-the-container.png
// kit: tools/comic-kit.js
// Reader gets: replacing a container loses what is inside it, so a database keeps its data in a volume, which is its own resource.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});

cCaption('a container can be replaced at any time. so its data must live outside.',130,{size:60,maxW:1300});
frame(80,270,1340,455,'editor','main.tf');
const cx=120,cy=390,lh=45,sz=38;
codeRows(['resource "docker_volume" "data" {'],cx,cy,sz,lh);
codeRows([['name','"tf-warehouse-data"']],cx+36,cy+lh,sz,lh,110);
codeRows(['}','...','  volumes {'],cx,cy+2*lh,sz,lh);
codeRows([['volume_name','docker_volume.data.name'],['container_path','"/var/lib/postgresql"']],cx+72,cy+5*lh,sz,lh,290);
codeRows(['  }'],cx,cy+7*lh,sz,lh);
text('inside the container',1150,480,38,'middle',GREY);text('block: volumes',1150,530,38,'middle',GREY);
rect(180,765,400,110);text('tf-warehouse',380,835,42);
line(170,755,590,885,{strokeWidth:5});line(590,755,170,885,{strokeWidth:5});
rect(920,765,400,110);text('tf-warehouse',1120,835,42);
text('old',130,835,38,'end',GREY);text('new',1370,835,38,'start',GREY);
cyl(660,825,180,140);text('tf-warehouse-data',750,1005,40);
line(920,855,840,880,{strokeWidth:4});
frame(25,1025,1450,535,'terminal','warehouse_volume');
text('$ terraform apply -replace=docker_container.warehouse',55,1140,38,'start');
text('...',55,1184,38,'start');
text('Apply complete! Resources: 1 added, 0 changed, 1 destroyed.',55,1228,38,'start');
text('$ docker exec tf-warehouse psql -U postgres -c "SELECT * FROM bookings"',55,1288,38,'start');
highlight(90,1414,800,42);
[['id','user_id','listing_id','created_at'],['43','9','7','2020-01-03'],['44','5','2','2020-01-04'],['45','5','11','2020-01-06']].forEach((r,i)=>{const y=1332+(i?i*42+28:0);
  text(r[0],i?150:120,y,38,i?'end':'start');text('|',185,y,38);text(r[1],i?355:215,y,38,i?'end':'start');text('|',390,y,38);
  text(r[2],i?605:420,y,38,i?'end':'start');text('|',640,y,38);text(r[3],670,y,38,'start');});
[[100,170],[200,375],[405,625],[655,870]].forEach(([a,b])=>line(a,1353,b,1353,{strokeWidth:2.4,strokeLineDash:[12,8]}));
[185,390,640].forEach(x=>text('+',x,1366,38));
text('(3 rows)',100,1532,38,'start');
const gy=1935,s=0.46,head=gy-790*s;
person(220,gy,{s,mood:'happy',look:1});
cBubble('new container, old data. row 44 is still here!',850,1755,{to:[285,head+40],size:48,maxW:620});
cLabel('an',220-70*s,gy-380*s,{side:'left'});
signature();
