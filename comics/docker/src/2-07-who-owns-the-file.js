// size: 1500x2000
// out: comics/docker/images/2-07-who-owns-the-file.png
// kit: tools/comic-kit.js
// Reader gets: many containers run as root, so on Linux their files belong to root unless you pass your own user number with --user.
cCaption('on hoa\u2019s linux side, the box wrote a file that hoa cannot edit',130,{size:60,maxW:1200});
const T='hoa, Ubuntu on windows (WSL)';
const row=(y,o,t)=>[[110,'-rw-r--r--'],[370,'1'],[440,o],[570,o],[710,'3'],[780,'Apr  6 '+t],[1090,'out/report.txt']].forEach(([x,v])=>text(v,x,y,40,'start'));
frame(60,250,1380,270,'terminal',T);
text('before',110,370,40,'start',GREY); text('$ ls -l out/report.txt',110,432,40,'start'); row(492,'root','10:00');
text('hoa made the folder out, and removed the old file first',W/2,568,40,'middle',GREY);
frame(60,595,1380,480,'terminal',T);
highlight(430,1000,240,56);
text('after',110,715,40,'start',GREY);
lines(['$ docker run --rm --user "$(id -u):$(id -g)" \\','  -v "$PWD/out:/out" alpine:3.25.1 \\',"  sh -c 'echo ok > /out/report.txt'",'$ ls -l out/report.txt'],110,777,40,62,'start');
row(1041,'hoa','10:05');
[['id -u','my user number',901],['id -g','my group number',963]].forEach(([a,b,y])=>{text(a,940,y,40,'start',GREY);text(b,1070,y,38,'start',GREY);});
text('a mac hides this problem. a script you share still needs the fix.',W/2,1122,40,'middle',GREY);
const gy=1885,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1}); person(1170,gy,{s,mood:'happy',look:-1});
cBubble('why does root own my report?',370,1295,{to:[330,head-4],size:46,maxW:400});
cBubble('the box ran as root. tell it who you are.',1120,1295,{to:[1170,head-4],size:46,maxW:440});
cLabel('hoa',370,1740); cLabel('an',1130,1740,{side:'left'});
signature();
