// size: 1500x2000
// out: comics/data-modeling/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about new kinds of questions, answered by new tables around the same dimensions.
cChapter('chapter 4','one model, many questions','months, steps, tickets and shared money');
const lk41=(a,b,o={})=>line(a[0],a[1],b[0],b[1],Object.assign({strokeWidth:3},o));
const F=[750,1360],D=[750,1080],G=[240,1360],L=[1260,1360],N=[[240,1080],[1260,1080],[750,1660]];
[D,G,L].forEach(p=>lk41(F,p));
const dash={strokeLineDash:[16,14],roughness:1};
[[N[0],D],[N[0],G],[N[1],D],[N[1],L],[N[2],G],[N[2],L]].forEach(([a,b],i)=>lk41(a,b,Object.assign({stroke:GREY},dash)));
[['fct_bookings',F,380,150],['dim_date',D,300,120],['dim_guest',G,300,120],['dim_listing_history',L,390,120]].forEach(([n,[x,y],w,h])=>{
  rect(x-w/2,y-h/2,w,h,{fill:'#fff',fillStyle:'solid'});text(n,x,y+16,n.length>15?40:48);});
N.forEach(([x,y],i)=>{rect(x-150,y-70,300,140,Object.assign({stroke:i===2?BLUE:INK,fill:'#fff',fillStyle:'solid'},dash));text('?',x,y+30,90);});
signature();
