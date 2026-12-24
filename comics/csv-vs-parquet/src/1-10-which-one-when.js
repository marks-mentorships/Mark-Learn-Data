// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: take CSV for a small file that a person will open. Take Parquet for anything that programs, such as a data pipeline, read more than once.
highlight(355,172,790,78);
cCaption('ask who opens the file next:\na person, or a program?',150,{size:64,maxW:1200});
const box=(y,name,why)=>{rect(60,y,1380,470,{strokeWidth:3.4});text(name,560,y+100,80,'start');text('take this when',560,y+175,46,'start',GREY);
  why.forEach((l,i)=>text(l,560,y+250+i*72,52,'start'));};
// CSV
const x=130,y=340,w=300,h=390;
add(rc.polygon([[x,y],[x+w-50,y],[x+w,y+50],[x+w,y+h],[x,y+h]],O({strokeWidth:4})));line(x+w-50,y,x+w-50,y+50,{strokeWidth:3});line(x+w-50,y+50,x+w,y+50,{strokeWidth:3});
['41,4,ios','42,5,web','43,5,web','44,1,web','45,3,ios'].forEach((l,i)=>text(l,x+35,y+100+i*62,46,'start'));
box(300,'CSV',['the file is small, and a person','will open it, or the other side','can only take text.']);
// Parquet
const Y=850,c=w/4;
box(810,'Parquet',['programs read it more than once:','a pipeline, a report,','a query on a big table.']);
rect(x,Y,w,h,{strokeWidth:4});[1,2,3].forEach(i=>line(x,Y+i*102,x+w,Y+i*102,{strokeWidth:3}));[1,2,3].forEach(j=>line(x+j*c,Y,x+j*c,Y+306,{strokeWidth:2.4}));
for(let i=0;i<3;i++)for(let j=0;j<4;j++)ell(x+(j+0.5)*c,Y+i*102+55,28,19,{strokeWidth:2.4});text('footer',x+w/2,Y+362,46);
const gy=1880,s=0.62,head=gy-790*s;
person(250,gy,{s,look:1,mood:'happy'});
cBubble('so i take the nightly CSV,\nset the types once,\nand keep it as Parquet.',880,1580,{to:[308,head+75],size:54,maxW:900});
cLabel('tuan',305,gy-190*s);
signature();
