// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: a full load gets the result right, an incremental load is light but misses deletes, and CDC reads the log and sees all four changes.
const tick=(x,y)=>{curve([[x-30,y+2],[x-16,y+20],[x-8,y+26]],{strokeWidth:5});curve([[x-8,y+26],[x+10,y-6],[x+36,y-30]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
text('what an learned',W/2,190,96);
const C=[960,1095,1230,1365];
[['45','new'],['44','in'],['44','out'],['43','gone']].forEach(([a,b],i)=>{text(a,C[i],320,46);text(b,C[i],370,42,'middle',GREY);});
text('did it reach the copy?',205,360,46,'start',GREY);
line(905,400,1435,400,{strokeWidth:2.6});
[[['a full load is a photo:','right, but no story.'],[1,0,1,1]],[['an incremental load is a','short list: light, misses deletes.'],[1,0,1,0]],[['CDC reads the diary:','it sees every change.'],[1,1,1,1]]].forEach(([ls,v],i)=>{
  const y=500+i*190;ell(120,y+18,100,100,{strokeWidth:3.4});text(String(i+1),120,y+38,58);lines(ls,205,y,50,66);
  v.forEach((k,j)=>(k?tick:cross)(C[j],y+18));if(i<2)line(75,y+112,1435,y+112,{strokeWidth:1.6,stroke:GREY});});
highlight(518,1098,352,74);
rect(470,1060,970,650,{strokeWidth:3.4});
text('in one breath:',530,1150,52,'start');
lines(['a full load copies every row,','an incremental load copies only','the newer rows, and CDC reads','the log of the database, so it','also sees deletes and every step.'],530,1270,52,86);
const gy=1860,s=0.88;
person(230,gy,{s,look:1,mood:'happy'});
cLabel('an',300,gy-90,{size:46});
signature();
