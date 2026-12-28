// size: 1280x720
// out: videos/thumbs/lake-warehouse-lakehouse.png
// kit: tools/thumb-kit.js
// Reader gets: a lakehouse is a lake and a warehouse put together.
highlight(75,95,1130,195);
tWord('lakehouse?',640,262,225);
const B={strokeWidth:10,roughness:1};
[470,530,590].forEach(y=>tWave(60,330,y,BLUE));
tWord('+',415,575,190);
tBold(()=>cyl(500,365,220,280),3);
tWord('=',805,570,190);
// the house that stands in the lake
line(885,455,1030,345,B);line(1030,345,1175,455,B);rect(912,452,236,108,{...B,fill:'#fff',fillStyle:'solid'});
line(945,560,945,650,B);line(1115,560,1115,612,B);
tWave(885,1090,622,BLUE);
tFrame();
