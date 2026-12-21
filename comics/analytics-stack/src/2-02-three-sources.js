// size: 1500x2000
// out: comics/analytics-stack/images/2-02-three-sources.png
// kit: tools/comic-kit.js
// Reader gets: data lives in three kinds of places (the app db, tools reached by API, hand-typed sheets), and the sheets have the most mistakes.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:2.8}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  for(let r=2;r<rows.length;r++)line(x,y+r*rh,x+w,y+r*rh,{strokeWidth:1.8});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('an makes a list of where the data lives. it lives in three kinds of places.',150,{size:62});
const C=[250,750,1230];
[['1  app db','orders, users'],['2  tools','reached by API'],['3  a sheet','typed by people']].forEach(([a,b],i)=>{text(a,C[i],360,50);text(b,C[i],412,38,'middle',GREY);});
line(500,330,500,900,{strokeWidth:2,stroke:GREY}); line(990,330,990,900,{strokeWidth:2,stroke:GREY});
// 1: app db with its orders table
cyl(C[0]-80,460,160,140); text('app db',C[0],555,38);
tbl(C[0]-195,650,[120,130,140],62,[['id','user','total'],['101','7','25'],['102','3','40']]);
// 2: tools behind an API
['CRM','ads','web stats'].forEach((n,i)=>{const y=470+i*115;rect(C[1]-190,y,250,85);text(n,C[1]-65,y+57,42);});
arrow([[C[1]+90,520],[C[1]+140,600],[C[1]+90,690]],{strokeWidth:2.8});
text('API',C[1]+180,615,46);
// 3: the hand-typed sheet
highlight(C[2]-215,465,430,340);
tbl(C[2]-200,480,[200,200],78,[['city','amount'],['Hanoi','12.5'],['Hanio','12,5'],['Hanoi','12.5']]);
ell(C[2],480+2*78+39,440,78,{stroke:BLUE,strokeWidth:3});
const gy=1850,s=0.64,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
person(1120,gy,{s,pose:'think',mood:'unsure',look:1});
cLabel('linh',285,gy-230,{side:'left'}); cLabel('an',1165,gy-230);
cBubble('i type the city numbers into that sheet myself.',420,1120,{to:[340,head],size:46,maxW:440});
cBubble('Hanio is a typo. and 12,5 is not 12.5.',1060,1120,{to:[1110,head],size:46,maxW:440});
signature();
