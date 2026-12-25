// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-07-one-column.png
// kit: tools/comic-kit.js
// Reader gets: to add up one column, a CSV is read from the first line to the last. In Parquet only the chunks of that column are read. This is projection pushdown.
cCaption('now add up the prices. how much of each file must we read?',150,{size:64,maxW:1200});
rect(230,290,1040,110,{strokeWidth:3.2});text('SELECT sum(amount_vnd) FROM bookings',W/2,362,50);
// the sheet: read line by line
const x=70,y=470,w=400,h=440;
add(rc.polygon([[x,y],[x+w-54,y],[x+w,y+54],[x+w,y+h],[x,y+h]],O({strokeWidth:4.5})));line(x+w-54,y,x+w-54,y+54,{strokeWidth:3});line(x+w-54,y+54,x+w,y+54,{strokeWidth:3});
const z=[];for(let i=0;i<7;i++){const yy=y+85+i*50;line(x+35,yy,x+w-40,yy,{strokeWidth:2.4,stroke:GREY});}
for(let i=0;i<7;i++){const yy=y+73+i*50;line(x+35,yy,x+w-40,yy,{strokeWidth:3.6,stroke:BLUE,roughness:0.8});if(i<6)line(x+w-40,yy,x+35,yy+50,{strokeWidth:2.2,stroke:BLUE,roughness:0.8});}
text('CSV: every line',540,520,56,'start');
rect(540,560,880,110,{fill:'#d8d8d8',fillStyle:'solid',strokeWidth:3.2});text('932 MB read',980,636,68);
lines(['a CSV has no list of places. to find','a price, count the commas on every line.'],540,755,44,64,'start');
// the chest: one column of drawers
const Y=1010,n=4,c=w/4,r=95;highlight(x+3*c+6,Y+6,c-12,n*r-12);
rect(x,Y,w,n*r+60,{strokeWidth:4.5});for(let i=1;i<=n;i++)line(x,Y+i*r,x+w,Y+i*r,{strokeWidth:3});
[1,2,3].forEach(j=>line(x+j*c,Y,x+j*c,Y+n*r,{strokeWidth:2.6}));
for(let i=0;i<n;i++)for(let j=0;j<4;j++)ell(x+(j+0.5)*c,Y+i*r+r/2+8,32,21,{strokeWidth:2.6});
text('Parquet: one drawer on each shelf',540,1060,52,'start');
rect(540,1100,8.3,110,{fill:INK,fillStyle:'solid',strokeWidth:1,roughness:0.3});text('8.8 MB read, of 233',585,1178,68,'start');
lines(['the other drawers stay shut. engineers','call this projection pushdown.'],540,1295,44,64,'start');
text('footer',x+w/2,Y+n*r+43,40);
const gy=1880,s=0.48,head=gy-790*s;
person(1180,gy,{s,look:-1,mood:'happy'});
cBubble('and the answer came\nabout 60 times faster.',640,1650,{to:[1142,head+62],size:52,maxW:800});
cLabel('an',1225,gy-190*s);
text('measured on one laptop, 10 million made-up bookings',60,1880,38,'start',GREY);
signature();
