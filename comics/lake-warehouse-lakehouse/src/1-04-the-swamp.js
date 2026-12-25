// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-04-the-swamp.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: when nobody writes down what the files are, who owns them and which one is right, a lake turns into a data swamp: cheap to fill, hard to use.
cCaption('what if nobody looks after the lake? months later, hoa needs one number.',140,{size:62,maxW:1250});
// hoa on the bank
const gy=1010,s=0.72,head=gy-790*s;
person(240,gy,{s,mood:'unsure',look:1,pose:'think'});cLabel('hoa, marketing',300,880);
cBubble('what did we book in april?',700,560,{to:[330,head+70],size:52,maxW:440});
curve([[0,1018],[200,1012],[400,1016],[440,1060],[450,1110]],{strokeWidth:3.4});
// the sign
line(1150,640,1175,1140,{strokeWidth:7});
const sign=[rect(985,640,390,190,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'}),highlight(1008,674,346,70),text('data swamp',1180,725,58),text('owner: ?',1180,795,48)];
sign.forEach(n=>n.setAttribute('transform','rotate(6 1180 735)'));
lWave(440,1500,1105);
// reeds
[[560,1105],[590,1110],[1390,1105],[1425,1110],[1455,1100]].forEach(([x,y],i)=>{curve([[x,y+60],[x+4,y-60],[x+14,y-130-i*8]],{strokeWidth:3});ell(x+14,y-150-i*8,16,54,{strokeWidth:2.4,fill:INK,fillStyle:'solid'});});
lFile(90,1190,590,210,['bookings_april_final.csv','199,350,000'],{size:44,rot:-3});
lFile(800,1220,630,210,['bookings_april_final_2.csv','181,650,000'],{size:44,rot:4});
lFile(120,1480,400,100,['2020-04-07.csv'],{size:44,rot:5});
lFile(590,1510,400,100,['07-04-2020.csv'],{size:44,rot:-5});
lFile(1040,1520,400,100,['04-07-2020.csv'],{size:44,rot:3});
text('the same day, three times? or is one the 4th of july?',750,1735,46);
text('the totals differ by the cancelled bookings. no name says so.',750,1835,42,'middle',GREY);
text('a made-up mess',640,1935,40,'middle',GREY);
signature();
