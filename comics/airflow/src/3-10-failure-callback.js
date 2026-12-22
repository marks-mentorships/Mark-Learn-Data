// size: 1500x2000
// out: comics/airflow/images/3-10-failure-callback.png
// kit: tools/comic-kit.js
// Reader gets: A failure callback is a function that Airflow calls once a task has used up all its tries.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('and when every try fails? somebody has to be told.',160,{size:60});
[0,1,2].forEach(i=>{const x=140+i*150;c3cross(x,430,32);text('try '+(i+1),x,520,42);});
text('not on each retry, only at the end',380,610,38,'middle',GREY);
arrow([[490,430],[540,420],[590,430]]);
c3box(600,380,330,100,'alert(context)');
arrow([[940,430],[980,420],[1025,430]]);
rect(1040,340,400,230,{strokeWidth:2.8});text('failure.log',1240,400,44);line(1040,425,1440,425,{strokeWidth:2});
highlight(1065,458,350,60);text('Task load failed',1240,502,42);
c3code(['def alert(context):','    task_id = context["task_instance"].task_id','    with open("failure.log", "a") as f:','        f.write(f"Task {task_id} failed\\n")','','@task(retries=2, on_failure_callback=alert)','def load(): ...'],150,670,1200,40,52);

const gy=1880,s=0.52,head=gy-790*s;
person(280,gy,{s,mood:'neutral',look:1});
person(1220,gy,{s,mood:'happy',look:-1});
cBubble('you already know it failed?',390,1270,{to:[290,head],size:44,maxW:460});
cBubble('yes. airflow told me before you did.',1100,1270,{to:[1210,head],size:44,maxW:460});
cLabel('hoa',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
