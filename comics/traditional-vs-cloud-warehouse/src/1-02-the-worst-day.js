// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-02-the-worst-day.png
// kit: tools/comic-kit.js
// Reader gets: a bought warehouse is sized for its peak, so most of its machines stand idle in a normal week: this is called overprovisioning.
cCaption('what if tet week needs ten machines, and a normal week two?',150,{size:64,maxW:1200});
// nine weeks across, ten machines high; the hatched ones work
const gx=290,gyT=325,px=106,py=63;
for(let c=0;c<9;c++)for(let r=0;r<10;r++){const on=c===4||r>7,x=gx+c*px,y=gyT+r*py;
  rect(x,y,90,52,on?{strokeWidth:3,fill:INK,hachureGap:9,fillWeight:1.6}:{strokeWidth:1.6,stroke:'#999',roughness:0.8});}
const yb=gyT+10*py;
line(270,yb+6,1250,yb+6,{strokeWidth:3});
text('tet week',gx+4*px+45,yb+62,46);text('normal weeks',gx+150,yb+62,44,'middle',GREY);text('normal weeks',gx+6*px+150,yb+62,44,'middle',GREY);
const br=(x,y1,y2,d)=>curve([[x,y1],[x+d*22,y1+12],[x+d*22,(y1+y2)/2],[x+d*22,y2-12],[x,y2]],{strokeWidth:3});
br(272,gyT+4,yb-14,-1);text('10',150,630,70);text('bought',150,685,44);
br(1250,gyT+4,gyT+8*py-14,1);highlight(1305,515,150,130);text('8',1380,575,70);text('idle',1380,627,44);
br(1250,gyT+8*py+2,yb-14,1);text('2',1380,890,70);text('busy',1380,942,44);
text('bigger than most weeks need:',750,1660,44);text('overprovisioning',750,1716,46);
text('made-up weeks,',750,1790,40,'middle',GREY);text('not our real ones',750,1842,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1});
person(1130,gy,{s,look:-1});
cBubble('so eight of them do nothing?',390,1240,{to:[335,head-4],size:48,maxW:420});
cBubble('most weeks, yes.\nin tet week we\nneed all ten.',1010,1245,{to:[1125,head-4],size:46,maxW:480});
cLabel('linh',330-75*s,gy-200*s,{side:'left'});cLabel('tuan',1130+75*s,gy-200*s);
signature();
