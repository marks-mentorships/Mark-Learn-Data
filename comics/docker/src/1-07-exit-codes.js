// size: 1500x2000
// out: comics/docker/images/1-07-exit-codes.png
// kit: tools/comic-kit.js
// Reader gets: when a container's main program ends, it leaves a number: 0 means success and anything else is a clue.
cCaption('a container lives as long as its main program. then it leaves a number.',150,{size:62,maxW:1200});
[[70,370,'0',['success']],[790,370,'1',['the program','reported an error']],[70,750,'127',['the command','was not found']],[790,750,'137',['killed from','outside']]].forEach(([x,y,n,ls])=>{
  rect(x,y,640,330,{strokeWidth:3.2});text('container',x+320,y+55,38,'middle',GREY);line(x,y+75,x+640,y+75,{strokeWidth:2});
  text(n,x+160,y+235,110);ls.forEach((l,i)=>text(l,x+430,y+(ls.length>1?190:225)+i*55,40));});
const ty=frame(30,1140,1440,270,'terminal');
text("$ docker inspect --format '{{.State.ExitCode}}' homestay-loader",70,ty+80,40,'start');
highlight(52,ty+108,70,70);text('1',75,ty+160,44,'start');
const gy=1920,s=0.52,head=gy-790*s;
person(1000,gy,{s,pose:'point',mood:'neutral',look:1,to:[1150,1425]});
cBubble('zero is good news. last night\u2019s load says one.',430,1610,{to:[960,head],size:48,maxW:560});
cLabel('an',1000-70*s,gy-380*s,{side:'left'});
signature();
