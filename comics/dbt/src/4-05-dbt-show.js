// size: 1500x2000
// out: comics/dbt/images/4-05-dbt-show.png
// kit: tools/comic-kit.js
// Reader gets: dbt show prints a few rows of a model, or of a quick query, right in the terminal.
cCaption('a quick look, without leaving the terminal',140,{size:60,maxW:1400});
frame(100,230,1300,440,'terminal');
text('$ dbt show --select fct_bookings --limit 3',150,365,42,'start');
const cx=[200,520,860,1100];
['booking_id','first_name','status','amount'].forEach((h,i)=>text(h,cx[i],450,40,'start',GREY));
line(190,470,1270,470,{strokeWidth:2});
[['42','Lan','completed','40'],['43','Khoa','completed','45'],['44','Mai','paid','40']].forEach((r,k)=>r.forEach((c,i)=>text(c,cx[i],522+k*55,42,'start')));
frame(100,720,1300,510,'terminal');
highlight(140,1072,330,54);
lines(['$ dbt show --inline "select status, count(*) as n','  from {{ ref(\'fct_bookings\') }}','  group by 1 order by n desc"'],150,840,42,54);
line(150,1048,520,1048,{strokeWidth:2});
text('status',150,1028,40,'start',GREY);text('n',420,1028,40,'start',GREY);
[['paid','3'],['completed','2'],['cancelled','1']].forEach((r,k)=>{text(r[0],150,1112+k*46,42,'start');text(r[1],420,1112+k*46,42,'start');});
text('dbt ls: list what is in the project',W/2,1285,42,'middle',GREY);
text('dbt parse: check the files, build nothing',W/2,1340,42,'middle',GREY);
const gy=1885,s=0.48,head=gy-790*s;
person(140,gy,{s,pose:'think',mood:'neutral',look:1});
person(1360,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('how many bookings are paid right now?',680,1510,{to:[180,head+20],size:44,maxW:520});
cBubble('three. it took one line.',780,1750,{to:[1320,head+40],size:44,maxW:640});
text('linh',140,gy+65,48);text('an',1250,gy-60,48);
signature();
