// size: 1500x2000
// out: comics/airflow/images/3-03-sensor.png
// kit: tools/comic-kit.js
// Reader gets: A sensor is a task that waits for something, checking again and again until it is there or time runs out.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('hoa uploads the city sheet every morning. nobody knows exactly when.',160,{size:60});
line(80,470,1120,470,{strokeWidth:3});
[['06:00','no'],['06:01','no'],['06:02','no'],['06:03','yes']].forEach(([t,a],i)=>{const x=170+i*270;
  ell(x,390,100,55,{strokeWidth:2.8});ell(x,390,26,30,{fill:INK,fillStyle:'solid',strokeWidth:1.2});
  line(x,452,x,488,{strokeWidth:3});text(t,x,540,42);text(a,x,590,42);});
arrow([[1070,390],[1110,385],[1160,400]]);
c3box(1170,360,270,100,'load_sheet');
highlight(125,802,420,52);
c3code(['wait_for_sheet = FileSensor(','    task_id="wait_for_sheet",','    filepath="/data/city_sheet.csv",','    mode="reschedule",',
  '    poke_interval=60,','    timeout=3600,',')','wait_for_sheet >> load_sheet()'],70,630,820);
text('check every 60 seconds',940,860,40,'start',GREY);arrow([[925,852],[700,868],[525,876]],{strokeWidth:2.2,stroke:GREY});
text('give up after an hour',940,935,40,'start',GREY);arrow([[925,930],[650,932],[450,928]],{strokeWidth:2.2,stroke:GREY});
text('reschedule: free the slot between checks. poke: keep it.',750,1125,38,'middle',GREY);

const gy=1880,s=0.52,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});
person(1220,gy,{s,mood:'happy',look:-1});
cBubble("sorry, traffic! it's uploaded now.",390,1270,{to:[290,head],size:44,maxW:460});
cBubble('no problem. the sensor was waiting.',1100,1270,{to:[1210,head],size:44,maxW:460});
cLabel('hoa',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
