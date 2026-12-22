// size: 1500x2000
// out: comics/ai-agents/images/2-02-first-call.png
// kit: tools/comic-kit.js
// Reader gets: everything is built on one call: send a list of messages, get one reply with content, a stop reason and usage.
cCaption('everything starts with one call. messages go in, one reply comes out.',140,{size:64});
frame(110,310,1280,560,'editor','first_call.py');
['model = os.environ.get("AGENT_MODEL", "claude-haiku-5-5")','reply = client.messages.create(','    model=model,','    max_tokens=512,','    messages=[{"role": "user",','               "content": question}],',')']
  .forEach((s,i)=>text(s,150,450+i*60,40,'start'));
arrow([[300,885],[305,950],[300,1025]]);
rect(160,1040,280,150); text('claude',300,1133,56);
arrow([[450,1115],[530,1105],[610,1115]],{stroke:BLUE,strokeWidth:3.6});
highlight(645,1122,260,54);
rect(625,940,800,310); text('reply',1025,990,40,'middle',GREY); line(625,1010,1425,1010,{strokeWidth:2});
[['content','[ text block ]'],['stop_reason','end_turn'],['usage','input and output tokens']].forEach(([k,v],i)=>{
  const y=1110+i*55-0; text(k,660,y,40,'start'); text(v,930,y,40,'start');});
text('max_tokens is a cap, not a target.',1025,1330,42,'middle',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'happy',look:1});
cLabel('an',280,gy-190);
cBubble('it is just a function call. no magic.',760,1570,{to:[290,head+20],size:46,maxW:480});
signature();
