// size: 1500x2000
// out: comics/dashboards/images/2-08-bars-start-at-zero.png
// kit: tools/comic-kit.js
// Reader gets: a bar's length is its value, so an axis that does not start at zero lies.
cCaption('same two cities, same numbers. one of these charts lies.',150,{size:62,maxW:1200});
const base=1090,ph=600;
highlight(58,base-24,150,54);
[[215,300000],[955,0]].forEach(([x,lo])=>{
  line(x,base,x,base-ph-30,{strokeWidth:2.6,roughness:0.6});line(x,base,x+460,base,{strokeWidth:2.6,roughness:0.6});
  (lo?[300000,325000,350000,375000,400000]:[0,100000,200000,300000,400000]).forEach(v=>{const y=base-(v-lo)/(400000-lo)*ph;
    line(x-10,y,x,y,{strokeWidth:2});text(v.toLocaleString('en-US'),x-16,y+13,38,'end',GREY);});
  [['Hanoi',394020,'394,020'],['Da Nang',316520,'316,520']].forEach(([n,v,l],k)=>{const h=(v-lo)/(400000-lo)*ph,bx=x+55+k*210;
    rect(bx,base-h,150,h,{fill:INK,fillStyle:'hachure',hachureGap:16,strokeWidth:3,roughness:0.6});
    text(l,bx+75,base-h-18,40);text(n,bx+75,base+52,44);});});
text('march 2026, paid revenue (USD)',750,340,40,'middle',GREY);
line(245,1195,295,1245,{strokeWidth:6});line(295,1195,245,1245,{strokeWidth:6});
line(975,1220,995,1242,{strokeWidth:6});line(995,1242,1035,1190,{strokeWidth:6});
lines(['Hanoi looks','5.7 times as big'],330,1193,44,56);
lines(['Hanoi is','1.24 times as big'],1070,1193,44,56);
const gy=1860,s=0.52,head=gy-790*s;
person(160,gy,{s,mood:'unsure',look:1});
person(1340,gy,{s,mood:'neutral',look:-1});
cBubble('poor da nang. is it that bad?',510,1400,{to:[180,head],size:46,maxW:400});
cBubble('no. look where the axis starts.',900,1640,{to:[1315,head],size:46,maxW:400});
text('bao',160,1915,44);
cLabel('an',1320,1745,{side:'left'});
text('a line may start above zero: there you read the slope',660,1965,38,'middle',GREY);
signature();
