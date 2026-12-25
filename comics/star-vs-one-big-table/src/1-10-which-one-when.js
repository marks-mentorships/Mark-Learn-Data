// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: start with a star when people ask many questions about more than one kind of row. Add one big table from it for a group that only filters and adds up, or when joins get too slow.
cCaption('many questions, or one group\nwith one kind of question?',150,{size:64});
rect(60,320,1380,520,{strokeWidth:3.4});
obStar(350,580,0.7,['bookings','home','guest','day'],38);
highlight(645,350,165,84);text('star',660,415,72,'start');text('start here',1400,410,50,'end');
text('take this when',660,490,44,'start',GREY);
lines(['people ask many questions,','you have more than one kind of','row, or you also count homes','that nobody has booked.'],660,560,48,64);
arrow([[350,846],[350,890],[350,955]],{strokeWidth:4.5});text('built from the star',390,915,46,'start');
rect(60,970,1380,500,{strokeWidth:3.4});
obWide(100,1000,1300,135,12,3);
text('one big table',100,1218,72,'start');text('take this when',590,1216,44,'start',GREY);
lines(['one group of readers asks about one kind of row,','and only wants to filter, group and add up.','or your data is so big that joins get too slow.'],100,1295,48,60);
const gy=1870,s=0.44,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});text('an',210,1928,46);
cBubble('a small team\nwith one kind of row?\nthe big table alone\ncan be enough.',850,1690,{to:[255,head+30],size:44,maxW:760});
signature();
