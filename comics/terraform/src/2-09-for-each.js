// size: 1500x2000
// out: comics/terraform/images/2-09-for-each.png
// kit: tools/comic-kit.js
// Reader gets: for_each writes one block for many things and names each copy, so removing one does not disturb the others.
cCaption('three blocks that say the same? write one, and name the copies.',90,{size:56,maxW:1200});
let y=frame(40,205,900,400,'editor','main.tf');
highlight(102,y+64,418,50);
const T=(s,x,i)=>text(s,x,y+50+i*48,38,'start');
T('resource "local_file" "layer" {',75,0); T('for_each = var.layers',113,1);
T('filename',113,3);T('=',285,3);T('"lake/${each.key}/README.md"',320,3);
T('content',113,4);T('=',285,4);T('"Layer: ${each.key}\\n"',320,4);
T('}',75,5);
lines(['var.layers =','["bronze", "silver", "gold"]','type set(string)'],985,330,38,56,'start',GREY);
arrow([[600,610],[620,635],[640,660]]);
['bronze','silver','gold'].forEach((n,i)=>{const x=200+i*400;curve([[x,690],[x+5,665],[x+100,665],[x+125,690]]);rect(x,690,300,130);
  text(n,x+150,740,40);text('README.md',x+150,795,38);});
y=frame(200,850,1100,290,'terminal','layers');
lines(['$ terraform state list','local_file.layer["bronze"]','local_file.layer["gold"]','local_file.layer["silver"]'],240,y+48,38,48);
text('take silver away',750,1200,48);
const box=(x,y,s,w=226,o={})=>{rect(x,y,w,64,o);text(s,x+w/2,y+46,38,'middle',o.stroke||INK);};
const cross=(x,y,w)=>{line(x+10,y+8,x+w-10,y+56,{strokeWidth:2.4});line(x+10,y+56,x+w-10,y+8,{strokeWidth:2.4});};
rect(40,1225,1420,150,{strokeWidth:2}); text('for_each, by name',60,1270,40,'start');
box(370,1292,'bronze'); box(620,1292,'silver'); cross(620,1292,226); box(880,1292,'gold');
text('1 destroyed',1275,1335,40);
rect(40,1395,1420,262,{strokeWidth:2}); text('count, by number',60,1440,40,'start');
['[0] bronze','[1] silver','[2] gold'].forEach((s,i)=>box(370+i*255,1450,s));
text('after:',350,1578,38,'end',GREY);
box(370,1532,'[0] bronze'); box(625,1532,'[1] gold'); box(880,1532,'[2] gold'); cross(880,1532,226);
text('replaced',738,1640,38,'middle',GREY); text('destroyed',993,1640,38,'middle',GREY);
text('2 destroyed,',1275,1520,40); text('1 made again',1275,1568,40);
const gy=1975,s=0.38,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('names stay put. numbers shift.',850,1800,{to:[385,head+30],size:46,maxW:460});
cLabel('an',250,1895,{side:'left'});
signature();
