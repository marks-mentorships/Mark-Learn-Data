// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-05-overwrite-one-day.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: overwrite deletes one day and writes it again (delete+insert). In one transaction all of it happens or nothing, so nobody sees an empty day.
cCaption('overwrite: empty the box of 4 january,\nthen fill it again.',150,{size:64,maxW:1400});
const X=[300,705,1095],bw=255,bh=300,R=[['43'],['44']],o={ch:88,size:56,lab:46,m:18};
[['before run 2',''],['DELETE','the day'],['INSERT','the new rows']].forEach(([a,b],i)=>{text(a,X[i]+bw/2,365,50);if(b)text(b,X[i]+bw/2,418,42,'middle',GREY);});
lines(['the job','sees'],145,600,46,58,'middle');
X.forEach((x,i)=>dayBox(x,480,bw,bh,'4 january',i===1?[]:R,o));
text('empty',X[1]+bw/2,630,52,'middle',GREY);
[0,1].forEach(i=>arrow([[X[i]+bw+25,650],[X[i]+bw+72,645],[X[i]+bw+118,650]],{strokeWidth:3.6}));
// one transaction around the two steps
rect(635,298,800,530,{strokeWidth:3,stroke:GREY,strokeLineDash:[16,13],roughness:0.8});
text('one transaction: all of it happens, or nothing',1440,885,46,'end');
highlight(X[1]-20,1000,bw+40,bh+28);
X.forEach(x=>dayBox(x,1010,bw,bh,'4 january',R,o));
person(145,1300,{s:0.44,mood:'happy',look:1});text('linh sees',145,1365,46);
text('no empty day',X[1]+bw/2,1378,50);
text('the 42 older rows lie in the boxes of other days.',750,1475,42,'middle',GREY);
const gy=1880,s=0.44;
person(260,gy,{s,mood:'happy',look:1});cLabel('tuan',300,1830);
cBubble('and if the job crashes\nafter the DELETE, the old\nrows are still there.',880,1670,{to:[312,gy-640*s],size:46,maxW:640});
signature();
