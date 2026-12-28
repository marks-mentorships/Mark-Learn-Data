// size: 1200x900
// out: .shots/path-3.png
// Served as assets/drawings/path-3.webp: cwebp -q 60 -m 6 -resize 640 0 .shots/path-3.png -o assets/drawings/path-3.webp
// kit: tools/comic-kit.js
// Reader gets: step 3, linh the founder asks, and an answers with the cheat sheet on the wall.
// 183 of the 240 bookings in learn_sql/data/bookings.csv are completed. The query is an entry of the SQL cheat sheet.
text('keep the cheat sheet',600,90,72);
rect(370,390,460,370,{strokeWidth:3.6});
ell(600,392,26,26,{fill:INK,fillStyle:'solid'});
text('SQL cheat sheet',600,462,46);line(395,484,805,484,{strokeWidth:2.4});
lines(['SELECT status,','  COUNT(*)','FROM bookings','GROUP BY status;'],405,545,46,58);
person(170,780,{s:0.48,look:1,mood:'neutral'});
person(1030,780,{s:0.48,look:-1,mood:'happy'});
text('linh, founder',180,840,46);
text('an',985,680,46,'end');
cBubble('how many stays were completed?',300,245,{to:[170,410],size:48,maxW:420});
cBubble('183 of 240 bookings.',900,245,{to:[1030,410],size:48,maxW:330});
signature();
