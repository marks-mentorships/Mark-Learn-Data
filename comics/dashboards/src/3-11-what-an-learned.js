// size: 1500x2000
// out: comics/dashboards/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
highlight(772,1078,196,66);
['each click runs the whole script again','values go in through ?, never glued into SQL','a cache saves the answer, ttl says how long','key numbers on top, each with a change','all parts of a page follow one rule'].forEach((t,i)=>{const y=480+i*160;
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble("people decide with this page now. what if it's wrong?".replace("'",'\u2019'),900,1430,{to:[360,head],size:48,maxW:560,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
