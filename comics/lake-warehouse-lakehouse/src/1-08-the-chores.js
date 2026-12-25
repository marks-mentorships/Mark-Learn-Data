// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-08-the-chores.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: files on a lake need care: someone joins the small ones (compaction), removes old lists and files, and runs the catalog that knows which list is the table now.
cCaption('the house does not clean itself.\nso who does the chores?',125,{size:62,maxW:1150});
const num=(n,x,y)=>{ell(x,y,66,66,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text(String(n),x,y+15,44);};
// house, the catalog in the roof, three lists on the wall
lHouse(110,690,850,300,{roof:190,stilts:150});
text('catalog: bookings = list 3',535,665,42);num(3,215,600);
lList(145,720,230,'list 1',['until 6 april'],{size:38,color:GREY});
lList(415,720,230,'list 2',['until 6 april','237 to 241'],{size:38,color:GREY});
lList(690,720,250,'list 3, now',['until 7 april'],{size:40,hl:true});
[[150,720,370,865],[420,720,640,915]].forEach(([a,b,c,d])=>line(a,b,c,d,{strokeWidth:4}));
num(2,395,935);
// deck, tuan, broom
rect(60,990,1380,26,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});line(1400,1016,1400,1140,{strokeWidth:2.8});line(1382,1016,1382,1140,{strokeWidth:2.8});
person(1240,988,{s:0.55,mood:'neutral',look:-1});cLabel('tuan',1290,870);
line(1234,794,1085,950,{strokeWidth:5});[-30,-15,0,15,30].forEach(d=>line(1085,950,1070+d,986,{strokeWidth:3}));
cBubble('in a warehouse, most of this is done for you.',790,360,{to:[1195,535],size:48,maxW:600});
lWave(0,1500,1080);
// files under water
lFile(80,1180,240,140,['until','6 april'],{size:40,color:GREY});
[237,238,239,240,241].forEach((id,i)=>lFile(335+i*100,1180,88,140,[String(id)],{size:38,color:GREY}));
num(1,900,1185);arrow([[850,1255],[900,1259],[960,1257]],{strokeWidth:3.4});
lFile(985,1160,440,180,['until 7 april','241 bookings, one file'],{size:40});
// the key
[[1,['join small files into one bigger file.']],[2,['take down old lists, and delete the files only they','need. then you cannot go back to that day.']],[3,['run the catalog. it tells each engine (a tool that','runs queries) which list is the table now.']]].forEach(([n,ls],i)=>{const y=1445+i*155;
  num(n,110,y);ls.forEach((l,k)=>text(l,175,y+16+(k-(ls.length-1)/2)*62,48,'start'));});
text('some services do these chores for you',620,1930,42,'middle',GREY);
signature();
