// size: 1500x2000
// out: comics/airflow/images/3-09-retries.png
// kit: tools/comic-kit.js
// Reader gets: Retries handle short outages, waiting longer each time, and a timeout stops a task that hangs.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('3 in the morning. the payments API is down for a few minutes.',160,{size:60});
text('task fetch',750,370,44);
line(100,480,1400,480,{strokeWidth:3});
[[180,'try 1'],[520,'try 2'],[1320,'try 3']].forEach(([x,t],i)=>{ell(x,480,110,110,{fill:'#fff',fillStyle:'solid'});
  i<2?c3cross(x,480):c3tick(x,480,30);text(t,x,600,44);});
text('wait',350,455,40);text('wait longer',920,455,40);
highlight(220,742,190,52);
c3code(['@task(','    retries=2,','    retry_delay=timedelta(minutes=5),','    retry_exponential_backoff=True,','    execution_timeout=timedelta(minutes=30),',')','def fetch(): ...'],130,670,1240);
text('2 retries = 3 tries',420,1130,42,'middle',GREY);text('stop it if it hangs',1060,1130,42,'middle',GREY);
rect(830,1530,230,230,{strokeWidth:3});line(945,1530,945,1760,{strokeWidth:2});line(830,1645,1060,1645,{strokeWidth:2});
curve([[900,1553],[872,1578],[878,1613],[912,1623]],{strokeWidth:3});curve([[900,1553],[895,1583],[898,1606],[912,1623]],{strokeWidth:3});
const gy=1860,s=0.55,head=gy-790*s;
person(1220,gy,{s,mood:'happy',look:-1});
cBubble('it fixed itself. a bug in my code would not.',700,1310,{to:[1200,head],size:46,maxW:480});
cLabel('an',1220+70*s,gy-380*s);
signature();
