// size: 1500x2000
// out: comics/airflow/images/3-05-trigger-another-dag.png
// kit: tools/comic-kit.js
// Reader gets: One dag can start another directly and wait for it to finish.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('at month end, one dag has to start another and wait for the answer',160,{size:60});
rect(80,350,520,450,{strokeWidth:3});text('month_end',340,410,46);
c3box(150,450,380,100,'trigger_report');
arrow([[340,555],[350,600],[340,645]]);
c3box(150,650,380,100,'send_email');
text('waits',630,715,44,'start',GREY);
rect(930,420,500,170,{strokeWidth:3});text('commission_report',1180,520,44);
arrow([[535,470],[730,435],[922,465]]);text('starts it',735,410,38);
arrow([[922,545],[730,580],[535,525]]);text('done',735,625,40);
highlight(130,997,610,54);
c3code(['TriggerDagRunOperator(','    task_id="trigger_report",','    trigger_dag_id="commission_report",','    wait_for_completion=True,',')'],70,820,1360);

const gy=1900,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'neutral',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('without the wait it starts the report and moves on.',390,1275,{to:[290,head],size:44,maxW:460});
cBubble('i want the email after the report. so i wait.',1100,1275,{to:[1210,head],size:44,maxW:460});
cLabel('tuan',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
