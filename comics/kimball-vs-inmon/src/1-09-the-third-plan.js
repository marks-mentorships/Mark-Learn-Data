// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-09-the-third-plan.png
// kit: tools/comic-kit.js
// Reader gets: a data vault keeps keys in hubs, relations in links and history in satellites, and people still read marts on top of it.
cCaption('a third plan, data vault, splits every row into three kinds of tables.',140,{size:62,maxW:1200});
const cap=(t,x,y)=>text(t,x,y,38,'middle',GREY);
// lines first
line(750,470,750,640,{strokeWidth:3.2});line(330,700,610,700,{strokeWidth:3.2});line(890,700,1170,700,{strokeWidth:3.2});
line(250,770,250,890,{strokeWidth:2.4});line(1250,770,1250,890,{strokeWidth:2.4});line(890,410,1000,410,{strokeWidth:2.4});
const hub=(x,y,a)=>{ell(x,y,340,140,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});text(a,x,y+16,48);};
hub(750,410,'booking 44');hub(250,700,'guest 5');hub(1250,700,'listing 2');
rect(610,640,280,120,{strokeWidth:3.4});text('44, 5, 2',750,717,52);
rect(60,890,390,120,{strokeWidth:2.8});text('Jia Koh, SG',255,967,46);
rect(1000,345,440,130,{strokeWidth:2.8});text('checked_out',1220,398,42);text('1,500,000',1220,452,42);
highlight(970,962,470,128);
rect(960,890,490,210,{strokeWidth:2.8});line(960,956,1450,956,{strokeWidth:2.2});text('from',980,937,40,'start',GREY);text('price',1430,937,40,'end',GREY);
[['2019-10-09','1,500,000'],['2020-02-10','1,400,000']].forEach(([a,b],i)=>{text(a,980,1010+i*62,42,'start');text(b,1430,1010+i*62,42,'end');});
text('hub: only the key',555,425,38,'end',GREY);text('link: what belongs together',775,585,38,'start',GREY);
lines(['satellite: the details,','with every change'],1205,1155,38,50,'middle',GREY);
lines(['good when many sources keep changing','and every change must stay on record'],480,1225,40,54,'middle',GREY);
arrow([[750,775],[745,900],[750,1010]],{strokeWidth:3.4});rect(600,1025,300,110,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});text('a mart',750,1095,50);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1230,gy,{s,mood:'happy',look:-1});
cBubble('do i have to\nread all that?',600,1445,{to:[245,head+45],size:46,maxW:500});
cBubble('no. you still read\na mart, made from it.',800,1730,{to:[1178,head+80],size:46,maxW:800});
cLabel('linh',190+75*s,gy-200*s);cLabel('tuan',1230+70*s,gy-250*s);
signature();
