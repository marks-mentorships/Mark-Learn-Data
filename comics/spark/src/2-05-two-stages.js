// size: 1500x2000
// out: comics/spark/images/2-05-two-stages.png
// kit: tools/comic-kit.js
// Reader gets: an action starts a job, each shuffle cuts the job into stages, and each stage has one task per partition; the debug string shows the cut.
cCaption('one action starts one job. the shuffle cuts it into two stages.',150,{size:62});
frame(60,330,1380,720,'terminal');
text('>>> print(counts.toDebugString().decode())',100,470,40,'start');
['(3) PythonRDD',' |  MapPartitionsRDD',' |  ShuffledRDD',' +-(3) PairwiseRDD','    |  PythonRDD','    |  ParallelCollectionRDD']
  .forEach((l,i)=>{if(i==3)highlight(116,738,48,50);text(l,110,570+i*68,40,'start');});
const br=(y1,y2,s)=>{line(690,y1,715,y1);line(715,y1,715,y2);line(715,y2,690,y2);text(s,740,(y1+y2)/2+15,44,'start');};
br(535,720,'stage 2: 3 tasks'); br(740,925,'stage 1: 3 tasks');
arrow([[1120,920],[1120,730],[1120,545]]);
text('read it from',1280,710,38); text('the bottom up',1280,760,38);
text('counts = long views per city, with reduceByKey',100,1010,38,'start',GREY);
const gy=1900,s=0.6,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1});
person(1230,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('what is the little step in the middle?',425,1235,{to:[280,head],size:46,maxW:440});
cBubble('the shuffle. stage 2 waits until stage 1 is done.',1065,1235,{to:[1215,head],size:46,maxW:460});
cLabel('tuan',320,gy-220); cLabel('an',1180,gy-220,{side:'left'});
signature();
