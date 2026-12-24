// size: 1500x2000
// out: comics/normal-forms/images/1-04-a-key-of-two.png
// kit: tools/comic-kit.js
// Reader gets: a key finds exactly one row, and here it takes two columns together, the home and the host: a composite key.
const tick=(x,y)=>{line(x,y,x+22,y+26,{strokeWidth:5});line(x+22,y+26,x+68,y-34,{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};

cCaption('home 14 has three rows. what finds just one of them?',150,{size:64,maxW:1000});
// the map: homes down the side, hosts along the edge, the share in the square
const gx=400,gt=460,cw=250,ch=112;
highlight(gx+8,gt+2*ch+8,cw-16,ch-16);
text('host_id',gx-30,360,40,'end',GREY);text('listing_id',45,430,40,'start',GREY);
[['4','Quang Bui'],['8','Hieu Ly'],['9','Nga Ho'],['10','Duc Mai']].forEach(([i,n],k)=>{text(i,gx+cw*(k+0.5),360,48);text(n,gx+cw*(k+0.5),425,42);});
[['9','Beach Cabin'],['10','Lantern House'],['14','Sunrise Suite'],['24','Blue Door']].forEach(([i,n],k)=>{
  text(i,gx-295,gt+ch*k+72,46,'end');text(n,gx-275,gt+ch*k+72,38,'start');});
rect(gx,gt,cw*4,ch*4,{strokeWidth:3});
[1,2,3].forEach(k=>{line(gx+cw*k,gt,gx+cw*k,gt+ch*4,{strokeWidth:1.6});line(gx,gt+ch*k,gx+cw*4,gt+ch*k,{strokeWidth:1.6});});
[[0,0,50],[0,1,50],[1,3,100],[2,0,50],[2,2,30],[2,3,20],[3,0,100]].forEach(([r,c,v])=>text(v,gx+cw*(c+0.5),gt+ch*r+75,54));
text('the number in a square is the share, share_pct',gx,970,40,'start',GREY);
// the count: which choice tells the 30 rows apart
text('all 30 rows of the sheet:',80,1120,46,'start');
[['listing_id','24 different',0],['host_id','10 different',0],['both together','30 different',1]].forEach(([a,b,ok],k)=>{const y=1210+k*90;
  text(a,80,y,48,'start');text(b,430,y,48,'start');ok?tick(770,y-18):cross(800,y-16);});
const gy=1860,s=0.68,head=gy-790*s;
person(1190,gy,{s,mood:'happy',look:-1});
cBubble('home and host together: a composite key.',700,1625,{to:[1120,head+90],size:50,maxW:480});
cLabel('an',1190+75*s,gy-200*s);
lines(['hosts get a number too, because names can repeat:','two homes are both called Cozy Studio.'],80,1865,40,52,'start',GREY);
signature();
