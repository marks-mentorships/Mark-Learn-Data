// size: 1500x2000
// out: comics/airflow/images/3-04-assets.png
// kit: tools/comic-kit.js
// Reader gets: One dag says which data it updates, and another dag runs whenever that data is updated, with no clock.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('when should the report run? not at 7. when the bookings are ready.',160,{size:60});
rect(60,390,330,250,{strokeWidth:3});text('bookings_daily',225,445,42);c3box(120,490,210,90,'load');
rect(1110,390,330,250,{strokeWidth:3});text('revenue_report',1275,445,38);
highlight(605,345,290,370);
cyl(625,360,250,320);text('updated!',750,540,50);
text('s3://homestay/bookings/',750,750,40);
arrow([[335,535],[480,515],[618,535]]);lines(['load','succeeds'],500,420,38,46,'middle');
arrow([[882,535],[990,515],[1102,535]],{stroke:BLUE,strokeWidth:4});lines(['starts the','report'],1000,420,38,46,'middle');
rect(70,800,1360,310,{strokeWidth:2.4});
lines(['bookings = Asset("s3://homestay/bookings/")','','@task(outlets=[bookings])','def load(): ...','','@dag(schedule=[bookings])','def revenue_report(): ...'],110,850,38,40);
text('# in bookings_daily',760,930,38,'start',GREY);text('# the other dag',760,1050,38,'start',GREY);

const gy=1900,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('and if load fails?',390,1270,{to:[290,head],size:44,maxW:460});
cBubble('then no update, and no report with old data.',1100,1270,{to:[1210,head],size:44,maxW:460});
cLabel('linh',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
