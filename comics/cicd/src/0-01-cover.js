// size: 1500x2000
// out: comics/cicd/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about ci/cd: checks stand between a change and the people who read the data.
const okMark=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.8,roughness:0.9});curve([[x-r*0.5,y],[x-r*0.12,y+r*0.42],[x+r*0.52,y-r*0.45]],{strokeWidth:4,roughness:0.5});};
const noMark=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.8,roughness:0.9});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:4,roughness:0.5});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:4,roughness:0.5});};
text('ci/cd for data,',W/2,250,120);text('drawn',W/2,400,120);
text('a comic in four chapters',W/2,510,56,'middle',GREY);
line(50,1100,1168,1100,{strokeWidth:3.6});line(50,1150,1168,1150,{strokeWidth:3.6});
for(let x=80;x<1120;x+=90)line(x,1125,x+40,1125,{strokeWidth:2,stroke:GREY});
highlight(65,975,320,100);
rect(75,965,300,120,{strokeWidth:3});text('my change',225,1043,52);
[[540,'lint'],[775,'test'],[1010,'dbt build']].forEach(([x,n])=>{
  curve([[x-85,1100],[x-85,920],[x-50,850],[x,830],[x+50,850],[x+85,920],[x+85,1100]],{strokeWidth:4});
  rect(x-100,725,200,80,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(n,x,780,44);
  okMark(x,915,36);});
cyl(1170,880,260,290,{fill:'#fff',fillStyle:'solid'});
rect(1225,990,150,100,{strokeWidth:2.4});line(1225,1022,1375,1022,{strokeWidth:2});line(1225,1056,1375,1056,{strokeWidth:2});line(1300,990,1300,1090,{strokeWidth:2});
text('production',1300,1235,48);
const gy=1850,s=0.7;
person(140,gy,{s,pose:'point',to:[360,1140],mood:'happy',look:1});
cLabel('an',140+70*s,gy-380*s);
signature();
