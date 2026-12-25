// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: not sure? start with SQL tables. take a document store for things you read as a whole, key-value for one value by its key, wide-column for a flood of writes, a graph for links.
cCaption('not sure? start with SQL.',140,{size:70});
rect(60,215,1380,370,{strokeWidth:4});
line(180,330,310,400,{strokeWidth:3});line(480,330,340,400,{strokeWidth:3});line(180,480,310,400,{strokeWidth:3});line(480,480,340,400,{strokeWidth:3});line(510,310,510,400,{strokeWidth:3});
const mt=(x,y,w=130,h=76)=>{rect(x,y,w,h,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'});line(x,y+26,x+w,y+26,{strokeWidth:2.2});};
mt(95,265);mt(445,265);mt(265,362,140);mt(95,460);mt(445,460);mt(460,362,115);
highlight(646,248,335,74);
text('SQL tables',660,305,60,'start');text('start here',1400,300,46,'end');
text('take this when',660,368,42,'start',GREY);
lines(['you do not know all the questions yet.','tables can be joined in new ways.'],660,440,42,62);
const card=(x,y,name,ls)=>{rect(x,y,680,385,{strokeWidth:3.2});text(name,x+290,y+88,52,'start');text('take this when',x+290,y+150,42,'start',GREY);lines(ls,x+35,y+270,44,66);};
card(60,605,'document',['you mostly read a whole thing,','like the page of one home.']);
paper(110,640,170,165,{fold:36});[690,722,754,782].forEach((y,i)=>line(135,y,i?250:215,y,{strokeWidth:3}));
card(760,605,'key-value',['you know the key and want','its value, like a login.']);
rect(785,690,80,70,{strokeWidth:3});text('5',825,742,46);arrow([[875,726],[895,723],[925,726]],{strokeWidth:3.4});rect(935,690,95,70,{strokeWidth:3,fill:INK,fillStyle:'hachure',hachureGap:9});
card(60,1010,'wide-column',['new rows rush in all day,','and you know the questions.']);
[4,2,3].forEach((n,r)=>{for(let k=0;k<n;k++)rect(85+k*58,1050+r*56,52,44,{strokeWidth:2.8});});
card(760,1010,'graph',['you follow lines, step by step,','like who knows whom.']);
const P=[[815,1070],[985,1065],[900,1130],[820,1190],[990,1185]];
[[0,2],[1,2],[2,3],[2,4],[1,4]].forEach(([i,j])=>line(...P[i],...P[j],{strokeWidth:3}));P.forEach(p=>ell(...p,46,46,{fill:'#fff',fillStyle:'solid'}));
const gy=1880,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('our bookings go into tables. linh will have a new question soon.',830,1660,{to:[290,head+70],size:48,maxW:660});
cLabel('an',230+65*s,gy-150*s);
signature();
