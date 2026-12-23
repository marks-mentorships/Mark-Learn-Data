// size: 1500x2000
// out: comics/data-modeling/images/3-10-check-the-history.png
// kit: tools/comic-kit.js
// Reader gets: a good load can run twice without harm, and a good history has no overlap, no gap and one current row per listing.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
const tick=(x,y)=>{curve([[x,y],[x+14,y+20],[x+22,y+26]],{strokeWidth:5});curve([[x+22,y+26],[x+40,y-8],[x+68,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
cCaption('an runs the load a second time,\non purpose.',140,{size:64});
highlight(262,492,976,66);
tb3(260,280,[['',540],['rows',200,'end'],['current',240,'end']],
  [['before the load','40','24'],['after the load','44','25'],['after a second run','44','25']],{size:44,rh:70});
text('broken on purpose',750,660,54);
const bar=(a,b,y)=>{rect(a,y,b-a,30,{strokeWidth:2.8,roughness:0.8,fill:GREY,fillGap:14,fillWeight:1.2});};
[['overlap',[440,860,'2020-01-01 to 2020-02-10'],[760,1240,'2020-02-05 to 9999-12-31']],
 ['gap',[440,760,'2020-01-01 to 2020-03-01'],[900,1240,'2020-03-15 to 9999-12-31']],
 ['two current rows',[440,1240,'2020-01-01 to 9999-12-31'],[760,1240,'2020-04-01 to 9999-12-31']]].forEach(([t,a,b],i)=>{
  const y=740+i*200;text(t,60,y+62,40,'start');
  text(a[2],a[0],y,38,'start');bar(a[0],a[1],y+14);bar(b[0],b[1],y+58);text(b[2],b[1],y+126,38,'end');
  cross(1350,y+52);});
const gy=1890,s=0.56,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1});
person(1310,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('and if the job fails halfway?',540,1440,{to:[190,head-6],size:46,maxW:400});
cBubble('run it again. it adds nothing twice.',880,1700,{to:[1300,head-6],size:46,maxW:420});
cLabel('tuan',220,1730);cLabel('an',1350,1730);
signature();
