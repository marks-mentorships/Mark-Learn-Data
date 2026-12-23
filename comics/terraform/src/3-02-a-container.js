// size: 1500x2000
// out: comics/terraform/images/3-02-a-container.png
// kit: tools/comic-kit.js
// Reader gets: with another provider the same kind of block runs a container, and references join the image to it.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});

cCaption('a different plugin, the same words. now terraform runs a container.',150,{size:62,maxW:1300});
frame(50,310,850,890,'editor','main.tf');
highlight(262,742,510,46);
const cx=80,cy=440,lh=48,sz=38;
codeRows(['resource "docker_image" "nginx" {'],cx,cy,sz,lh);
codeRows([['name','"nginx:1.29-alpine"'],['keep_locally','true']],cx+36,cy+lh,sz,lh,240);
codeRows(['}','','resource "docker_container" "docs" {'],cx,cy+3*lh,sz,lh);
codeRows([['name','"tf-docs"'],['image','docker_image.nginx.image_id']],cx+36,cy+6*lh,sz,lh,120);
codeRows(['ports {'],cx+36,cy+9*lh,sz,lh);
codeRows([['internal','80'],['external','8088'],['ip','"127.0.0.1"']],cx+72,cy+10*lh,sz,lh,170);
codeRows(['  }','  ...','}'],cx,cy+13*lh,sz,lh);
// laptop with a door 8088, container inside with a door 80
rect(975,330,480,360);text('laptop',1215,385,40,'middle',GREY);
rect(1130,440,300,190);text('tf-docs',1300,550,46);
rect(1090,500,80,80,{fill:'#fff',fillStyle:'solid'});text('80',1130,555,38);
rect(920,500,115,80,{fill:'#fff',fillStyle:'solid'});text('8088',977,553,38);
line(1035,540,1090,540);
arrow([[1240,640],[1265,720],[1220,800]],{stroke:BLUE,strokeWidth:4});
frame(930,815,530,300,'browser','localhost:8088');
text('Homestay data',1195,975,56);text('catalogue',1195,1055,56);
text('nginx = a small web server',80,1255,40,'start',GREY);
text('a page text is copied into the container. that part is left out here.',80,1305,38,'start',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'neutral',look:1});
person(1340,gy,{s,mood:'happy',look:-1});
cBubble('image first, then the container. the reference says so.',830,1500,{to:[1275,head+25],size:44,maxW:520});
cBubble('change the port, and it gets a new container.',600,1790,{to:[200,head+10],size:44,maxW:620});
text('tuan',160,1950,44);text('an',1140,1880,44);line(1185,1867,1250,1863,{strokeWidth:2.6});
signature();
