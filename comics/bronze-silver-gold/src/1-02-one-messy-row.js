// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-02-one-messy-row.png
// kit: tools/comic-kit.js
// Reader gets: raw data is messy. This one row has a typo in the city, a number typed as text with commas, and a second copy.
cCaption('the ad costs come from a sheet that hoa typed. follow ad 7.',130,{size:62,maxW:1100});
// one of the two sheets
const sheet=(x,y,name)=>{rect(x,y,600,330,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(name,x+20,y-18,42,'start');line(x,y+72,x+600,y+72,{strokeWidth:2.4});
  text('ad_no',x+25,y+50,40,'start',GREY);text('city',x+160,y+50,40,'start',GREY);text('cost',x+575,y+50,40,'end',GREY);
  [['5','Hanoi','6,000,000'],['6','Hoi An','3,000,000'],['7','Da Nagn','4,500,000']].forEach((r,i)=>{const yy=y+130+i*80;text(r[0],x+25,yy,44,'start');text(r[1],x+160,yy,44,'start');text(r[2],x+575,yy,44,'end');});};
sheet(120,370,'march_ads.csv');sheet(780,370,'march_ads_2.csv');
arrow([[420,715],[425,770],[420,835]]);arrow([[1080,715],[1075,770],[1080,835]]);
highlight(315,880,440,150);
rect(100,850,1300,210,{strokeWidth:4});
text('7',150,995,120,'start');text('Da Nagn',330,995,108,'start');text('4,500,000',1365,995,108,'end');
arrow([[230,1240],[200,1160],[190,1085]]);arrow([[590,1240],[560,1160],[535,1085]]);arrow([[1130,1240],[1140,1160],[1130,1085]]);
lines(['in both files:','it comes twice'],230,1300,46,62,'middle');
lines(['a typo:','it is Da Nang'],610,1300,46,62,'middle');
lines(['the commas make it','text, not a number'],1130,1300,46,62,'middle');
const gy=1870,s=0.56;
person(330,gy-15,{s,look:1,mood:'unsure',pose:'think'});text('hoa, marketing',330,1920,44);
cBubble('i sent it twice. just to be sure.',920,1600,{to:[385,gy-395],size:52,maxW:480});
text('a made-up sheet',860,1920,42,'middle',GREY);
signature();
