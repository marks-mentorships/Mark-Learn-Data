// size: 1500x2000
// out: comics/docker/images/1-09-go-inside.png
// kit: tools/comic-kit.js
// Reader gets: docker exec runs a command inside a running container, and changes made there vanish with that container.
cCaption('docker exec opens a door into a running box',150,{size:66,maxW:1200});
// container box, right side cut open
line(50,350,1440,350,{strokeWidth:4});line(50,350,50,1210,{strokeWidth:4});line(50,1210,1440,1210,{strokeWidth:4});
line(1440,350,1440,520,{strokeWidth:4});line(1440,1040,1440,1210,{strokeWidth:4});line(1440,520,1490,470,{strokeWidth:3});line(1440,1040,1490,1090,{strokeWidth:3});
text('homestay-web',745,430,56);
const ty=frame(100,470,1290,400,'terminal');
highlight(125,ty+28,690,62);
text('$ docker exec -it homestay-web sh',140,ty+72,40,'start');
text('/ # ls /usr/share/nginx/html',140,ty+142,40,'start');
text('50x.html    index.html',140,ty+212,40,'start');
text('/ # exit',140,ty+282,40,'start');
[['-it','keep my keyboard connected'],['sh','alpine images have sh, not bash'],['exit','leaves the shell. the box keeps running']].forEach(([k,v],i)=>{
  const y=960+i*85;text(k,230,y,44,'end');arrow([[260,y-14],[300,y-16],[340,y-14]],{stroke:GREY,strokeWidth:2.4});text(v,370,y,40,'start',GREY);});
const gy=1915,s=0.44,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1170,gy,{s,mood:'neutral',look:-1});
cBubble('i could fix the file right here.',340,1365,{to:[210,head],size:46,maxW:430});
cBubble('and lose the fix with the box. fix the image instead.',1060,1360,{to:[1160,head],size:44,maxW:620});
cLabel('an',235,1760);cLabel('tuan',1135,1760,{side:'left'});
signature();
