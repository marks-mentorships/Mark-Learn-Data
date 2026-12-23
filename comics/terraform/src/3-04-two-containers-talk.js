// size: 1500x2000
// out: comics/terraform/images/3-04-two-containers-talk.png
// kit: tools/comic-kit.js
// Reader gets: on a shared network containers find each other by name, and Terraform waits until the database is ready.
cCaption('one container loads the bookings into the other. they need a road between them.',130,{size:60,maxW:1300});
curve([[120,310],[750,285],[1380,310],[1445,520],[1380,735],[750,760],[120,735],[55,520],[120,310]],{strokeWidth:3,roughness:1});
text('tf-net',750,355,48);
rect(120,390,440,300);text('tf-net-loader',340,445,42);
rect(195,490,290,160,{strokeWidth:2.4});text('bookings.csv',340,585,38);
rect(940,390,440,300);text('tf-net-warehouse',1160,445,42);
cyl(1070,475,180,165);
arrow([[565,550],[750,540],[935,550]],{stroke:BLUE,strokeWidth:5});
text('host:',750,455,40);text('tf-net-warehouse',750,510,38);
rect(1035,655,260,75,{fill:'#fff',fillStyle:'solid'});text('ready?',1130,707,42);
curve([[1230,690],[1247,712],[1275,668]],{strokeWidth:4});
text('healthcheck: asks until the database answers',1420,805,38,'end',GREY);
['1  network and image','2  warehouse starts','3  warehouse is ready','4  loader runs and stops'].forEach((s,i)=>text(s,i<2?160:840,870+(i%2)*50,44,'start'));
frame(60,955,1380,455,'terminal','load_on_a_network');
highlight(130,1311,90,44);
lines(['$ terraform apply','...','Apply complete! Resources: 4 added, 0 changed, 0 destroyed.'],100,1062,38,41);
lines(['$ docker exec tf-net-warehouse psql -U postgres \\','      -c "SELECT count(*) FROM bookings"',' count'],100,1200,38,41);
line(100,1300,225,1300,{strokeWidth:2.4,strokeLineDash:[12,8]});
lines(['   100','(1 row)'],100,1344,38,42);
const gy=1880,s=0.45,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy-50,{s,mood:'neutral',look:-1});
cBubble('one hundred bookings, loaded by apply.',700,1535,{to:[175,head+10],size:40,maxW:520});
cBubble('for a few containers, docker compose is simpler. this is practice.',720,1808,{to:[1310,head-15],size:40,maxW:620});
text('an',140,1935,42);text('tuan',1360,1885,42);
signature();
