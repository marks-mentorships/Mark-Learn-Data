// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-02-two-questions.png
// kit: tools/comic-kit.js
// Reader gets: the app wants one booking with all its columns. A report wants one column of all the bookings.
cCaption('a guest and the founder ask about the same table.',150,{maxW:1000});
// the screen of the app: one booking, every column
frame(60,310,720,930,'editor','my booking');
[['id','44'],['user_id','5'],['listing_id','2'],['created_at','2020-01-04 10:30'],['check_in','2020-01-14'],['nights','1'],['adults','2'],['children','0'],['babies','0'],['platform','web'],['state','checked_out'],['amount_vnd','1,500,000']]
  .forEach(([k,v],i)=>{const y=440+i*69;text(k,95,y,44,'start',GREY);text(v,390,y,44,'start');});
// the long strip of paper: one column, every booking
line(960,310,960,1240,{strokeWidth:3.2});line(1340,310,1340,1240,{strokeWidth:3.2});
const zig=y=>{for(let i=0;i<10;i++)line(960+i*38,y+(i%2?18:0),998+i*38,y+(i%2?0:18),{strokeWidth:3,roughness:0.8});};zig(300);zig(1232);
text('amount_vnd',1312,385,44,'end',GREY);text('...',1290,435,44,'end',GREY);
['3,000,000','3,000,000','1,500,000','1,800,000','6,600,000','2,400,000','2,800,000'].forEach((v,i)=>text(v,1312,508+i*72,48,'end'));
text('...',1290,1005,44,'end',GREY);line(985,1050,1315,1050,{strokeWidth:3.2});
highlight(976,1082,350,78);text('1,306,100,000',1312,1140,48,'end');
text('1 booking, 12 columns',420,1320,54);text('400 bookings, 1 column',1140,1320,54);
const gy=1870,s=0.56,head=gy-790*s;
person(120,gy,{s,look:1,mood:'neutral'});
person(1370,gy-40,{s,look:-1,mood:'neutral'});
cBubble('is my\nbooking ok?',465,1500,{to:[172,head+70],size:50,maxW:480});
cBubble('how much are\nall our bookings\nworth?',985,1600,{to:[1318,head+30],size:46,maxW:520});
cLabel('jia, guest',120+75*s,gy-150*s);
cLabel('linh, founder',1370-65*s,gy-64,{side:'left'});
signature();
