// size: 1500x2000
// out: comics/ingestion/images/1-08-check-the-status.png
// kit: tools/comic-kit.js
// Reader gets: every API answer has a status code, and a refused request can look like an empty source if you do not check it.
cCaption('bookings come from an API. an sends a request and gets nothing back.',130,{size:60,maxW:1200});
const y=frame(50,260,1400,370,'editor','python');
highlight(80,y+215,180,62);
lines(['r = requests.get(f"{base_url}/v2/bookings", timeout=10)','rows = r.json().get("data", [])','print(r.status_code, rows)'],90,y+60,40,58);
text('401 []',95,y+262,44,'start');
// envelope
const paperFill={fill:'#fff',fillStyle:'solid'};
rect(590,650,740,110,paperFill);
text('{"error": "missing or wrong API key"}',960,714,40);
rect(520,735,860,190,paperFill); curve([[520,735],[950,790],[1380,735]],{strokeWidth:2.4});
text('401',950,882,64);
arrow([[130,y+285],[250,815],[505,835]],{stroke:BLUE,strokeWidth:3.6});
rect(60,950,1380,100,{strokeWidth:2.4});
text('r.raise_for_status()',95,1015,40,'start'); text('stops on every 4xx and 5xx',800,1015,40,'start',GREY);
rect(60,1075,1380,160,{strokeWidth:2.4});
text('Authorization: Bearer <key>',95,1140,40,'start');
text('read the key from an environment variable, never write it in the code',750,1203,38,'middle',GREY);
const gy=1890,s=0.42,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,look:-1});
cBubble('no bookings at all?',270,1378,{to:[235,head],size:46,maxW:300});
cBubble('you were not let in. always check the code first.',1010,1378,{to:[1265,head],size:46,maxW:660});
cLabel('an',230+65*s,gy-380*s);
cLabel('tuan',1270-65*s,gy-380*s,{side:'left'});
signature();
