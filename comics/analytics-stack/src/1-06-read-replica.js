// size: 1500x2000
// out: comics/analytics-stack/images/1-06-read-replica.png
// kit: tools/comic-kit.js
// Reader gets: a read replica is a read-only copy of the app db, so reports stop slowing the app down.
cCaption('tuan\u2019s fix: a read replica, a read-only copy of the app db.',170,{size:64});
// app users -> app db -> copies -> replica <- an's reports
person(140,790,{s:0.3,mood:'happy'});text('app users',140,850,40);
arrow([[205,640],[262,628],[322,645]]);
cyl(330,530,230,220);text('app db',445,665,46);
arrow([[575,640],[660,620],[750,645]],{stroke:BLUE,strokeWidth:3.4});text('copies',662,590,40);
highlight(762,500,300,290);
cyl(785,530,250,220);text('replica',910,665,46);text('read-only copy',910,850,40,'middle',GREY);
const ct=frame(1160,520,290,240,'editor');
[[1200,60],[1255,110],[1310,80],[1365,140]].forEach(([x,h])=>rect(x,730-h,38,h,{fill:INK,fillStyle:'hachure',hachureGap:8,strokeWidth:2}));
line(1185,732,1425,732,{strokeWidth:2.2});
text('an\u2019s reports',1305,825,40);
arrow([[1150,640],[1100,628],[1045,645]]);
// people
const gy=1860,s=0.65,head=gy-790*s;
person(420,gy,{s,pose:'rest',mood:'happy',look:1});
person(1100,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('reports read the copy. app users never feel it.',440,1090,{to:[425,head],size:46,maxW:440});
cBubble('my big queries can\u2019t slow the app now!',1090,1090,{to:[1095,head],size:46,maxW:400});
cLabel('tuan',420-70*s,gy-380*s,{side:'left'});
cLabel('an',1100+70*s,gy-380*s);
signature();
