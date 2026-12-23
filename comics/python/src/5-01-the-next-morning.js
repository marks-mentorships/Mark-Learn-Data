// size: 1500x2000
// out: comics/python/images/5-01-the-next-morning.png
// kit: tools/comic-kit.js
// Reader gets: the work an did by hand each morning is now a script that ran before anybody woke up.
cCaption('epilogue: the next morning, the answer is there before an is.',140,{size:62,maxW:1200});
frame(60,270,800,290,'browser','march 2026');
highlight(158,458,606,76);
text('78 confirmed stays',460,430,64);text('249,470,000 VND',460,520,70);
ell(1240,380,150,150);line(1240,380,1240,330);line(1240,380,1275,398);text('scheduler',1240,510,40);
arrow([[1155,400],[980,470],[860,612]],{stroke:BLUE,strokeWidth:3.6});
const step=(x,y,w,a,b)=>{rect(x-w/2,y-65,w,130);text(a,x,y-12,38);text(b,x,y+38,38,'middle',GREY);
 curve([[x+w/2-20,y-62],[x+w/2,y-45],[x+w/2+8,y-58],[x+w/2+38,y-100]],{strokeWidth:5,roughness:0.8});};
step(750,690,380,'1 get the export','python');step(1190,860,380,'2 fix the typos','python');
step(1070,1060,480,'3 take out the commas','python');step(470,1060,460,'4 run the SQL','python, with SQL inside');step(310,860,380,'5 send the answer','python');
arrow([[945,700],[1070,720],[1140,785]]);arrow([[1215,930],[1200,970],[1150,990]]);arrow([[822,1062],[765,1064],[708,1062]]);
arrow([[350,990],[300,970],[285,932]]);arrow([[300,785],[390,715],[550,695]]);
text('ran at night',750,885,56);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',200,1760);cLabel('an',1300,1830,{side:'left'});
cBubble('the number was here at seven. were you up all night?',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('no. i slept.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
