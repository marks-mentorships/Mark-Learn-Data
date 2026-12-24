// size: 1500x2000
// out: comics/vm-container-serverless/images/1-09-who-looks-after-what.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: from VM to container to serverless, more chores move to the cloud. A VM is infrastructure as a service (IaaS), a function is often counted as platform as a service (PaaS).
cCaption('count the brooms.\neach one is a chore that stays with you.',130,{size:62,maxW:1550});
const X=[680,960,1270],y0=290,rh=114;
rect(50,y0,1400,110+rh*6+20,{strokeWidth:3.4});
['VM','container','serverless'].forEach((t,i)=>text(t,X[i],y0+75,54));
line(50,y0+110,1450,y0+110,{strokeWidth:3.4});
[['hardware',0,0,0],['operating system',1,0,0],['python',1,1,0],['libraries',1,1,1],['your code',1,1,1],['more copies of it|on a busy day',1,2,0]].forEach(([n,...c],i)=>{
  const y=y0+118+i*rh,m=y+rh/2;if(i)line(70,y,1430,y,{strokeWidth:1.6,stroke:GREY,roughness:0.6});
  const p=n.split('|');p.forEach((t,k)=>text(t,85,m+16+(k-(p.length-1)/2)*48,46,'start'));
  c.forEach((v,k)=>{if(!v)text('cloud',X[k],m+15,46,'middle',GREY);else vBroom(X[k]-(v===2?60:0),y+rh-10,rh-20);if(v===2)lines(['you set','a rule'],X[k]-24,m-6,40,46,'start');});});
const yb=y0+130+rh*6;
highlight(1225,yb+15,90,92);
[5,4,2].forEach((n,i)=>text(String(n),X[i],yb+90,84));text('brooms',85,yb+85,54,'start');
line(70,yb+130,1430,yb+130,{strokeWidth:1.6,stroke:GREY,roughness:0.6});
lines(['IaaS, infrastructure as a service: you rent the computer, a VM.','PaaS, platform as a service: you bring code, as in a function.','SaaS, software as a service: a finished program, such as web mail.'],85,yb+195,42,60,'start');
const gy=1910,s=0.5,head=gy-790*s;
person(170,gy,{s,look:1});cLabel('an',215,gy-110);
cBubble('fewer brooms.\nbut fewer things\ni can change too.',600,1650,{to:[222,head+60],size:46,maxW:520});
lines(['container: a cloud service','runs the computers here.','on a VM of your own,','you keep all 5 brooms.'],940,1610,40,54,'start',GREY);
signature();
