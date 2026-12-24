// Kit of "Four data jobs, one booking": helpers that several pages share. A page loads it after tools/comic-kit.js.

// fTable(x,y,cols,rows,{size,rh,title}): cols = [[header,width,'end'?]]. NULL cells are grey. Returns the bottom y.
const fTable=(x,y,cols,rows,o={})=>{const sz=o.size||42,rh=o.rh||70,w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  if(o.title)text(o.title,x+4,y-28,sz+4,'start');
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});let cx=x;
  cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?cx+c[1]-20:cx+20,a=end?'end':'start';text(c[0],tx,y+rh*0.66,sz,a,GREY);
    rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1.66),sz,a,r[i]==='NULL'?GREY:INK));cx+=c[1];});
  return y+h;};
const fTick=(x,y,k=1)=>{curve([[x-26*k,y],[x-14*k,y+18*k],[x-6*k,y+24*k]],{strokeWidth:5});curve([[x-6*k,y+24*k],[x+10*k,y-8*k],[x+32*k,y-30*k]],{strokeWidth:5});};
const fCross=(x,y,k=1)=>{line(x-20*k,y-20*k,x+20*k,y+20*k,{strokeWidth:5});line(x+20*k,y-20*k,x-20*k,y+20*k,{strokeWidth:5});};

// booking 44 in the shape of each job, about 270 x 170 around cx,cy
const fRaw=(cx,cy)=>{add(rc.polygon([[cx-135,cy-50],[cx+128,cy-66],[cx+137,cy+38],[cx-126,cy+54]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));
  text('44, 5, 2, ...',cx,cy+10,42).setAttribute('transform',`rotate(-3.5 ${cx} ${cy})`);};
const fClean=(cx,cy)=>{rect(cx-130,cy-84,260,168,{strokeWidth:3});line(cx-130,cy-34,cx+130,cy-34,{strokeWidth:2.6});line(cx-130,cy+28,cx+130,cy+28,{strokeWidth:1.6,stroke:GREY});
  [-1,1].forEach(i=>line(cx+i*42,cy-84,cx+i*42,cy+84,{strokeWidth:1.6,stroke:GREY}));text('44',cx-86,cy+12,42);fTick(cx+86,cy-4,0.6);};
const fChart=(cx,cy)=>{line(cx-130,cy+80,cx+130,cy+80,{strokeWidth:3});[60,95,150,125,40].forEach((h,i)=>rect(cx-118+i*50,cy+80-h,36,h,{strokeWidth:2.4}));
  rect(cx-18,cy+58,36,22,{strokeWidth:2,fill:INK,fillStyle:'solid'});};
const fGuess=(cx,cy)=>{ell(cx,cy,250,165,{strokeWidth:3});text('again?',cx,cy-6,46);text('8 in 10',cx,cy+48,46);};

// what this job hands over, bottom left
const fHands=(s)=>{const w=cWidth('hands over: '+s,48)+70;rect(60,1838,w,92,{strokeWidth:3.4});text('hands over: '+s,60+w/2,1900,48);
  arrow([[60+w+12,1884],[60+w+60,1880],[60+w+115,1884]],{strokeWidth:4});};

// a hat with a word on it: brim centred on cx at y
const fHat=(cx,y,s,w=240)=>{rect(cx-w/2,y-76,w,76,{fill:'#fff',fillStyle:'solid',strokeWidth:3});line(cx-w/2-22,y,cx+w/2+22,y,{strokeWidth:5});text(s,cx,y-24,40);};
