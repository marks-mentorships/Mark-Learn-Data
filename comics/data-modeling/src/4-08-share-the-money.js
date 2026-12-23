// size: 1500x2000
// out: comics/data-modeling/images/4-08-share-the-money.png
// kit: tools/comic-kit.js
// Reader gets: when money must be shared, each bridge row gets a weight, and the weights of one listing add up to 1.
cCaption('bao pays the hosts. this home has three of them.',150,{size:64,maxW:1100});
rect(40,490,360,190);text('booking 118:',220,565,44);text('11,700,000',220,635,48);
[['Quang Bui','0.5, 5,850,000',350],['Nga Ho','0.3, 3,510,000',585],['Duc Mai','0.2, 2,340,000',820]].forEach(([n,v,y])=>{
  line(402,585,558,y,{strokeWidth:3});rect(560,y-80,450,160);text(n,785,y-12,46);text(v,785,y+50,42);});
// bracket
curve([[1030,275],[1065,300],[1062,550],[1090,585]],{strokeWidth:3});curve([[1090,585],[1062,620],[1065,870],[1030,895]],{strokeWidth:3});
highlight(1096,598,352,70);
text('0.5 + 0.3 + 0.2 = 1',1105,565,38,'start');
text('together 11,700,000',1105,645,38,'start');
line(1230,705,1250,728,{strokeWidth:4.5});line(1250,728,1290,675,{strokeWidth:4.5});
frame(230,930,1040,170,'editor');text('sum(f.amount_vnd * x.weight)',750,1063,46);
text('weight = share_pct / 100',750,1150,40,'middle',GREY);
const gy=1880,s=0.53,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'unsure',look:1});
person(1280,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('do i pay each host the full amount?',500,1310,{to:[235,head-4],size:46,maxW:600});
cBubble('each one gets a share. the shares add up to 1.',892,1590,{to:[1225,head+30],size:44,maxW:440});
cLabel('bao',220+75*s,gy-200*s);cLabel('an',1280+75*s,gy-200*s);
signature();
