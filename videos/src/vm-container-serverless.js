// size: 1280x720
// out: videos/thumbs/vm-container-serverless.png
// kit: tools/thumb-kit.js
// Reader gets: a house, a flat and a hotel room: the more you hand over, the fewer chores are left.
highlight(52,52,1176,150);
tWord('who does the chores?',640,165,110);
const B={strokeWidth:9,roughness:1};
const broom=(x,y)=>{line(x,y,x,y+48,{strokeWidth:8,roughness:0.6});add(rc.polygon([[x-9,y+46],[x+9,y+46],[x+22,y+92],[x-22,y+92]],O({fill:INK,fillStyle:'solid',strokeWidth:4,roughness:0.8})));};
// house, block of flats, hotel
line(70,360,215,245,B);line(215,245,360,360,B);rect(98,358,234,200,B);rect(185,452,62,106,B);
rect(500,262,240,296,B);[290,375,460].forEach(y=>[530,640].forEach(x=>rect(x,y,68,58,{strokeWidth:7})));
rect(890,262,270,296,B);tWord('hotel',1025,358,96);[395,475].forEach(y=>[918,1000,1082].forEach(x=>rect(x,y,50,50,{strokeWidth:7})));
line(40,560,1240,560,B);
[95,155,215,275,335].forEach(x=>broom(x,588));[560,620,680].forEach(x=>broom(x,588));broom(925,588);
tFrame();
