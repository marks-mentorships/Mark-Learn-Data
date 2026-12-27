// size: 1500x2000
// out: .shots/course-map.png
// Served as assets/drawings/course-map.webp: cwebp -lossless -z 9 .shots/course-map.png -o assets/drawings/course-map.webp
// Reader gets: which courses come before each of the 17 courses. Start with terminal; 1, 2, 3 and 4 open the capstone.
// NEEDS holds the prerequisites of tools/courses.config.json, by course number (its place in that file). One number = one arrow.
const NEEDS={1:[],2:[1],3:[1],4:[1,2,3],5:[1,2,3,4],6:[2,3],7:[1,3],8:[1,3,4],9:[1,2,3],10:[2,3,4],11:[1,2,3,4],
  12:[3,4,5],13:[3,4,5],14:[1,2,5],15:[1,2,3,4,5],16:[1,3,4,7],17:[1,2,3,4]};
// a course that others need has a rail: a line down from its box. A dot on the rail starts an arrow.
const RAIL={1:460,2:585,3:710,4:835,5:960};
const calm={roughness:0.7,bowing:0.3};
const tip=(x,y,dx,dy,c=INK)=>add(rc.polygon([[x,y],[x-24*dx-11*dy,y-24*dy-11*dx],[x-24*dx+11*dy,y-24*dy+11*dx]],O({stroke:c,fill:c,fillStyle:'solid',roughness:0.8,strokeWidth:2})));
const chip=(n,x,y,c=INK)=>{ell(x,y,42,42,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4,stroke:c,roughness:0.8});text(n,x,y+14,41,'middle',c);};
const PITCH=50, drawn=[], used={L:[],R:[]};
const box=(n,name,x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
  name.forEach((s,i)=>text((i?'':n+'  ')+s,x+w/2,y+h/2+18+(i-(name.length-1)/2)*56,47));};
// boxes: number, words, side of the arrows, left, top, width
const B=[
  [2,['git and GitHub'],'R',550,165,440],[3,['SQL'],'R',675,310,330],[4,['python for data'],'R',800,455,480],[5,['docker'],'R',925,655,355],
  [6,['dbt'],'L',30,485,340],[7,['snowflake'],'L',30,622,340],[16,['AI agents'],'L',30,788,340],[8,['ingestion'],'L',30,980,340],
  [9,['data','modeling'],'L',30,1180,340],[10,['dashboards','and metrics'],'L',30,1380,340],[11,['airflow'],'L',30,1580,340],
  [12,['spark'],'R',1100,903,360],[13,['streaming'],'R',1100,1103,360],[14,['terraform'],'R',1100,1303,360],[15,['CI/CD'],'R',1100,1503,360],
];
const high=n=>Math.max(2,NEEDS[n].filter(p=>RAIL[p]).length)*PITCH+14;
const CAP=1860;
// rails first, so that the arrows sit on top
const bottom={1:140};B.forEach(([n,,,,y])=>bottom[n]=y+high(n));
const last=5*PITCH+1503;
[1,2,3,5].forEach(p=>line(RAIL[p],bottom[p],RAIL[p],p==5?last-20:CAP-14,{...calm,strokeWidth:3.4}));
line(RAIL[4],bottom[4],RAIL[4],CAP-14,{...calm,strokeWidth:7,stroke:BLUE});
for(const [n,name,side,x,y,w] of B){
  const from=NEEDS[n].filter(p=>RAIL[p]), h=high(n), first=y+h/2-(from.length-1)*PITCH/2, L=side=='L';
  from.forEach((p,i)=>{const ay=first+i*PITCH, end=L?x+w+6:x-6, d=L?-1:1;
    used[side].push(ay);
    line(RAIL[p],ay,end-d*16,ay,{...calm,strokeWidth:2.8});tip(end,ay,d,0);
    ell(RAIL[p],ay,17,17,{fill:p==4?BLUE:INK,stroke:p==4?BLUE:INK,fillStyle:'solid',roughness:0.6});
    chip(p,L?end+46:end-42,ay);drawn.push([p,n]);});
  box(n,name,x,y,w,h);
}
// terminal: the one violet swipe
rect(425,40,640,100,{strokeWidth:3.4});highlight(450,54,590,72);text('1  terminal: start here',745,108,54);
// snowflake to ai agents: the only arrow that needs no rail
line(170,736,170,768,{...calm,strokeWidth:2.8});tip(170,784,0,1);chip(7,215,762);drawn.push([7,16]);
// capstone
NEEDS[17].forEach(p=>{const c=p==4?BLUE:INK;tip(RAIL[p],CAP-4,0,1,c);chip(p,RAIL[p],CAP-52,c);drawn.push([p,17]);});
box(17,['capstone'],420,CAP,460,100);
// words
text('which course',35,95,52,'start');text('comes first?',35,160,52,'start');
chip(3,1110,215);line(1132,215,1160,215,{...calm,strokeWidth:2.8});tip(1185,215,1,0);text('do 3 first',1205,231,46,'start');
lines(['shortest route to','the capstone:','1, 2, 3, 4, 17'],1087,310,44,54,'start',BLUE);
signature();
// an arrow on the same height as one from the other side would run into it
used.L.forEach(a=>used.R.forEach(b=>{if(Math.abs(a-b)<12)throw new Error('arrows collide at '+a+' and '+b);}));
const all=Object.entries(NEEDS).flatMap(([n,ps])=>ps.map(p=>p+'>'+n)).sort().join();
if(drawn.map(([p,n])=>p+'>'+n).sort().join()!==all)throw new Error('arrows drawn differ from NEEDS');
