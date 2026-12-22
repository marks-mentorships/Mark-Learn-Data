// size: 1500x2000
// out: comics/terminal/images/3-03-who-may-do-what.png
// kit: tools/comic-kit.js
// Reader gets: each file says who may read, write and run it, and here nobody has the x that means run.
cCaption('every file has rules: who may read it, change it, or run it.',150,{size:62,maxW:1200});
const t=frame(80,330,1340,230,'terminal','scripts');
text('$ ls -l daily_report.sh',120,t+60,38,'start');
[['-rw-r--r--',120],['1',335],['an',385],['staff',470],['113',600],['Jan  6 10:00',700],['daily_report.sh',960]].forEach(([w,x])=>text(w,x,t+125,38,'start'));
const x0=200,bw=110,by=700;
highlight(x0+3*bw+8,by+8,bw-16,94);
['-','r','w','-','r','-','-','r','-','-'].forEach((c,i)=>{rect(x0+i*bw,by,bw,110,{strokeWidth:3,roughness:1});text(c,x0+i*bw+bw/2,by+76,60,'middle',i?INK:GREY);});
const brace=(a,b,l1,l2,col)=>{const y=by+135;line(a+8,y,b-8,y,{strokeWidth:2.6,roughness:0.8});line(a+8,y,a+8,y-16);line(b-8,y,b-8,y-16);
  text(l1,(a+b)/2,y+55,42,'middle',col);if(l2)text(l2,(a+b)/2,y+105,42,'middle',col);};
brace(x0,x0+bw,'a file','',GREY);
brace(x0+bw,x0+4*bw,'owner (you)');brace(x0+4*bw,x0+7*bw,'group');brace(x0+7*bw,x0+10*bw,'others');
rect(390,925,720,170,{strokeWidth:2.6});
text('r read',450,990,44,'start');text('w write',450,1060,44,'start');text('x run',770,990,44,'start');text('- not allowed',770,1060,44,'start');
const gy=1870,s=0.6,head=gy-790*s;
person(300,gy,{s,pose:'point',to:[470,1450],mood:'neutral',look:1});
person(1170,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('no x anywhere. so nobody may run it.',470,1250,{to:[310,head],size:46,maxW:560});
cBubble('a safety catch.',1110,1250,{to:[1160,head],size:48,maxW:420});
cLabel('tuan',300-60*s,gy-380*s,{side:'left'});
cLabel('an',1170+60*s,gy-380*s);
signature();
