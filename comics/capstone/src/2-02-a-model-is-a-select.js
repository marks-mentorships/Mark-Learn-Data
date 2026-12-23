// size: 1500x2000
// out: comics/capstone/images/2-02-a-model-is-a-select.png
// kit: tools/comic-kit.js
// Reader gets: a dbt model is one select in one file, and dbt turns it into a view or a table with the file's name.
cCaption('an writes a select. dbt does the create.',160,{size:66,maxW:1400});
highlight(615,280,270,56);
let y=frame(90,270,1320,450,'editor','stg_users.sql');
[['select',0],['cast(user_id as integer) as user_id,',1],['username,',1],['country,',1],['cast(signed_up_on as date) as signed_up_on',1],["from {{ source('raw', 'users') }}",0]]
  .forEach(([s,n],i)=>text(s,140+n*40,y+55+i*58,42,'start'));
arrow([[300,735],[306,785],[300,845]],{strokeWidth:3.4});
text('uv run dbt build --select stg_users',350,805,42,'start');
rect(90,860,1320,260);
text('analytics.stg_users',130,925,48,'start'); text('view',1370,925,44,'end',GREY);
line(90,950,1410,950,{strokeWidth:2.2});
[['user_id','5',130],['username','guest_0005',390],['country','VN',760],['signed_up_on','2019-11-15',1040]].forEach(([h,v,x])=>{
  text(h,x,1005,40,'start'); text(v,x,1083,42,'start');});
line(120,1028,1380,1028,{strokeWidth:2});
text('file name = name in the warehouse',W/2,1185,42,'middle',GREY);
const gy=1825,s=0.52,head=gy-790*s;
person(160,gy,{s,pose:'rest',mood:'happy',look:1});
person(1340,gy,{s,pose:'rest',mood:'happy',look:-1});
text('an',160,gy+65,48); text('tuan',1340,gy+65,48);
cBubble('i never wrote create view.',580,1370,{to:[180,head-5],size:46,maxW:380});
cBubble('dbt adds that part for you.',890,1660,{to:[1320,head-5],size:46,maxW:380});
signature();
