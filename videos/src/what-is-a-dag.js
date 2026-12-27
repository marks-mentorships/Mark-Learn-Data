// size: 1280x720
// out: videos/thumbs/what-is-a-dag.png
// kit: tools/thumb-kit.js
// Reader gets: a DAG is boxes and arrows, and the arrows only go forward.
highlight(50,335,650,290);
tWord('what is a',62,215,140,'start');
tWord('DAG?',372,580,262);
const B={strokeWidth:9,roughness:1};
[95,300,505].forEach(y=>rect(745,y,110,110,B));
rect(945,300,110,110,B);rect(1145,300,100,110,B);
tArrow([[863,150],[920,180],[975,290]]);
tArrow([[863,355],[900,352],[941,355]]);
tArrow([[863,560],[920,530],[975,420]]);
tArrow([[1063,355],[1100,352],[1141,355]],BLUE);
tFrame();
