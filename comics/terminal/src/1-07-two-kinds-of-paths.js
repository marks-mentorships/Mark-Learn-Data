// size: 1500x2000
// out: comics/terminal/images/1-07-two-kinds-of-paths.png
// kit: tools/comic-kit.js
// Reader gets: an absolute path starts at / and works from anywhere, while a relative path starts from the folder you are in.
cCaption('a path is an address. there are two ways to write it.',140,{size:62,maxW:1200});
rect(30,300,780,310,{strokeWidth:3});rect(840,300,630,310,{strokeWidth:3});
text('absolute: the full address',420,370,46);text('/Users/an/homestay/README.txt',420,470,44);
text('starts with / . works from anywhere',420,560,40,'middle',GREY);
text('relative: directions from here',1155,370,40);text('README.txt',1155,470,44);
text('works only from ~/homestay',1155,560,40,'middle',GREY);
const ty=frame(120,640,1260,440,'terminal');
highlight(280,ty+287,290,54);
lines(['$ cd ~/homestay/exports','$ cat README.txt','cat: README.txt: No such file or directory','$ cat ../README.txt'],160,ty+90,44,80);
line(1085,ty+225,1130,ty+270,{strokeWidth:5});line(1130,ty+225,1085,ty+270,{strokeWidth:5});
curve([[620,ty+312],[645,ty+339],[655,ty+342],[700,ty+277]],{strokeWidth:5});
text('cat prints a file',1340,ty+330,40,'end',GREY);
const gy=1895,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'unsure',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('an',330,gy+75,48);text('tuan',1130,gy+75,48);
cBubble('the file is there. why can\u2019t it find it?',400,1270,{to:[335,head],size:46,maxW:580});
cBubble('you moved. so the directions changed.',1090,1280,{to:[1130,head],size:46,maxW:500});
signature();
