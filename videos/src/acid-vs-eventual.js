// size: 1280x720
// out: videos/thumbs/acid-vs-eventual.png
// kit: tools/thumb-kit.js
// Reader gets: two screens show the same flat in the same second, and they do not agree.
const B={strokeWidth:9,roughness:1};
highlight(745,245,410,185);
[55,665].forEach(x=>{rect(x,60,560,430,B);line(x,150,x+560,150,B);[40,85,130].forEach(d=>ell(x+d,105,26,26,{strokeWidth:6}));});
tWord('booked',335,380,148);tWord('free!',945,385,175);
tWord('same second?',52,640,142,'start');
tFrame();
