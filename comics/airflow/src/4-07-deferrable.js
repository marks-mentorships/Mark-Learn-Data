// size: 1500x2000
// out: comics/airflow/images/4-07-deferrable.png
// kit: tools/comic-kit.js
// Reader gets: A deferrable sensor hands its waiting to the triggerer, so it does not hold a worker slot while it waits.
cCaption("hoa's sheet is six hours late. who sits and waits for it?",140,{size:62});
text('when a worker slot is used, over 6 hours',880,330,40,'middle',GREY);
const bar=(x,y,w)=>rect(x,y,w,56,{fill:INK,fillStyle:'solid',strokeWidth:2,roughness:0.8});
highlight(60,625,1380,120);
text('poke',80,425,44,'start');bar(380,385,1020);line(380,455,1400,455,{strokeWidth:2});
text('reschedule',80,560,44,'start');for(let i=0;i<14;i++)bar(380+i*77,520,16);line(380,590,1400,590,{strokeWidth:2});
text('deferrable',80,700,44,'start');bar(380,655,30);bar(1370,655,30);
line(425,700,1355,700,{strokeWidth:3,stroke:BLUE,strokeLineDash:[18,14],disableMultiStroke:true});
text('the triggerer watches',890,660,40);
text('needs the triggerer running',890,810,40,'middle',GREY);
const gy=1800,s=0.6,head=gy-790*s;
person(170,gy,{s,look:1});person(1330,gy,{s,mood:'happy',look:-1});
frame(340,1420,820,330,'editor');
lines(['FileSensor(','    task_id="wait_for_sheet",','    filepath="/data/city_sheet.csv",','    deferrable=True,',')'],380,1540,40,47);
cBubble('one small process can watch many files.',390,1100,{to:[180,head],size:46,maxW:440});
cBubble('and the workers do real work.',1110,1100,{to:[1320,head],size:46,maxW:400});
text('tuan',170,gy+80,50);text('an',1330,gy+80,50);
signature();
