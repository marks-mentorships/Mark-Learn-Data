// size: 1500x2000
// out: .shots/api-cover.png
// kit: tools/comic-kit.js
// The cover of the APIs course, which has no comic. Served as courses/covers/api.webp:
//   node tools/render.mjs assets/drawings/src/api-cover.js && cwebp -q 80 -resize 480 640 .shots/api-cover.png -o courses/covers/api.webp
// Reader gets: one request goes to a server and one answer comes back; the course teaches both sides.
text('APIs',750,300,150);
text('use one, then design one',750,420,54,'middle',GREY);
rect(90,760,400,420); text('curl',290,990,76);
rect(1010,760,400,420); text('server',1210,900,64);
text('/listings',1210,1010,50); text('/bookings',1210,1090,50);
highlight(508,742,484,84);
text('GET /listings/3',750,800,56);
arrow([[510,880],[750,862],[992,880]]);
arrow([[992,1060],[750,1078],[510,1060]]);
text('200 OK',750,1030,56);
lines(['{"id": 3,','"city": "Da Nang"}'],750,1160,46,62,'middle');
const gy=1800,s=0.62;
person(380,gy,{s,pose:'point',mood:'happy',look:1,to:[690,1290]});
cLabel('an',380-70*s,gy-380*s,{side:'left'});
signature();
