// size: 1200x900
// out: .shots/path-2.png
// Served as assets/drawings/path-2.webp: cwebp -q 60 -m 6 -resize 640 0 .shots/path-2.png -o assets/drawings/path-2.webp
// kit: tools/comic-kit.js
// Reader gets: step 2, an runs the SQL course in her own terminal and an exercise passes.
// The command is the one on /courses/sql/. "Exercise passed" is what learn_engine prints after v.
highlight(130,28,940,86);
text('run it in your own terminal',600,90,72);
const ty=frame(420,160,720,560,'terminal');
lines(['$ uv run sql-learn','Pick and compute columns','h:hint  v:verify'],460,ty+90,50,86);
text('Exercise passed',460,ty+390,58,'start');
curve([[950,ty+350],[985,ty+395],[1080,ty+275]],{stroke:BLUE,strokeWidth:9});
person(200,840,{s:0.72,pose:'point',look:1,mood:'happy',to:[435,470]});
cLabel('an',235,700,{size:44});
signature();
