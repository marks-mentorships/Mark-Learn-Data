// size: 1500x2000
// out: comics/terminal/images/5-01-open-a-terminal.png
// kit: tools/comic-kit.js
// Reader gets: an is now the one who helps: the same four steps work for the next person.
cCaption('epilogue: a week later, hoa has a question',150,{size:56,maxW:1420});
let y=frame(80,250,1340,520,'terminal','hoa');
highlight(108,y+236,95,58);
lines(['$ gh repo clone your-name/homestay','Cloning into \'homestay\'...','$ cd homestay','$ ls'],110,y+70,42,70);
['README.txt','exports','reports','scripts','server.log','sheets'].forEach((t,i)=>text(t,[110,385,570,750,930,1180][i],y+360,42,'start'));
['pwd','ls','cat','cd'].forEach((t,i)=>{const x=560+i*170;rect(x,840,140,100,{strokeWidth:2.4});text(t,x+70,905,48);});
const gy=1860,s=0.6,head=gy-790*s;
// hoa's laptop on a small table
rect(60,1660,130,95);line(45,1755,210,1755);line(45,1775,230,1775,{strokeWidth:4});line(60,1775,60,1860);line(215,1775,215,1860);
person(320,gy,{s,mood:'unsure',look:1});person(820,gy,{s,mood:'happy',look:-1});person(1290,gy,{s:0.4,mood:'happy',look:-1});
text('hoa',320,gy+90,48);text('an',820,gy+90,48);text('tuan',1180,gy-20,44);
cBubble('where is the bookings file?',300,1140,{to:[320,head],size:46,maxW:400});
cBubble('start with README.txt. then follow the path.',825,1140,{to:[820,head],size:44,maxW:420});
cBubble('i remember that question.',1250,1330,{to:[1290,gy-790*0.4],size:40,maxW:300,think:true});
signature();
