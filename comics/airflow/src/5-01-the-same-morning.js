// size: 1500x2000
// out: comics/airflow/images/5-01-the-same-morning.png
// kit: tools/comic-kit.js
// Reader gets: The same three steps as page 1-02 now run in order, wait for late data, retry and report, so nobody has to watch them.
cCaption('the same three steps as before. but now they know about each other.',130,{size:60});
text('before',80,330,46,'start',GREY);
[[260,'extract.py','2:00',10,-8],[660,'transform.py','3:00',-12,0],[1060,'load.py','4:00',8,8]].forEach(([x,n,t,d,h])=>{
  curve([[x,340+d],[x+310,340-d]],{stroke:GREY});curve([[x+310,340-d],[x+310+d,480]],{stroke:GREY});
  curve([[x+310+d,480],[x-d,480+d]],{stroke:GREY});curve([[x-d,480+d],[x,340+d]],{stroke:GREY});
  text(n,x+155,415,40,'middle',GREY);ell(x+40,535,56,56,{stroke:GREY});line(x+40,535,x+40,517,{stroke:GREY});line(x+40,535,x+(h?54:56),535+h,{stroke:GREY});text(t,x+90,550,40,'start',GREY);});
highlight(60,625,1380,145);
text('after',80,610,46,'start');
[[90,'extract'],[580,'transform'],[1070,'load']].forEach(([x,n])=>{rect(x,640,340,115);text(n,x+150,712,48);
  line(x+285,697,x+297,712,{strokeWidth:4});line(x+297,712,x+322,675,{strokeWidth:4});});
arrow([[440,697],[510,690],[570,697]]);arrow([[930,697],[1000,690],[1060,697]]);
[[260,'waits for late files'],[750,'retries'],[1240,'calls me if it fails']].forEach(([x,t])=>{line(x,765,x,830,{strokeWidth:2});text(t,x,880,40);});
const gy=1800,s=0.5,head=gy-790*s;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=150+i*300;person(x,gy,{s,mood:'happy'});text(n,x,gy+80,50);});
cBubble('what broke last night?',310,1140,{to:[160,head],size:46,maxW:360});
cBubble('nothing you had to know about.',900,1140,{to:[765,head],size:46,maxW:400});
signature();
