// size: 1500x2000
// out: comics/streaming/images/3-09-bookmark-in-the-table.png
// kit: tools/comic-kit.js
// Reader gets: if the rows and the bookmark are saved in one transaction of the same database, a crash undoes both or neither.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3bolt=(x,y,k=1,c=INK)=>{const p=[[20,0],[-25,70],[5,70],[-20,140],[45,52],[12,52],[45,0],[20,0]].map(([a,b])=>[x+a*k,y+b*k]);p.slice(1).forEach((q,i)=>line(...p[i],...q,{stroke:c,strokeWidth:3.6,roughness:0.8}));};
cCaption('and if messages have no id at all? then put the bookmark in the same box as the rows.',150,{size:64,maxW:1250});
highlight(438,385,626,70);
text('one DuckDB transaction',750,435,52);
rect(80,470,1340,650,{strokeWidth:4});
text('BEGIN',750,540,48);
text('deliveries',360,630,46);
rect(150,660,420,320);[740,820,900].forEach(y=>line(150,y,570,y,{strokeWidth:1.8,stroke:GREY}));
['evt-0002  ...','evt-0007  ...','evt-0010  ...','...'].forEach((t,i)=>text(t,360,715+i*80,42));
p3bolt(635,720,1.2);
text('kafka_offsets',1050,630,46);
rect(720,660,660,320);line(720,740,1380,740,{strokeWidth:2.6});line(1090,660,1090,980,{strokeWidth:2});
text('kafka_partition',905,715,40);text('next_offset',1235,715,40);
[['0','142'],['1','130'],['2','120']].forEach((r,i)=>{text(r[0],905,800+i*75,44);text(r[1],1235,800+i*75,44);});
text('COMMIT',750,1085,48);
text('crash before COMMIT: both are gone. the batch starts again',750,1185,44);
text('after COMMIT: both are saved',750,1250,44);
p3box(90,1280,1320,90);text('after a crash and a restart: 392 rows. each delivery once',750,1340,44);
text('it keeps the 19 repeats that are in the topic. only an id can catch those',750,1420,38,'middle',GREY);
const gy=1840,s=0.46,head=gy-790*s;
person(160,gy,{s,pose:'rest',mood:'happy',look:1});
person(1320,gy,{s,pose:'think',mood:'happy',look:-1});
cBubble('they can never disagree.',880,1550,{to:[1290,head-5],size:44,maxW:620});
cBubble('and at the start, the loader reads its place from the table.',690,1760,{to:[195,head-5],size:44,maxW:720});
text('tuan',160,1908,44);cLabel('an',1320-70*0.46,gy-200*0.46,{side:'left'});
signature();
