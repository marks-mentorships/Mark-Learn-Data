// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-03-two-sizes.png
// kit: tools/comic-kit.js
// Reader gets: the same ten million bookings take 932 MB as CSV and 233 MB as Parquet, a columnar file format: it keeps the values of one column together. For our bookings that is four times smaller.
cCaption('what if we had ten million bookings? tuan saves them two ways.',150,{size:64,maxW:1200});
const by=1600;
// both files share one width, so the heights show the sizes: 1200 to 300
const x=90,w=430,h=1200,y=by-h;
add(rc.polygon([[x,y],[x+w-60,y],[x+w,y+60],[x+w,by],[x,by]],O({strokeWidth:4.5})));line(x+w-60,y,x+w-60,y+60,{strokeWidth:3});line(x+w-60,y+60,x+w,y+60,{strokeWidth:3});
for(let i=0;i<22;i++){const yy=y+95+i*51;if(yy>y+430&&yy<y+720)continue;line(x+35,yy,x+w-60-((i*67)%130),yy,{strokeWidth:2.4,stroke:GREY});}
text('932 MB',x+w/2,y+585,104);text('CSV',x+w/2,y+675,60);
const X=980,k=300,Y=by-k;
rect(X,Y,w,k,{strokeWidth:4.5});
[1,2,3].forEach(i=>line(X,Y+i*60,X+w,Y+i*60,{strokeWidth:2.4}));[1,2,3].forEach(i=>line(X+i*w/4,Y,X+i*w/4,Y+180,{strokeWidth:2.4}));
for(let r=0;r<3;r++)for(let c=0;c<4;c++)ell(X+(c+0.5)*w/4,Y+r*60+36,22,15,{strokeWidth:2.2});
highlight(X+8,Y-172,w-16,112);
text('233 MB',X+w/2,Y-85,104);text('Parquet',X+w/2,Y-205,60);text('a columnar file format',X+w/2,Y-275,40,'middle',GREY);
line(50,by+8,1450,by+8,{strokeWidth:3});
const s=0.72,head=by-790*s;
person(745,by,{s,look:1,pose:'point',to:[975,by-200],mood:'happy'});
cBubble('the same rows.\nnothing is missing.',985,690,{to:[765,head-8],size:54,maxW:560});
text('tuan',745,by+72,46);
text('our bookings: four times smaller',W/2,1760,60);
lines(['measured on one laptop, 10 million made-up bookings.','Parquet compresses its columns. the CSV here is not zipped.'],W/2,1826,38,54,'middle',GREY);
signature();
