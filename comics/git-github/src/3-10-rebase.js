// size: 1500x2000
// out: comics/git-github/images/3-10-rebase.png
// kit: tools/comic-kit.js
// Reader gets: git rebase main replays your commits on top of the newest main, which gives a straight line and new hashes.
const dot=(x,y,h,o={})=>{const c=o.grey?GREY:INK;ell(x,y,50,50,{stroke:c,strokeWidth:o.grey?1.8:3});text(h,x,y+68,38,'middle',c);};
const link=(x1,y1,x2,y2,o={})=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;line(x1+ux*28,y1+uy*28,x2-ux*28,y2-uy*28,{stroke:o.grey?GREY:INK,strokeWidth:o.grey?1.8:3,roughness:1});};
const tag=(n,x,y,cy)=>{const w=n.length*20+50;rect(x-w/2,y-35,w,70,{strokeWidth:2.6});text(n,x,y+13,38);line(x,y<cy?y+37:y-37,x,y<cy?cy-28:cy+78,{strokeWidth:2.4,roughness:1});};
rc.getDefaultOptions().curveFitting=1;
cCaption('while an worked, main moved. she moves her two commits on top of it.',140,{size:60,maxW:1250});
text('before',80,340,48,'start',GREY);
link(250,500,560,430);link(250,500,560,590);link(560,590,880,590);
dot(250,500,'7606b60');dot(560,430,'03144c3');dot(560,590,'0c00b0b');dot(880,590,'d45d110');
rect(720,395,130,70,{strokeWidth:2.6});text('main',785,443,38);line(590,430,718,430,{strokeWidth:2.4});
rect(1035,555,290,70,{strokeWidth:2.6});text('add-refunds',1180,603,38);line(908,590,1033,590,{strokeWidth:2.4});
lines(['$ git switch add-refunds','$ git rebase main'],750,735,42,60,'middle');
text('after',80,870,48,'start',GREY);
link(200,1060,640,920,{grey:true});link(640,920,920,920,{grey:true});
dot(640,920,'0c00b0b',{grey:true});dot(920,920,'d45d110',{grey:true});
highlight(692,1098,156,46);highlight(962,1098,156,46);
link(200,1060,480,1060);link(480,1060,770,1060);link(770,1060,1040,1060);
dot(200,1060,'7606b60');dot(480,1060,'03144c3');dot(770,1060,'ab62705');dot(1040,1060,'96c446d');
rect(415,1180,130,70,{strokeWidth:2.6});text('main',480,1228,38);line(480,1142,480,1178,{strokeWidth:2.4});
rect(1150,1025,290,70,{strokeWidth:2.6});text('add-refunds',1295,1073,38);line(1068,1060,1148,1060,{strokeWidth:2.4});
arrow([[952,918],[1025,945],[1042,1025]],{stroke:BLUE,strokeWidth:4});
const gy=1920,s=0.46,head=gy-790*s;
person(1180,gy,{s,mood:'happy',look:-1});cLabel('an',1225,gy-180);
cBubble('same changes, new parent, so new hashes.',500,1430,{to:[1135,head+15],size:46,maxW:520});
cBubble('main did not move. only my branch did.',1180,1330,{to:[1180,head],size:40,maxW:400,think:true});
signature();
