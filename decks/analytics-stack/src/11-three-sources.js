// size: 2000x1125
// out: decks/analytics-stack/images/11-three-sources.png
// Reader gets: data comes from app databases, third-party tools via API, and hand-typed sheets, and the sheets are the most error-prone.
const table=(x,y,cw,rh,rows,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*rows.length,{strokeWidth:2.8});
  for(let r=1;r<rows.length;r++)line(x,y+r*rh,x+w,y+r*rh,{strokeWidth:r===1?3.2:2});
  let cx=x;cw.forEach((c,i)=>{if(i)line(cx,y,cx,y+rh*rows.length,{strokeWidth:2});cx+=c;});
  rows.forEach((row,r)=>{let px=x;row.forEach((v,i)=>{text(v,px+cw[i]/2,y+r*rh+rh*0.7,size,'middle',r===0?GREY:INK);px+=cw[i];});});};
text('three kinds of sources',1000,115,80);
const C=[330,1000,1670];
line(665,230,665,960,{strokeWidth:2,stroke:GREY});line(1335,230,1335,960,{strokeWidth:2,stroke:GREY});
const hd=[['1  app database','orders, users'],['2  third-party tools','reached by API'],['3  manual data','sheets & CSVs']];
hd.forEach(([a,b],i)=>{text(a,C[i],255,56);text(b,C[i],320,42,'middle',GREY);});
// 1
cyl(C[0]-95,380,190,170);text('app db',C[0],485,40);
table(C[0]-205,620,[130,140,140],70,[['id','user','total'],['101','7','25'],['102','3','40']]);
text('transactional',C[0],900,42,'middle',GREY);
// 2
['CRM','ads','web stats'].forEach((n,i)=>{const y=390+i*130;rect(C[1]-250,y,300,95);text(n,C[1]-100,y+65,44);});
arrow([[C[1]+80,440],[C[1]+130,520],[C[1]+80,600]],{strokeWidth:2.8});
text('API',C[1]+200,530,52);
text('via a connector',C[1],900,42,'middle',GREY);
// 3
highlight(C[2]-262,415,525,350);
table(C[2]-240,430,[240,240],80,[['city','amount'],['Hanoi','12.5'],['Hanio','12,5'],['Hanoi','12.5']]);
ell(C[2],631,490,80,{stroke:BLUE,strokeWidth:3});
text('typed by people',C[2],850,42,'middle',GREY);
text('most error-prone',C[2],910,42);
signature();
