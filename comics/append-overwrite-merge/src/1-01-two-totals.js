// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-01-two-totals.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a job that copies new rows can run twice. The report then shows 9,000,000 VND instead of 4,500,000, and nothing in the report warns you.
cCaption('what if the job that copies\nthe bookings of 4 january runs twice?',150,{size:64,maxW:1400});
text('the app',315,350,52);
cyl(60,385,510,585,{strokeWidth:4,curveFitting:1});
text('booking',95,568,42,'start',GREY);text('price',535,568,42,'end',GREY);
pile(90,815,450,112,[['44','1,500,000'],['43','3,000,000']],{size:56,wob:0,floor:false});
text('4,500,000 VND',315,893,58);
arrow([[590,690],[665,682],[742,690]],{strokeWidth:4});text('the job',666,645,42);text('2 runs',666,750,42);
frame(765,400,675,560,'browser');text('report',960,441,30,'start',GREY);
text('bookings made on',1102,555,48);text('4 january',1102,615,48);
highlight(812,665,580,130);text('9,000,000',1102,768,112);
text('VND',1102,850,50);text('run 2: ok',1102,920,42,'middle',GREY);
const gy=1800,s=0.46,h=gy-790*s;
[[250,'an, analyst','neutral',1],[750,'tuan, engineer','unsure',0],[1250,'linh, founder','unsure',-1]].forEach(([x,n,mood,look])=>{person(x,gy,{s,mood,look});text(n,x,gy+62,44);});
cBubble('the app has only half of that.',255,1190,{to:[250,h-8],size:46,maxW:300});
cBubble('why did my job run twice?',750,1190,{to:[750,h-8],size:46,maxW:300});
cBubble('so which number is right?',1245,1190,{to:[1250,h-8],size:46,maxW:300});
signature();
