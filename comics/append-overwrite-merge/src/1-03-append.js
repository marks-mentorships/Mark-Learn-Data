// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-03-append.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: append adds the new rows and never looks at the old ones. It is simple and fast, and a second run adds the same rows again.
cCaption('append: put the new rows on top.\nnobody looks at the rows below.',150,{size:64,maxW:1400});
const x=100,fl=1830,w=580,h=150;
for(let i=0;i<42;i++)line(x+(i%3)*5,fl-6-i*8,x+w-(i%4)*5,fl-6-i*8,{strokeWidth:2,stroke:GREY,roughness:0.7});
line(x-50,fl+4,x+w+50,fl+4,{strokeWidth:4});
const y1=pile(x,fl-346,w,h,[['43','3,000,000'],['44','1,500,000'],['43','3,000,000'],['44','1,500,000']],{mark:2,size:72,floor:false});
const br=(a,b,t,u)=>{const c=w+x+45;line(c,a,c+30,a,{strokeWidth:3});line(c+30,a,c+30,b,{strokeWidth:3});line(c,b,c+30,b,{strokeWidth:3});
  text(t,c+58,(a+b)/2+(u?-8:16),56,'start');if(u)lines(u,c+58,(a+b)/2+48,42,52,'start',GREY);};
br(y1+8,y1+2*h-16,'run 2',['the same','two rows']);br(y1+2*h+8,y1+4*h-16,'run 1');br(fl-336,fl-8,'42 older rows');
frame(100,340,860,220,'editor');lines(['INSERT INTO bookings','SELECT * FROM new_rows;'],145,470,50,64);
const gy=1830,s=0.86;
person(1290,gy,{s,mood:'unsure',look:-1});
cBubble('simple and fast. but it cannot see that 43 is already there.',1160,790,{to:[1285,gy-790*s-8],size:48,maxW:460});
cLabel('an',1240,1745,{side:'left'});
signature();
