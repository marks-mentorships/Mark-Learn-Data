// size: 1500x2000
// out: comics/ingestion/images/4-04-dlt-remembers.png
// kit: tools/comic-kit.js
// Reader gets: dlt saves the watermark for you, but you still send it to the API and you still handle late rows.
cCaption('dlt also remembers where it stopped. an still has a part to do.',120,{size:60,maxW:1200});
const y=frame(50,250,1400,500,'editor','python');
highlight(165,y+345,530,58);
['@dlt.resource(primary_key="id",','write_disposition="merge")','def bookings(updated_at=','dlt.sources.incremental("updated_at")):','yield fetch_bookings(base_url,','since=updated_at.last_value)']
 .forEach((l,i)=>text(l,[90,130,90,170,130,170][i],y+60+i*66,40,'start'));
lines(['dlt keeps','the watermark'],1210,y+200,40,50,'middle',GREY);
arrow([[1075,y+215],[980,y+240],[890,y+244]]);
text('you send it',1120,y+395,40,'middle',GREY);
arrow([[990,y+385],[860,y+375],[710,y+375]]);
rect(250,790,1000,230,{strokeWidth:2.4});
[['day 1','fetched 500,','loaded 500'],['day 2','fetched 68,','loaded 65'],['day 3','fetched 46,','loaded 45']].forEach((r,i)=>{
  text(r[0],300,858+i*65,40,'start');text(r[1],560,858+i*65,40,'start');text(r[2],920,858+i*65,40,'start');});
lines(['late rows need lag=10800 (3 hours).','deleted rows: still your job.'],750,1085,40,54,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,pose:'think',mood:'neutral',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('68 came, 65 went in?',430,1320,{to:[240,head],size:46,maxW:360});
cBubble('it knew the three from yesterday and dropped them.',1050,1330,{to:[1265,head],size:44,maxW:450});
cLabel('an',230+65*s,gy-380*s);
cLabel('tuan',1270-65*s,gy-380*s,{side:'left'});
signature();
