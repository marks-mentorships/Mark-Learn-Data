// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-04-idempotent.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a job is idempotent when, with the same input, one run or five runs leave the same table.
cCaption('press a lift button five times.\nyou still get one lift.',150,{size:64,maxW:1400});
// the lift
rect(410,360,390,560,{strokeWidth:4});rect(443,440,324,480,{strokeWidth:3.2});line(605,440,605,920,{strokeWidth:3.2});
text('1',605,418,44);
rect(285,560,90,150,{strokeWidth:3.4});ell(330,635,54,54,{strokeWidth:3.6});text('5 x',330,535,50);
person(152,935,{s:0.66,pose:'point',mood:'happy',look:1,to:[312,635]});
highlight(885,455,500,105);text('idempotent',1135,535,92);
lines(['the same rows go in,','one run or five:','the same table comes out.'],1135,640,46,66,'middle');
// five runs, two jobs
const X=i=>470+i*220,run=(fl,n,f)=>{for(let i=0;i<5;i++){const c=f(i);for(let k=0;k<c;k++)rect(X(i)-65,fl-(k+1)*30,130,25,{strokeWidth:2.4,roughness:1,fill:'#fff',fillStyle:'solid'});text(String(c),X(i),fl-c*30-16,54);}
  line(360,fl+4,1430,fl+4,{strokeWidth:3.4});};
text('rows of 4 january in the table, after each run',750,1060,46);
run(1480,0,i=>2*(i+1));run(1700,0,()=>2);
text('append',60,1470,50,'start');text('idempotent',60,1690,50,'start');
for(let i=0;i<5;i++)text('run '+(i+1),X(i),1770,44,'middle',GREY);
text('two ways to build it: overwrite and merge',750,1862,50);
signature();
