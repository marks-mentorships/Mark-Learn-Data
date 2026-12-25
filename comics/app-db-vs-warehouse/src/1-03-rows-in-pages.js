// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-03-rows-in-pages.png
// kit: tools/comic-kit.js
// Reader gets: a row store keeps all the columns of one booking side by side, and packs whole bookings into pages, usually 8 KB each.
cCaption('the app database keeps each booking whole, and packs bookings into pages.',160,{maxW:1240});
// the pile, then the front page
[[150,48],[100,32],[50,16]].forEach(([dx,dy])=>rect(60+dx,360+dy,1190,1010,{fill:'#fff',fillStyle:'solid',strokeWidth:3}));
rect(60,360,1190,1010,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
text('one page, 8 KB',100,440,56,'start');text('about 68 bookings',1210,440,48,'end');
const rows=[[42,21,'web','checked_out','3,000,000'],[43,12,'web','checked_out','3,000,000'],[44,5,'web','checked_out','1,500,000'],[45,9,'ios','cancelled','1,800,000'],[46,28,'web','checked_out','6,600,000'],[47,27,'android','checked_out','2,400,000'],[48,34,'android','checked_out','2,800,000']];
const cols=[['id',168,'end'],['user_id',335,'end'],['platform',375,'start'],['state',572,'start'],['amount_vnd',1095,'end']];
cols.forEach(([n,x,a])=>text(n,x,530,40,a,GREY));
rows.forEach((r,i)=>{const y=552+i*104;if(i===2)highlight(96,y+4,1112,80);rect(92,y,1122,88,{strokeWidth:3});
  r.forEach((v,c)=>text(String(v),cols[c][1],y+60,44,cols[c][2]));text('...',1150,y+56,44,'middle',GREY);});
text('...',655,1315,60,'middle',GREY);
text('a row store:',W/2,1590,76);
text('one booking, one place.',W/2,1690,76);
text('measured on one laptop, 10 million made-up bookings',60,1940,38,'start',GREY);
signature();
