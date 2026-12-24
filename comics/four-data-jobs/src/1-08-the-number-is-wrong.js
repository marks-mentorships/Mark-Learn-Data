// size: 1500x2000
// out: comics/four-data-jobs/images/1-08-the-number-is-wrong.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: when a number is wrong, walk back from the dashboard to the source (the data lineage). The break is between the last wrong place and the first right one.
cCaption('what if january shows 0?\nthey walk back, from the chart to the app.',140,{size:62,maxW:1420});
const w=620,ys=[390,725,1060,1500],rh=80;
// four places, booking 44 in each
text('the chart on 16 january',64,ys[0]-28,48,'start');rect(60,ys[0],w,200,{strokeWidth:3});
text('january',85,ys[0]+60,44,'start',GREY);text('0',262,ys[0]+66,72,'start');text('it should be',85,ys[0]+122,42,'start',GREY);text('1,500,000 VND',85,ys[0]+175,40,'start',GREY);
[['nov',35.05],['dec',28.5],['jan',0]].forEach(([m,v],i)=>{if(v)rect(395+i*92,ys[0]+137-v*3.2,62,v*3.2,{strokeWidth:3,fill:'#999',fillStyle:'hachure',hachureGap:14,roughness:0.7,fillWeight:1.6});text(m,426+i*92,ys[0]+178,38);});line(380,ys[0]+138,660,ys[0]+138,{strokeWidth:3});
fTable(60,ys[1],[['id',110,'end'],['state',245],['revenue_vnd',265,'end']],[[44,'checked_in',0]],{size:44,rh,title:'clean_bookings'});
fTable(60,ys[2],[['id',110,'end'],['state',510]],[[44,'checked_in']],{size:44,rh,title:'raw_bookings'});
fTable(60,ys[3],[['id',110,'end'],['state',510]],[[44,'checked_out']],{size:44,rh,title:'the app'});
[[560,600],[560,895]].forEach(([x,y],i)=>arrow([[x,y],[x+4,(y+ys[i+1])/2],[x,ys[i+1]-12]],{strokeWidth:4}));
// the break
line(560,ys[2]+170,560,ys[2]+238,{strokeWidth:4});fCross(560,ys[2]+280,1.5);line(560,ys[2]+322,560,ys[3]-12,{strokeWidth:4});
highlight(80,ys[2]+243,430,74);text('it breaks here',295,ys[2]+297,54);
// who looks
const s=0.37,who=(x,gy,o,name,l)=>{person(x,gy,{s,...o});text(name,900,gy-235,46,'start',GREY);lines(l,900,gy-172,46,58);};
who(800,ys[0]+195,{mood:'unsure',look:-1},'an, data analyst',['my chart is not broken.','the table says 0 too.']);
lines(['some december stays are','not finished yet. in','january, only booking 44 is.'],900,526,40,48,'start',GREY);
who(800,ys[1]+245,{mood:'neutral',look:-1},'vy, analytics engineer',['my rule is right. raw','still says checked_in.']);
who(800,ys[2]+420,{mood:'unsure',look:-1},'tuan, data engineer',['the app is right.','last night my load','failed. i run it again.']);
text('look at two neighbours at a time. the first pair',60,1765,46,'start');text('that does not agree has the problem between them.',60,1825,46,'start');
text('a made-up failed load',60,1945,40,'start',GREY);
signature();
