// size: 1500x2000
// out: comics/git-github/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about Git and GitHub: a mess of file copies on one side, one tidy history on the other.
[['revenue.sql',300,260,-9],['revenue_v2.sql',340,350,7],['revenue_final.sql',290,445,-5],['revenue_final_v2.sql',335,545,4]].forEach(([n,x,y,a])=>{
  const r=rect(x-230,y-50,460,130,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});const t=text(n,x,y+5,40);
  [r,t].forEach(e=>e.setAttribute('transform',`rotate(${a} ${x} ${y})`));});
arrow([[600,420],[680,385],[770,420]],{stroke:BLUE,strokeWidth:4});
const xs=[840,970,1100,1230,1360],y=390;
line(xs[0],y,xs[4],y);
curve([[xs[1],y],[1010,500],[1100,520],[1190,500],[xs[3],y]]);
xs.concat([1100]).forEach((x,i)=>ell(x,i===5?520:y,50,50,{fill:'#fff',fillStyle:'solid'}));
line(1360,365,1360,315,{strokeWidth:2.4});rect(1300,255,120,60,{strokeWidth:2.6});text('main',1360,297,40);
highlight(105,885,1290,115);
text('git and github, drawn',W/2,980,118);
text('how an stopped naming files final_v2',W/2,1110,54,'middle',GREY);
person(750,1810,{s:0.6,pose:'wave',mood:'happy'});
text('an',750,1890,50);
signature();
