// size: 1500x2000
// out: comics/airflow/images/1-02-the-empty-morning.png
// kit: tools/comic-kit.js
// Reader gets: Cron starts each script at a fixed time and does not know whether the script before it has finished.
cCaption('three scripts, three alarm clocks. last night the first one was slow.',150,{size:64,maxW:1250});
const ft=frame(230,320,1040,300,'editor','crontab');
lines(['0 2 * * *  python extract.py','0 3 * * *  python transform.py','0 4 * * *  python load.py'],310,ft+65,46,62);
// timeline, 320px per hour
const X=h=>330+(h-2)*340;
highlight(X(3),690,X(3+1/3)-X(3),150);
[[2,3+1/3,690,'extract.py'],[3,4,770,'transform.py'],[4,4.6,850,'load.py']].forEach(([a,b,y,n])=>{
  rect(X(a),y,X(b)-X(a),70,{strokeWidth:2.8});
  if(n==='extract.py')text(n,X(a)+30,y+50,40,'start');else text(n,X(a)-20,y+50,40,'end');});
line(X(2),950,X(5),950);
[2,3,4,5].forEach(h=>{line(X(h),938,X(h),964,{strokeWidth:2.4});text(h+':00',X(h),1010,40,'middle',GREY);});
text('extract is not done yet',X(3+1/3)+30,735,42,'start');
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1});person(1110,gy,{s,mood:'unsure',look:-1});
cBubble('my dashboard shows half a day of bookings.',390,1200,{to:[340,head],size:46,maxW:480});
cBubble('transform started before extract was done.',1100,1200,{to:[1105,head],size:46,maxW:440});
cLabel('linh',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
