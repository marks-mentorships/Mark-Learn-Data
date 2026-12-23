// size: 1500x2000
// out: comics/capstone/images/3-08-write-down-every-run.png
// kit: tools/comic-kit.js
// Reader gets: each run ends with an exit code for other programs and leaves a row in a log, written before the work starts.
cCaption('how does anybody know if last night worked? the run writes it down.',130,{size:58,maxW:1150});
const ty=frame(40,270,1420,330,'terminal');
lines(['$ uv run python -m pipeline.run_daily --day 2020-01-08','...','$ echo $?','1'],80,ty+55,38,58);
text('0: it worked',700,ty+165,42,'start',GREY);text('anything else: it failed',700,ty+225,42,'start',GREY);
text('ops.pipeline_runs',300,665,46,'start');
text('run_day',320,735,40,'start',GREY);text('status',720,735,40,'start',GREY);line(300,755,1000,755);
[['2020-01-08','failed'],['2020-01-08','success']].forEach(([a,b],i)=>{text(a,320,815+i*65,44,'start');text(b,720,815+i*65,44,'start');});
text('first with the API down, then again with it up',750,945,40,'middle',GREY);
// one row over time
line(80,1035,1420,1035,{strokeWidth:3});[250,750,1250].forEach(x=>ell(x,1035,24,24,{fill:INK,fillStyle:'solid'}));
highlight(38,1066,476,62);
text('before the work: running',275,1110,38);
lines(['after: success','or failed'],750,1110,38,50,'middle');
lines(['laptop dies:','it stays running'],1250,1110,38,50,'middle');
const gy=1880,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'neutral',look:1});person(1100,gy,{s,mood:'happy',look:-1});
text('tuan',270,gy+75,46);text('an',1100,gy+75,46);
cBubble('why write the row before the work?',380,1300,{to:[272,head],size:44,maxW:420});
cBubble('a crash cannot write\nanything after.',1070,1320,{to:[1098,head],size:44,maxW:480});
signature();
