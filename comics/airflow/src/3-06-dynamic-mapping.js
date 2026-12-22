// size: 1500x2000
// out: comics/airflow/images/3-06-dynamic-mapping.png
// kit: tools/comic-kit.js
// Reader gets: `expand()` makes one task per item in a list, and the list is only read when the dag runs.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('a new city opens every few weeks. an does not want to copy a task each time.',160,{size:60});
c3box(580,330,340,90,'get_cities');
text('["Hanoi", "Da Nang", "Hue", "Da Lat"]',750,480,42);
highlight(1105,630,370,188);
['Hanoi','Da Nang','Hue','Da Lat'].forEach((c,i)=>{const x=200+i*367;
  arrow([[750+(i-1.5)*80,505],[(750+(i-1.5)*80+x)/2,575],[x,645]]);
  rect(x-165,650,330,160,{strokeWidth:2.8});text('process_city ['+i+']',x,715,38);text(c,x,775,44);});
text('new!',1300,875,50);
c3code(['@task','def process_city(city):','    print(f"Processing {city}")','','process_city.expand(city=get_cities())'],200,895,1100,40,44);

const gy=1900,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'happy',look:1});
person(1220,gy,{s,mood:'happy',look:-1});
cBubble('we opened in da lat!',390,1290,{to:[290,head],size:44,maxW:460});
cBubble('the dag made a fourth task by itself.',1100,1290,{to:[1210,head],size:44,maxW:490});
cLabel('linh',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
