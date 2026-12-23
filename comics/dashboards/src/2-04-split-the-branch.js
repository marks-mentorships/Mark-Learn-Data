// size: 1500x2000
// out: comics/dashboards/images/2-04-split-the-branch.png
// kit: tools/comic-kit.js
// Reader gets: splitting the branch that moved by channel shows that social is where conversion fell.
cCaption('conversion fell. but in which channel?',170,{size:66,maxW:1300});
rect(530,310,440,150,{strokeWidth:3});text('conversion',750,372,46);text('-17.0%',750,436,52);
highlight(100,834,230,70);
[['social','3.26%','1.30%','-60.1%'],['partner','8.06%','7.79%','-3.3%'],['direct','7.27%','7.16%','-1.6%'],['search','4.49%','4.48%','-0.3%']].forEach(([n,a,b,c],i)=>{
  const x=55+i*355,m=x+160;
  if(i===0)arrow([[560,465],[400,520],[250,615]],{stroke:BLUE,strokeWidth:4});
  else line(750,460,m,620,{strokeWidth:2.6});
  rect(x,625,320,170,{strokeWidth:3});text(n,m,690,48);text(a+' to '+b,m,762,42);text(c,m,887,56);});
const gy=1880,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1330,gy,{s,pose:'point',to:[1130,1520],mood:'neutral',look:-1});
cBubble('three channels hardly moved. social fell off a cliff.',830,1140,{to:[1300,head],size:46,maxW:520});
cBubble('social is mine. let me look.',580,1600,{to:[200,head],size:46,maxW:420});
text('hoa',170,1945,44);
cLabel('an',1310,1760,{side:'left'});
signature();
