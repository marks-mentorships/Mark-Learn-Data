// size: 1500x2000
// out: comics/capstone/images/1-04-raw-is-text.png
// kit: tools/comic-kit.js
// Reader gets: the raw layer keeps every value of a file as text, exactly as it arrived, so nothing is lost before you decide how to clean it.
cCaption('first rule: copy the data exactly as it is, typing mistakes too',140,{size:60,maxW:1200});
text('city_sheet.csv',60,350,40,'start');
rect(25,370,515,340);
['city;region;commission_pct','Hanoi;North;12.5','Hanio;North;12,5','Hanoi;North;12.5','Da Nang;Central;10'].forEach((l,i)=>text(l,45,425+i*62,38,'start'));
arrow([[550,540],[608,540]]);
text('raw.city_sheet',620,350,40,'start');
const cx=[625,790,960,1280];
['city','region','commission_pct','_loaded_at'].forEach((h,i)=>text(h,cx[i],425,38,'start'));
line(615,445,1475,445);
[['Hanoi','North','12.5'],['Hanio','North','12,5'],['Hanoi','North','12.5'],['Da Nang','Central','10']].forEach((r,i)=>{const y=510+i*62;
  r.forEach((v,j)=>text(v,cx[j],y,38,'start'));ell(1370,y-13,46,46,{strokeWidth:2.4});line(1370,y-13,1370,y-29,{strokeWidth:2.4});line(1370,y-13,1383,y-7,{strokeWidth:2.4});});
const ty=frame(180,750,1140,280,'editor');
highlight(755,ty+153,372,52);
text('create or replace table raw.city_sheet as',220,ty+50,38,'start');
text('select *, current_timestamp as _loaded_at',220,ty+97,38,'start');
text('from read_csv(\'source/city_sheet.csv\', delim = \';\',',220,ty+144,38,'start');
text('header = true,',488,ty+191,38,'start');text('all_varchar = true)',766,ty+191,38,'start');
text('ask for a number: try_cast(\'12,5\' as decimal(4, 1)) gives NULL',W/2,1095,38);
text('keep it as text: 12,5 is still there',W/2,1155,38);
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'neutral',look:-1});
text('an',230,gy+75,46);text('tuan',1150,gy+75,46);
cBubble('later, in SQL. raw is your proof.',1070,1340,{to:[1148,head],size:44,maxW:420});
cBubble('hanio is wrong. shall i fix it now?',380,1340,{to:[240,head],size:44,maxW:470});
signature();
