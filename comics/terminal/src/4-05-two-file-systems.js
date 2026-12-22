// size: 1500x2000
// out: comics/terminal/images/4-05-two-file-systems.png
// kit: tools/comic-kit.js
// Reader gets: with WSL there are two sets of files, and projects belong in the Ubuntu home folder because it is much faster there.
cCaption('hoa has two sets of files on one laptop. only one is fast from ubuntu.',140,{size:60,maxW:1250});
rect(70,270,1360,540);line(750,270,750,810);line(70,810,30,840);line(30,840,1470,840);line(1470,840,1430,810);
text('windows files',410,340,54);text('ubuntu files',1090,340,54);
text('C:\\Users\\hoa\\Downloads',410,425,40);text('seen from ubuntu:',410,515,40,'middle',GREY);
text('/mnt/c/Users/hoa/Downloads',410,590,40);
rect(230,660,360,80,{strokeWidth:2.4});text('slow from ubuntu',410,713,40);
highlight(975,552,230,66);text('~/projects',1090,600,48);
rect(1000,660,180,80,{strokeWidth:2.4});text('fast',1090,715,48);
arrow([[560,440],[800,450],[990,550]],{stroke:BLUE});
let y=frame(70,875,1360,285,'terminal','hoa, in ubuntu');
text('$ mkdir -p ~/projects',100,y+62,40,'start');text('$ cp /mnt/c/Users/hoa/Downloads/ads.csv ~/projects/',100,y+128,40,'start');
text('explorer.exe . opens this folder in windows',750,y+193,40,'middle',GREY);
const gy=1930,s=0.46,head=gy-790*s;
person(220,gy,{s,mood:'unsure',look:1});person(1140,gy,{s,look:-1});
cLabel('hoa',290,1770);cLabel('tuan',1210,1770);
cBubble('git takes forever in my Downloads folder.',420,1330,{to:[235,head],size:44,maxW:460});
cBubble('keep projects in your ubuntu home. always.',1100,1330,{to:[1135,head],size:44,maxW:500});
signature();
