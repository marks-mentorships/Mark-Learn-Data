// size: 1500x2000
// out: comics/analytics-stack/images/3-10-just-in-time.png
// kit: tools/comic-kit.js
// Reader gets: models get added only when people keep asking (events, then pageviews, then sessions), and once a rule lives in a model, others answer their own questions without waiting for an.
// tbl3(x,y,cols,rows,{size,rh}): sketched table, cols = [[name,width],...]; returns the bottom y
const tbl3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||Math.round(sz*1.6),w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
    text(c[0],cx+14,y+rh*0.7,sz,"start",GREY);rows.forEach((r,j)=>text(String(r[i]),cx+14,y+rh*(j+1)+rh*0.7,sz,"start"));cx+=c[1];});
  return y+h;};
cCaption('model just in time:\nadd a layer only when people ask for it.',150,{size:62});
text('events',275,330,46);text('pageviews',820,330,46);
tbl3(60,350,[['type',220],['session',150],['...',70]],[['page_view','s1','...'],['page_view','s2','...'],['page_ping','s2','...'],['click','s2','...']],{size:38,rh:60});
text('130+ columns, slow to query',275,705,38,'middle',GREY);
arrow([[520,500],[550,490],[580,500]],{strokeWidth:2.8});
rect(600,350,440,240,{strokeWidth:3});
['page_view_id','session_id','time_on_page_secs','max_scroll_depth_pct'].forEach((f,i)=>{text(f,820,392+i*60,38);if(i)line(600,350+i*60,1040,350+i*60,{strokeWidth:1.6,stroke:GREY});});
text('1 row =',1070,450,38,'start',GREY);text('1 page view',1070,500,38,'start',GREY);
arrow([[820,600],[835,700],[800,802]],{strokeWidth:2.8});
text('sessions',300,790,46);text('1 row = 1 session',410,790,38,'start',GREY);
tbl3(60,810,[['',480],['s1',150],['s2',150]],[['count_pageviews',1,3],['total_session_time_secs',6,140],['bounced','true','false']],{size:38,rh:60});
highlight(905,760,560,290);
rect(920,775,530,260,{strokeWidth:3});
text('bounce rule, defined once',1185,830,40);
lines(['- only 1 page view','- or no scroll','- or scrolled < 20 secs'],950,890,38,50);
arrow([[915,1000],[880,1010],[850,1020]],{stroke:BLUE,strokeWidth:3.4});
const gy=1870,s=0.62,head=gy-790*s;
person(260,gy,{s,pose:'wave',mood:'happy',look:1});
person(1240,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('bounce rate by week?\ni got it myself.',680,1220,{to:[265,head-6],size:46,maxW:520});
cBubble('the rule lives in the model now.',880,1660,{to:[1235,head-6],size:44,maxW:400});
cLabel('linh',200,1700,{side:'left'});cLabel('an',1290,1700);
signature();
