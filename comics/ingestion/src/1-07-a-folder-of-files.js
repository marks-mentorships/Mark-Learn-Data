// size: 1500x2000
// out: comics/ingestion/images/1-07-a-folder-of-files.png
// kit: tools/comic-kit.js
// Reader gets: one pattern loads a whole folder of files, and two extra columns say where each row came from and when.
cCaption('three days, three files, one load.',170,{size:66});
const y=frame(130,270,1240,190,'editor','pattern');
text("read_json('payments_*.jsonl', filename = true)",750,y+75,40);
text('* means any text',745,512,40,'middle',GREY);
[['payments_2020-01-10.jsonl','39 payments',60,560],['payments_2020-01-11.jsonl','44 payments',500,720],['payments_2020-01-12.jsonl','36 payments',940,560]].forEach(([n,c,x,py])=>{
  rect(x,py,500-(x===500?0:0),150,{strokeWidth:2.8});text(n,x+250,py+65,38);text(c,x+250,py+120,38,'middle',GREY);});
arrow([[310,720],[360,880],[620,990]]);
arrow([[750,880],[760,930],[750,990]]);
arrow([[1190,720],[1140,880],[880,990]]);
text('raw_payments',60,1045,46,'start'); text('119 rows',1440,1045,46,'end');
highlight(400,1090,280,62);
rect(60,1070,1380,240);
line(60,1180,1440,1180,{strokeWidth:2.4});
[300,850].forEach(x=>line(x,1070,x,1310,{strokeWidth:2}));
['payment_id','source_file','loaded_at'].forEach((h,i)=>text(h,[180,540,1145][i],1135,40));
text('pay_0040',180,1260,40); text('payments_2020-01-11.jsonl',575,1260,38);
text('the time of the load',1145,1260,40,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('a number looks wrong? now i know which file to open.',890,1500,{to:[350,head],size:48,maxW:560});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
