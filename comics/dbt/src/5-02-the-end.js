// size: 1500x2000
// out: comics/dbt/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the reader can build this same kind of project in the dbt course.
cCaption('the end',260,{size:130});
cCaption('now build it yourself',450,{size:70});
const gy=1100,s=0.45;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=210+i*270;person(x,gy,{s,pose:'wave',mood:'happy'});text(n,x,gy+80,52);});
cCaption('the learn dbt course: a real project on your laptop, checked step by step.',1330,{size:50,maxW:1100});
highlight(195,1542,1110,76);
text('ask mark for access to the dbt course.',W/2,1595,56);
cCaption('in the course the bookings are orders and the guests are customers. everything else is the same.',1730,{size:40,maxW:1100,color:GREY});
signature();
