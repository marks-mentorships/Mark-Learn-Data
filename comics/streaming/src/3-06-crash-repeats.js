// size: 1500x2000
// out: comics/streaming/images/3-06-crash-repeats.png
// kit: tools/comic-kit.js
// Reader gets: if you write the rows first and save the bookmark last, a crash repeats a batch but loses nothing.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3bolt=(x,y,k=1,c=INK)=>{const p=[[20,0],[-25,70],[5,70],[-20,140],[45,52],[12,52],[45,0],[20,0]].map(([a,b])=>[x+a*k,y+b*k]);p.slice(1).forEach((q,i)=>line(...p[i],...q,{stroke:c,strokeWidth:3.6,roughness:0.8}));};
const p3tick=(x,y,k=1)=>{line(x,y,x+18*k,y+22*k,{strokeWidth:4.5});line(x+18*k,y+22*k,x+55*k,y-28*k,{strokeWidth:4.5});};
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
const p3xs=[90,430,770,1110],p3w=[340,340,340,312];
const p3block=(i,y)=>{p3box(p3xs[i],y,p3w[i],130);text(i<3?'100':'92',p3xs[i]+p3w[i]/2,y+175,40,'middle',GREY);};
cCaption('an swaps the two steps and pulls the plug again. now nothing is missing, but something is there twice.',140,{size:60,maxW:1250});
p3box(90,400,500,120);text('1  write the rows',340,477,46);
arrow([[605,460],[660,452],[715,460]]);
p3bolt(740,385,1.1);
arrow([[810,460],[855,452],[900,460]],{stroke:GREY});
p3box(915,400,495,120,{stroke:GREY});text('2  move the bookmark',1162,477,44,'middle',GREY);
line(940,500,1385,420,{stroke:GREY,strokeWidth:4});
text('after the restart: write the rows again',750,600,46);
// second block written twice: two layers
p3box(454,635,340,130);text('written again',624,692,42);
[0,1,2,3].forEach(i=>p3block(i,i===1?720:710));
[0,1,2,3].forEach(i=>{const m=p3xs[i]+p3w[i]/2,y=i===1?800:790;text('written',m-30,y,46);p3tick(m+75,y-15,0.8);});
p3box(260,915,980,100);text('492 rows. all 373 events are there',750,981,48);
text('at least once',750,1080,56);
highlight(462,1318,578,62);
const cy=frame(340,1105,820,190,'editor');
lines(['con.execute("COMMIT")','consumer.commit(asynchronous=False)'],375,cy+44,40,50);
text('rows first, bookmark last',750,1362,44);
const gy=1840,s=0.45,head=gy-790*s;
person(110,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1390,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('you can remove a repeat. you cannot invent a lost row.',620,1525,{to:[140,head-5],size:44,maxW:660});
cBubble('so repeat it is. then i make repeats harmless.',780,1780,{to:[1360,head-5],size:44,maxW:660});
text('tuan',110,1908,44);cLabel('an',1390-70*0.45,gy-200*0.45,{side:'left'});
signature();
