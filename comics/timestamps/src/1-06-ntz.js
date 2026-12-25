// size: 1500x2000
// out: comics/timestamps/images/1-06-ntz.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: NTZ (no time zone) keeps only what the clock on the wall said, so nobody can say which moment it was. That is right for "check-in from 14:00".
cCaption('now the offset is missing.\nwhich moment was 10:30?',140,{size:64});
tsNail(400,590,175);tsClock(400,590,175,10,30);
highlight(665,512,620,110);text('2020-01-04 10:30',975,592,76);
text('NTZ: no time zone',975,700,54);text('a column type: it keeps only',975,765,46);text('what the clock said',975,823,46);
// three moments that are possible, on a UTC line
const y0=1110;line(80,y0,1420,y0,{strokeWidth:4});text('UTC, 4 january',1420,y0-35,42,'end',GREY);
[[260,'03:30','Hanoi?'],[650,'10:30','UTC?'],[930,'15:30','New York?']].forEach(([x,t,n])=>{tsPin(x,y0,1.35,true);text(t,x,y0+65,54);text(n,x,y0+125,48);});
const gy=1880,s=0.62,head=gy-790*s;
person(170,gy,{s,look:1,mood:'unsure',pose:'think'});cLabel('an',215,gy-90,{size:46});
cBubble('nobody can say, unless\nsomebody wrote down\nwhich clock it was.',655,1500,{to:[225,head+60],size:46,maxW:600});
// the door of a home
rect(1050,1350,360,520,{strokeWidth:3.6});ell(1375,1640,24,24,{strokeWidth:3});
rect(1085,1420,290,175,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text('check-in',1230,1490,48);text('from 14:00',1230,1555,48);
text('a made-up sign',1230,1320,42,'middle',GREY);lines(['at the door, the','clock on the wall','is enough.'],1015,1735,46,58,'end');
signature();
