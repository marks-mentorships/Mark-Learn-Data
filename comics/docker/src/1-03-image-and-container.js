// size: 1500x2000
// out: comics/docker/images/1-03-image-and-container.png
// kit: tools/comic-kit.js
// Reader gets: an image is a package that does not change, and a container is one run of it; you can start many from one image.
cCaption('an image is the package. a container is one run of it.',150,{size:66,maxW:1200});
// registry shelf
text('registry (Docker Hub)',225,385,38);
[640,820].forEach(y=>line(40,y,370,y,{strokeWidth:3.4}));line(55,480,55,860);line(355,480,355,860);
[[75,540],[220,540],[75,720],[220,720]].forEach(([x,y])=>{rect(x,y,115,100,{strokeWidth:2.4});line(x+57,y,x+57,y+100,{strokeWidth:2});line(x,y+40,x+115,y+40,{strokeWidth:2});});
['where images are','downloaded from'].forEach((t,i)=>text(t,215,920+i*48,38,'middle',GREY));
arrow([[380,710],[435,690],[495,705]]);text('docker pull',470,470,38);arrow([[465,490],[440,570],[435,665]],{stroke:GREY,strokeWidth:2});
// the image
rect(510,560,540,280,{strokeWidth:3.6});
line(760,560,760,840,{strokeWidth:2.2});line(800,560,800,840,{strokeWidth:2.2});line(510,605,1050,605,{strokeWidth:2.2});line(510,643,1050,643,{strokeWidth:2.2});
rect(520,695,520,85,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});text('python:3.13.18-slim-bookworm',780,750,38);
text('image',780,530,46);
// the containers
text('docker run',1100,385,38);arrow([[1100,405],[1095,540],[1085,665]],{stroke:GREY,strokeWidth:2});
arrow([[1060,700],[1100,690],[1140,698]]);arrow([[1060,610],[1095,560],[1140,540]]);arrow([[1060,800],[1095,890],[1140,930]]);
[450,700,950].forEach(y=>{rect(1155,y,310,215,{strokeWidth:3});line(1155,y,1125,y-25);line(1465,y,1490,y-25);
  text('container',1310,y+48,40);rect(1180,y+68,260,130,{strokeWidth:2});text('own name,',1310,y+120,38);text('own files',1310,y+170,38);});
// the label, split
highlight(575,985,470,62);
text('python',420,1030,44,'start');text('3.13.18-slim-bookworm',590,1030,44,'start');
line(420,1052,545,1052,{strokeWidth:2});line(590,1052,1030,1052,{strokeWidth:2});
text('the name',480,1105,38,'middle',GREY);text('the tag: which version',810,1105,38,'middle',GREY);
text('no tag means latest, and latest can change',750,1215,40,'middle',GREY);
const gy=1910,s=0.44,head=gy-790*s;
person(210,gy,{s,pose:'think',mood:'unsure',look:1});person(1170,gy,{s,mood:'happy',look:-1});
cBubble('if i break one box, is the image broken too?',380,1370,{to:[215,head],size:44,maxW:520});
cBubble('no. throw the box away and start another.',1090,1370,{to:[1160,head],size:44,maxW:520});
cLabel('an',250,1750);cLabel('tuan',1135,1750,{side:'left'});
signature();
