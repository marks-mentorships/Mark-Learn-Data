// size: 1500x2000
// out: comics/terraform/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about other people: who may do what, one shared state, changes by hand, and review.
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cChapter('chapter 4','not alone anymore','more hands touch the lake');
pail(540,1120,420,420);
text('homestay-lake-prod',750,1640,48);
// padlock on the bucket
curve([[710,1300],[712,1235],[750,1210],[788,1235],[790,1300]],{stroke:BLUE,strokeWidth:5});
rect(680,1295,140,110,{stroke:BLUE,strokeWidth:5,fill:'#fff',fillStyle:'solid'});
ell(750,1345,22,22,{stroke:BLUE,strokeWidth:4});
const tag=(x,y,w,s)=>{rect(x,y,w,90);text(s,x+w/2,y+60,44);};
tag(90,880,270,'analysts');arrow([[300,990],[420,1040],[540,1100]]);
tag(600,790,300,'a pipeline');arrow([[750,900],[755,960],[750,1050]]);
tag(1140,880,240,'tuan');arrow([[1200,990],[1080,1040],[960,1100]]);
tag(70,1400,240,'bao');arrow([[260,1385],[390,1350],[540,1340]]);
tag(1110,1400,330,'a contractor');arrow([[1240,1385],[1110,1350],[960,1340]]);
cCaption('this is the company\u2019s lake. you can practise all of it on localstack.',1760,{size:44,maxW:1100,color:GREY});
signature();
