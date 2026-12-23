// size: 1500x2000
// out: comics/dashboards/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. one number everyone argues about.',170,{size:60,maxW:1340});
const gy=1200,s=0.55,head=gy-790*s;
const who=[[170,'an','analyst',['finds the','answers'],'happy',1],[460,'linh','founder',['asks','questions'],'neutral',0],[750,'hoa','marketing lead',['counts','paid'],'happy',0],[1040,'bao','sales lead',['counts','pending too'],'happy',0],[1330,'tuan','engineer',['built','the app'],'neutral',-1]];
who.forEach(([x,n,r,d,mood,look])=>{person(x,gy,{s,mood,look});text(n,x,gy+95,58);text(r,x,gy+150,40,'middle',GREY);lines(d,x,gy+215,38,46,'middle',GREY);});
cBubble('how much did we earn in march?',740,415,{to:[475,head],size:44,maxW:360});
cBubble('that sounds like an easy question.',260,503,{to:[170,head],size:42,maxW:300,think:true});
highlight(330,1540,720,72);
rect(270,1505,960,370,{strokeWidth:3});
['1  one number, one meaning','2  why did it move?','3  a page linh can open','4  keep it trusted'].forEach((t,i)=>text(t,340,1592+i*82,52,'start'));
signature();
