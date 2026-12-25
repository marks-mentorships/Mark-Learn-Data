// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: a traditional warehouse is bought as one block, disks and processors tied together, and a cloud warehouse is rented in parts, with storage apart from compute.
// chip: a processor, drawn as a small square with pins; box: one machine, processor above and disk below
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});rect(x+w*0.3,y+h*0.3,w*0.4,h*0.4,{strokeWidth:2,...o});};
cCaption('traditional vs cloud warehouse',250,{size:124,maxW:1350});
text('bought whole, or rented in parts?',750,545,58,'middle',GREY);
// the box: four machines in one thick frame
rect(70,680,600,660,{strokeWidth:9});
[[95,705],[375,705],[95,1020],[375,1020]].forEach(([x,y])=>{rect(x,y,270,295,{strokeWidth:3});
  chip(x+75,y+35,120,75);cyl(x+55,y+145,160,125);});
// the cloud: one store, and processors beside it
highlight(858,768,234,524);
cyl(850,710,250,610);
[730,950,1170].forEach((y,i)=>{const o=i?{stroke:GREY,strokeLineDash:[12,10],roughness:0.8}:{};
  chip(1240,y,170,120,o);line(1112,y+60,1228,y+60,{strokeWidth:2.6,...o});});
person(750,1880,{s:0.56,pose:'think',look:-1});
signature();
