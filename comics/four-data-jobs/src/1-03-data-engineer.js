// size: 1500x2000
// out: comics/four-data-jobs/images/1-03-data-engineer.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: the data engineer builds pipelines that load the data from every source, every night, and run again when a load fails. The result is raw tables in the warehouse.
cCaption('tuan builds a pipeline: a program that\nbrings the data in, every night.',140,{size:64});
const cs=[255,750,1245];
// sources
cyl(cs[0]-140,330,280,200,{strokeWidth:3.4,roughness:0.6,curveFitting:1});text('the app',cs[0],465,50);
rect(cs[1]-190,350,380,170,{strokeWidth:3.4});lines(['the payment','company'],cs[1],420,50,62,'middle');
rect(cs[2]-190,350,380,170,{strokeWidth:3.4});lines(['the review','tool'],cs[2],420,50,62,'middle');
// loads
[0,2].forEach(i=>{arrow([[cs[i],545],[cs[i]+4,660],[cs[i],810]],{strokeWidth:4.4});fTick(cs[i]+75,670,1.2);});
line(cs[1]-70,545,cs[1]-70,655,{strokeWidth:4.4});fCross(cs[1]-70,700,1.2);
arrow([[cs[1]+60,545],[cs[1]+64,660],[cs[1]+60,810]],{strokeWidth:4.4,stroke:BLUE});fTick(cs[1]+130,695,1.2);
text('try 1',cs[1]-170,620,40);text('try 2',cs[1]+140,620,40);
// raw tables, all in one place
rect(35,835,1430,485,{strokeWidth:2.6,stroke:GREY});
fTable(50,935,[['id',110,'end'],['state',325]],[[44,'checked_out'],[45,'cancelled'],[46,'checked_out']],{size:44,rh:74,title:'raw_bookings'});
fTable(520,935,[['booking',190,'end'],['amount_vnd',275,'end']],[[44,'1,500,000'],[46,'1,980,000'],[46,'4,620,000']],{size:44,rh:74,title:'raw_payments'});
fTable(1050,935,[['booking',190,'end'],['rating',190,'end']],[[44,5],[47,4],[49,5]],{size:44,rh:74,title:'raw_reviews'});
text('the warehouse: a database for questions. raw: as it came.',W/2,1295,42,'middle',GREY);
const gy=1800,s=0.56,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('one load failed.\nso the pipeline\ntries again.',840,1525,{to:[275,head+60],size:50,maxW:500});
cLabel('tuan, data engineer',275,1760);
text('a made-up night',1440,1790,40,'end',GREY);
fHands('raw tables');
signature();
