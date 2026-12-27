// size: 1280x720
// out: videos/thumbs/data-concepts-film.png
// kit: tools/thumb-kit.js
// Reader gets: the basics of data in one film. The drawings come from its parts: a warehouse, a DAG and a tap.
highlight(48,345,590,235);
tWord('data',60,290,250,'start');
tWord('basics',62,545,205,'start');
const B={strokeWidth:9,roughness:1};
tBold(()=>cyl(700,70,190,230),3);
[[985,60],[985,190],[1130,125]].forEach(([x,y])=>rect(x,y,90,80,B));
tArrow([[1080,100],[1105,112],[1127,140]],INK,9,36);tArrow([[1080,230],[1105,218],[1127,190]],INK,9,36);
line(700,420,850,420,B);line(700,480,838,480,B);curve([[850,420],[915,428],[935,520]],B);curve([[838,480],[866,486],[872,520]],B);line(866,522,941,522,B);line(800,415,800,378,B);line(750,374,850,374,{strokeWidth:16,roughness:1});
[565,630].forEach(y=>curve([[904,y-22],[888,y+10],[904,y+25],[920,y+10],[904,y-22]],{stroke:BLUE,fill:BLUE,fillStyle:'solid',strokeWidth:6,roughness:0.6}));
tWord('8x',1110,520,210);
tFrame();
