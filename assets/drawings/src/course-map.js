// size: 1500x2000
// out: .shots/course-map.png
// kit: .shots/courses.js
// The kit is tools/courses.config.json as a script. Make it fresh and render, from the repo root:
//   mkdir -p .shots && { printf 'const CONFIG='; cat tools/courses.config.json; } > .shots/courses.js && node tools/render.mjs assets/drawings/src/course-map.js
// Served as assets/drawings/course-map.webp: cwebp -lossless -z 9 .shots/course-map.png -o assets/drawings/course-map.webp
// Reader gets: what to take first and what next. One row = one level; an arrow = a direct prerequisite.
const fail=m=>{throw new Error(m);};
const slugs=CONFIG.courses.map(c=>c.slug), num=s=>slugs.indexOf(s)+1;
// every course that comes before each course, however far back
const closure=needs=>{const all={};const walk=s=>all[s]??=new Set(needs[s].flatMap(p=>[p,...walk(p)]));slugs.forEach(walk);return all;};
const before=closure(Object.fromEntries(CONFIG.courses.map(c=>[c.slug,c.prerequisites])));
// direct prerequisites: leave out p when another prerequisite already needs it
const direct=s=>[...before[s]].filter(p=>![...before[s]].some(q=>before[q].has(p)));
const level=s=>1+Math.max(0,...direct(s).map(level));

// one entry per level: top, height, font size, boxes from left to right [slug, words, left, width]
const ROWS=[
  [150,120,62,[['terminal',['terminal: start here'],355,720]]],
  [390,120,62,[['git-github',['git and GitHub'],60,560],['sql',['SQL'],690,350],['api',['APIs'],1110,350]]],
  [710,250,58,[['data-modeling',['data','modeling'],40,325],['dbt',['dbt'],410,250],['python',['python','for data'],705,350],['snowflake',['snowflake'],1100,360]]],
  [1195,235,50,[['ingestion',['ingestion'],25,225],['dashboards',['dashboards','and metrics'],268,302],['docker',['docker'],588,205],['airflow',['airflow'],811,200],['capstone',['capstone'],1029,238],['ai-agents',['AI','agents'],1285,190]]],
  [1655,185,58,[['spark',['spark'],60,290],['streaming',['streaming'],395,350],['terraform',['terraform'],790,350],['cicd',['CI/CD'],1185,255]]],
];
const at={};
ROWS.forEach(([y,h,size,boxes],i)=>boxes.forEach(([s,words,x,w])=>{
  if(level(s)!==i+1)fail(s+' is on row '+(i+1)+' but its level is '+level(s));
  if(words.join(' ').replace(': start here','').toLowerCase()!==CONFIG.courses[num(s)-1].title.toLowerCase())fail('wrong name on '+s);
  at[s]={x,y,w,h,mid:x+w/2};
  rect(x,y,w,h,{strokeWidth:3.4});
  if(i==0)highlight(x+25,y+16,w-50,h-32);
  // rows 1 and 2 hold the number and the name on one line, the others put the number on top
  const rows=i<2?[num(s)+'  '+words[0]]:[''+num(s),...words], lh=size*1.12;
  rows.forEach((t,k)=>text(t,x+w/2,y+h/2+size*0.33+(k-(rows.length-1)/2)*lh,size));
}));
slugs.forEach(s=>at[s]||fail('no box for '+s));

// arrows: spread along the box edges in the order of the other end, so that two arrows of one box never cross
const drawn=[], arrows=slugs.flatMap(s=>direct(s).map(p=>[p,s]));
const port=(box,others,o)=>{const k=others.sort((a,b)=>at[a].mid-at[b].mid), n=k.length;
  return box.mid+(k.indexOf(o)-(n-1)/2)*Math.min(110,box.w*0.8/n);};
const route=s=>s==='capstone'||before.capstone.has(s);
const blue=([,s])=>route(s);
[...arrows.filter(a=>!blue(a)),...arrows.filter(blue)].forEach(([p,s])=>{
  const a=at[p],b=at[s],c=blue([p,s])?BLUE:INK;
  const x1=port(a,arrows.filter(e=>e[0]===p).map(e=>e[1]),s),x2=port(b,arrows.filter(e=>e[1]===s).map(e=>e[0]),p);
  const y1=a.y+a.h+8,y2=b.y-10;
  // an S curve: it leaves and arrives almost upright
  arrow([0,0.2,0.4,0.6,0.8,1].map(t=>[x1+(x2-x1)*t*t*(3-2*t),y1+(y2-y1)*(0.4*t+1.8*t*t-1.2*t*t*t)]),{stroke:c,strokeWidth:c===BLUE?5:3,roughness:0.8,bowing:0.5});
  drawn.push([p,s]);
});

text('which course comes first?',35,88,58,'start');
text('do this first',905,86,44,'start');arrow([[1165,74],[1200,69],[1240,72]],{strokeWidth:3,roughness:0.8});text('then this',1258,86,44,'start');
lines(['shortest route to','the capstone:',slugs.filter(route).map(num).join(', ')],1105,186,42,50,'start',BLUE);
signature();

// the arrows on the page must say the same as the config: same courses before each course
const shown=closure(Object.fromEntries(slugs.map(s=>[s,drawn.filter(e=>e[1]===s).map(e=>e[0])])));
slugs.forEach(s=>{if([...shown[s]].sort().join()!==[...before[s]].sort().join())fail('arrows into '+s+' differ from tools/courses.config.json');});
