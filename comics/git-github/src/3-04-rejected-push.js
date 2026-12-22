// size: 1500x2000
// out: comics/git-github/images/3-04-rejected-push.png
// kit: tools/comic-kit.js
// Reader gets: a push is rejected when GitHub has commits you lack, and the fix is to pull, then push again.
const dot=(x,y,h,o={})=>{const c=o.grey?GREY:INK;ell(x,y,50,50,{stroke:c,strokeWidth:o.grey?1.8:3});text(h,x,y+68,38,'middle',c);};
const link=(x1,y1,x2,y2,o={})=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;line(x1+ux*28,y1+uy*28,x2-ux*28,y2-uy*28,{stroke:o.grey?GREY:INK,strokeWidth:o.grey?1.8:3,roughness:1});};
const tag=(n,x,y,cy)=>{const w=n.length*20+50;rect(x-w/2,y-35,w,70,{strokeWidth:2.6});text(n,x,y+13,38);line(x,y<cy?y+37:y-37,x,y<cy?cy-28:cy+78,{strokeWidth:2.4,roughness:1});};
cCaption('both commit in the same hour. tuan pushes first. then an tries.',150,{size:62,maxW:1200});
const t=frame(80,310,1340,450,'terminal');
highlight(136,t+80,222,54);
[['$ git push',INK],[' ! [rejected]        main -> main (fetch first)',INK],['$ git pull',INK],["Merge made by the 'ort' strategy.",GREY],['$ git push',INK],['   7b5d2a0..3ea3abf  main -> main',GREY]]
 .forEach(([s,c],i)=>text(s,130,t+58+i*59,38,'start',c));
link(300,920,720,850);link(300,920,720,1020);link(720,850,1140,920);link(720,1020,1140,920);
dot(300,920,'d45ef4b');dot(720,850,'7b5d2a0');dot(720,1020,'f865c67');dot(1140,920,'3ea3abf');
text('tuan',720,810,40,'middle',GREY);text('an',720,1130,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});person(1230,gy,{s,mood:'neutral',look:-1});
cLabel('an',215,gy-200,{side:'left'});cLabel('tuan',1275,gy-200);
cBubble('red text! did i lose my commit?',350,1260,{to:[270,head],size:44,maxW:420});
cBubble('no. pull, then push. never force it, that deletes mine.',1090,1230,{to:[1225,head],size:44,maxW:540});
signature();
