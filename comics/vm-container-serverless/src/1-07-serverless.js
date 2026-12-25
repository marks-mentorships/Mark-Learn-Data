// size: 1500x2000
// out: comics/vm-container-serverless/images/1-07-serverless.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: with serverless functions you hand over only code and its libraries. An event starts it, and between two runs there is mostly nothing to pay.
cCaption('third idea: hand over only the code.\nthis is serverless.',130,{size:62,maxW:1350});
const Y=[290,760,1230],PH=440;Y.forEach(y=>rect(60,y,1380,PH,{strokeWidth:3.4}));
// 1: hand in the code
person(225,700,{s:0.44,mood:'happy',look:1});text('tuan',178,600,42,'end');
vCase(330,480,400,215);text('night_job.py',530,575,50);text('libraries',530,645,46);
text('once: tuan hands in a suitcase.',320,390,52,'start');
arrow([[765,600],[880,570],[990,590]],{strokeWidth:3.4});vHotel(1030,425,330,285);
// 2: the event
text('at 2:00: an event starts it.',110,850,52,'start');
ell(230,1010,190,190,{strokeWidth:4});line(230,1010,284,979,{strokeWidth:6});line(230,1010,230,932,{strokeWidth:4});
for(let i=0;i<12;i++){const a=i*Math.PI/6;line(230+Math.sin(a)*78,1010-Math.cos(a)*78,230+Math.sin(a)*90,1010-Math.cos(a)*90,{strokeWidth:2.4,roughness:0.5});}
lines(['here it is a clock.','it can also be a new','file, or a click.'],370,950,46,60,'start');
arrow([[370,1130],[620,1150],[890,1125]],{strokeWidth:3.4});
highlight(912,832,476,316);rect(910,830,480,320,{strokeWidth:4});vJob(1150,950,360,{size:50});text('runs for 10 minutes',1150,1085,46);
// 3: gone
text('at 2:10: the room is given back.',110,1320,52,'start');
lines(['no run, no computer for us,','and mostly nothing to pay.'],110,1430,48,68,'start');
text('until 2:00 tomorrow',110,1610,44,'start',GREY);
rect(910,1300,480,320,{strokeWidth:2.8,stroke:GREY,strokeLineDash:[14,12]});text('gone',1150,1475,50,'middle',GREY);
lines(['there are still servers. we just do not look after them.','code that runs like this is called a function.'],W/2,1765,50,72,'middle');
signature();
