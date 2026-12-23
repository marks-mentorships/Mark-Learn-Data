// size: 1500x2000
// out: comics/data-modeling/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about turning messy app tables into one clear picture: a star.
// grey pile of app tables, behind the star
const pileQ=[['bookings',210,600],['users',1250,580],['listings',220,1400],['cities',430,1590],['countries',1240,780]];
[[0,1],[0,3],[1,2],[2,4],[0,4],[1,3]].forEach(([a,b])=>line(pileQ[a][1],pileQ[a][2],pileQ[b][1],pileQ[b][2],{stroke:'#aaa',strokeWidth:2}));
pileQ.forEach(([n,x,y])=>{rect(x-125,y-55,250,110,{stroke:GREY,strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(n,x,y+14,42,'middle',GREY);});
text('data modeling,',750,230,120);text('drawn',750,370,120);
text('a comic in four chapters',750,460,56,'middle',GREY);
[[750,850],[260,1110],[1240,1110]].forEach(([x,y])=>line(750,1110,x,y,{strokeWidth:3.2}));
const boxQ=(n,x,y,w,h,hl)=>{rect(x-w/2,y-h/2,w,h,{strokeWidth:3.2,fill:'#fff',fillStyle:'solid'});if(hl)highlight(x-w/2+22,y-42,w-44,84);text(n,x,y+17,52);};
boxQ('fct_bookings',750,1110,420,180,true);
boxQ('dim_date',750,810,330,140);
boxQ('dim_guest',260,1110,330,140);
boxQ('dim_listing',1240,1110,350,140);
const gy=1850,s=0.65;
person(760,gy,{s,pose:'point',mood:'happy',look:1,to:[930,1215]});
cLabel('an',760+80*s,gy-300*s);
signature();
