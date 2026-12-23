// size: 1500x2000
// out: comics/ingestion/images/4-05-describe-the-api.png
// kit: tools/comic-kit.js
// Reader gets: instead of writing request code, you can describe the API to dlt: the key, the pages, the rows and what changed.
cCaption('or an describes the API, and dlt writes the requests.',130,{size:60,maxW:1150});
const y=frame(50,260,1400,940,'editor','config');
highlight(80,y+147,190,56);
const code=(s,yy,x=90)=>text(s,x,y+yy,38,'start');
const note=(s,yy)=>text(s,1410,y+yy,40,'end',GREY);
code('"auth": {"type": "bearer", "token": api_key}',60); note('send the key',112);
code('"paginator": {"type": "cursor",',190); code('"cursor_path": "next_cursor", "cursor_param": "cursor"}',244,130); note('get the next page',296);
code('"data_selector": "data"',374); note('where the rows are',426);
code('"params": {"updated_since": "{incremental.start_value}"}',504); note('send the saved value to the API',556);
code('"incremental": {"cursor_path": "updated_at",',634); code('"initial_value": "2019-01-01T00:00:00Z"}',688,130); note('remember the newest updated_at',740);
[138,322,452,582].forEach(d=>line(90,y+d,1410,y+d,{strokeWidth:1.2,stroke:GREY}));
text('retries for 429 and 5xx: included',750,y+830,40);
const gy=1890,s=0.5,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('my page loop, my retries, my state. now it\u2019s a description.',890,1430,{to:[320,head],size:48,maxW:580});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
signature();
