// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-07-one-more-machine.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: from four to five machines, user_id % 5 moves 308 of 391 bookings (resharding). Many systems cut the data into many small pieces first. With 20 pieces, only four pieces move, with 79 bookings.
cCaption('a fifth machine? most bookings move.\nunless you cut small pieces first.',150,{size:64,maxW:1300});
text('guest % 4  becomes  guest % 5',106,385,52,'start');
// one box per booking with a guest, in the order of its id. 1 = user_id % 4 and user_id % 5 differ
const mv='0111110110111001110011111110100101110101011111111111110110101100011011101111111111111110111111001111111111111110101111100011111110111011111111111111111100011110100111011111100011111110110111110111110110111111110101110101111111111111111111110111111101101101111010101011111111011110111011111111011011011011011111001111101110111111111001110111101111111111101101101111111111101011110011111011111';
rvMarks(106,425,mv.length,{cols:46,w:20,h:20,gx:8,gy:10,black:i=>mv[i]==='1'});
text('308 of 391 bookings move',106,765,60,'start');
text('not counted: 9 without a guest',1390,702,38,'end',GREY);
text('black: moves',1390,765,42,'end',GREY);
line(60,820,1440,820,{strokeWidth:2.4,stroke:GREY});
text('guest % 20  makes 20 small pieces',106,900,52,'start');
const piece=(x,y,p,o)=>{rect(x,y,130,50,{strokeWidth:2.6,roughness:0.8,...o});text(String(p),x+65,y+40,42,'middle',o&&o.fill?'#fff':o?GREY:INK);};
[0,1,2,3].forEach(m=>{const x=70+m*262;rvBook(x,945,232,430,{title:'machine '+m,size:38,depth:9});
  [0,1,2,3,4].forEach(k=>piece(x+55,1022+k*66,m+4*k,k===4?{stroke:GREY,strokeLineDash:[10,8],disableMultiStroke:true}:undefined));});
rvBook(1208,945,232,430,{title:'machine 4',size:38,depth:9});
[16,17,18,19].forEach((p,k)=>piece(1263,1022+k*66,p,{fill:INK,fillStyle:'solid'}));
[0,1,2,3].forEach(m=>line(190+m*262,1398,190+m*262,1455,{strokeWidth:3.6,stroke:BLUE}));line(190,1455,1200,1455,{strokeWidth:3.6,stroke:BLUE});
arrow([[1200,1455],[1290,1448],[1324,1398]],{strokeWidth:3.6,stroke:BLUE});
highlight(758,1497,678,78);
text('4 pieces, 79 bookings move',1420,1555,50,'end');
const gy=1890,s=0.5;
person(170,gy,{s,look:1,mood:'happy'});cLabel('tuan',215,gy-70);
cBubble('a guest stays\nin the same piece.\nonly the piece moves.',710,1735,{to:[212,gy-740*s],size:42,maxW:700});
signature();
