// size: 1500x2000
// out: comics/analytics-stack/images/1-02-first-question.png
// kit: tools/comic-kit.js
// Reader gets: the founder asks the new analyst a question that sounds simple: bookings last month, by city.
cCaption('an\u2019s first week. linh drops by with a simple question.',190,{size:66,maxW:1200});
const gy=1700,s=0.8,head=gy-790*s;
person(420,gy,{s,pose:'wave',mood:'happy',look:1});
person(1080,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('how many bookings did we get last month, by city?',440,780,{to:[430,head],size:52,maxW:520});
cBubble('easy! where\u2019s the data?',1090,830,{to:[1085,head],size:52,maxW:360});
[[420,'linh','founder'],[1080,'an','analyst']].forEach(([x,n,r])=>{text(n,x,gy+100,58);text(r,x,gy+160,42,'middle',GREY);});
signature();
