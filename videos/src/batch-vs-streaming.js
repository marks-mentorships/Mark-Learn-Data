// size: 1280x720
// out: videos/thumbs/batch-vs-streaming.png
// kit: tools/thumb-kit.js
// Reader gets: a batch is a bucket that is carried once, a stream is a tap that is always open.
highlight(62,475,512,180);
const B={strokeWidth:10,roughness:1};
// the bucket
ell(318,215,330,86,B);line(154,222,196,440,B);line(482,222,440,440,B);curve([[196,440],[318,470],[440,440]],B);
curve([[156,205],[230,70],[318,42],[406,70],[480,205]],B);
line(640,60,640,660,{strokeWidth:7,strokeLineDash:[26,24],roughness:0.5});
// the tap
line(700,120,905,120,B);line(700,190,890,190,B);curve([[905,120],[985,128],[1010,235]],B);curve([[890,190],[925,196],[932,235]],B);line(926,237,1016,237,B);
line(840,115,840,70,B);line(780,66,900,66,{strokeWidth:18,roughness:1});
[282,352,422].forEach(y=>curve([[971,y-24],[953,y+12],[971,y+28],[989,y+12],[971,y-24]],{stroke:BLUE,fill:BLUE,fillStyle:'solid',strokeWidth:6,roughness:0.6}));
tWord('batch',318,625,190);tWord('stream',952,572,165);
tFrame();
