// size: 1500x2000
// out: comics/terraform/images/3-06-a-module.png
// kit: tools/comic-kit.js
// Reader gets: a module is a folder of code you write once and call many times with different inputs.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});

cCaption('an and tuan need the same thing twice. so it becomes a building block.',130,{size:60,maxW:1300});
highlight(82,394,525,50);
const call=(x,rows)=>{frame(x,270,705,450,'editor','main.tf');codeRows(['module "'+rows[0]+'" {'],x+25,385,38,52);
  codeRows(rows[1],x+55,437,38,52,148);codeRows(['}'],x+25,437+rows[1].length*52,38,52);};
call(35,['bookings',[['source','"./modules/dataset"'],['name','"bookings"'],['owner','"An"']]]);
call(760,['daily_revenue',[['source','"./modules/dataset"'],['name','"daily_revenue"'],['owner','"Tuan"'],['layer','"gold"']]]);
rect(470,850,560,200,{strokeWidth:5});text('modules/dataset',750,970,54);
[['name',560],['owner',750],['layer',940]].forEach(([s,x])=>{rect(x-75,838,150,28,{fill:'#fff',fillStyle:'solid'});text(s,x,912,38);});
arrow([[250,730],[330,810],[490,828]]);arrow([[1250,730],[1170,810],[1010,828]]);
rect(690,1050,120,50);text('path',750,1088,38);
arrow([[690,1085],[500,1100],[380,1150]]);arrow([[810,1085],[1000,1100],[1120,1150]]);
const fold=(x,path,note)=>{rect(x,1165,560,135);line(x,1165,x+15,1140);line(x+15,1140,x+170,1140);line(x+170,1140,x+190,1165);
  text(path,x+280,1220,42);text(note,x+280,1275,38,'middle',GREY);};
fold(90,'lake/bronze/bookings','bookings: ask An');
fold(850,'lake/gold/daily_revenue','daily_revenue: ask Tuan');
text('layer was left out, so it is the default: bronze',750,1355,38,'middle',GREY);
text('new module block? run terraform init again',750,1402,38,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(160,gy,{s,mood:'happy',look:1});
person(1340,gy-50,{s,mood:'happy',look:-1});
cBubble('variables in, outputs out. nothing else gets through.',640,1580,{to:[200,head+10],size:44,maxW:640});
cBubble('same code, twice, and no copying.',980,1835,{to:[1285,head-15],size:44,maxW:420});
text('an',160,1950,44);text('tuan',1340,1890,44);
signature();
