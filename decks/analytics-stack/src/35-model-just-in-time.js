// size: 2000x1125
// out: decks/analytics-stack/images/35-model-just-in-time.png
// Reader gets: raw events are turned into small models layer by layer, only when people need them, and the bounce rule lives once in the sessions model.
const grid=(x,y,cw,rh,rows,hdr=true)=>{const w=cw.reduce((a,b)=>a+b,0),h=rh*rows.length;
  rect(x,y,w,h); if(hdr)line(x,y+rh,x+w,y+rh,{strokeWidth:2.8});
  rows.forEach((_,i)=>{if(i>=(hdr?2:1))line(x,y+i*rh,x+w,y+i*rh,{strokeWidth:1.6,stroke:GREY});});
  let cx=x; cw.slice(0,-1).forEach(c=>{cx+=c;line(cx,y,cx,y+h,{strokeWidth:2});});
  rows.forEach((r,i)=>{let cx=x;r.forEach((t,j)=>{text(t,cx+cw[j]/2,y+i*rh+rh*0.7,38,'middle',hdr&&i===0?GREY:INK);cx+=cw[j];});});};

text('a real-world case: model just in time',1000,115,80);

// violet behind the bounce rule, drawn first
highlight(1235,728,680,278);

// layer 1: raw events
text('events',280,255,56);
grid(50,290,[220,150,90],62,[['type','session','…'],['page_view','s1','…'],['page_view','s2','…'],['page_ping','s2','…'],['click','s2','…']]);
text('130+ columns',280,670,40,'middle',GREY);
text('slow to query',280,720,40,'middle',GREY);
arrow([[530,440],[565,430],[612,440]],{strokeWidth:3});

// layer 2: pageviews model
text('pageviews',860,255,56);
grid(625,290,[470],62,[['page_view_id'],['session_id'],['time_on_page_secs'],['max_scroll_depth_pct']],false);
text('1 row = 1 page view',860,610,40,'middle',GREY);
arrow([[1110,420],[1145,410],[1188,420]],{strokeWidth:3});

// layer 3: sessions model, two example sessions
text('sessions',1570,255,56);
grid(1200,290,[500,110,130],70,[['','s1','s2'],['count_pageviews','1','3'],['total_session_time_secs','6','140'],['bounced','true','false']]);
text('1 row = 1 session',1200,650,40,'start',GREY);

// the bounce rule, defined once
rect(1250,745,650,245,{strokeWidth:3});
text('bounce rule, defined once',1575,800,40);
lines(['- only 1 page view','- or no scroll','- or scrolled < 20 secs'],1285,862,40,50,'start');
arrow([[1790,742],[1800,680],[1780,586]],{stroke:BLUE,strokeWidth:3});

// the idea
text('let usage drive modeling',60,850,58,'start');
text('add a layer only when',60,920,42,'start',GREY);
text('people ask for it',60,972,42,'start',GREY);
signature();
