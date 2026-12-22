// size: 1500x2000
// out: comics/airflow/images/1-04-the-parts.png
// kit: tools/comic-kit.js
// Reader gets: Airflow is a few programs around one database: one reads the files, one decides what is due, workers do the work, one shows the UI.
cCaption('airflow is not one program. it is a small team around one database.',150,{size:62,maxW:1250});
const pBox=(x,y,n,j)=>{rect(x,y,360,150);text(n,x+180,y+65,48);text(j,x+180,y+118,38,'middle',GREY);};
// dag files: paper stack
[24,12,0].forEach(d=>rect(70+d,350-d,300,170,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));
text('dag files',220,420,48);text('your python',220,475,38,'middle',GREY);
pBox(570,360,'dag processor','reads the files');
rect(1150,370,260,130,{strokeWidth:2.8});line(1150,405,1410,405,{strokeWidth:2.2});text('browser',1280,470,42);
highlight(620,832,260,62);cyl(590,720,320,230);text('metadata db',750,878,44);
pBox(60,760,'scheduler','decides what is due');
pBox(1080,760,'api server','serves the UI');
pBox(60,1140,'worker','runs the task');
arrow([[405,430],[480,422],[560,430]]);
arrow([[750,515],[745,610],[750,710]]);
const two=(a,b)=>{arrow(a);const [p,q]=[a[a.length-1],a[0]];const u=Math.atan2(q[1]-p[1],q[0]-p[0]);
  [-0.45,0.45].forEach(d=>line(q[0],q[1],q[0]-26*Math.cos(u+d),q[1]-26*Math.sin(u+d),{strokeWidth:5}));};
two([[428,835],[500,832],[582,835]]);two([[918,835],[1000,832],[1072,835]]);two([[1270,750],[1275,630],[1270,510]]);
arrow([[240,918],[232,1020],[240,1132]],{stroke:BLUE,strokeWidth:4});
arrow([[428,1185],[800,1170],[1140,1070],[1250,920]]);
text('success or failed',790,1105,40);
const gy=1890,s=0.5,head=gy-790*s;
person(1150,gy,{s,pose:'point',to:[1270,1480],look:-1,mood:'happy'});
cBubble('the database is the memory. the others all depend on it.',620,1470,{to:[1125,head],size:46,maxW:520});
cLabel('tuan',1150+70*s,gy-380*s);
signature();
