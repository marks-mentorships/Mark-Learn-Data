// size: 1500x2000
// out: comics/docker/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about connecting a container to your computer and then building an image of your own.
cChapter('chapter 2','doors, storage and a recipe','an connects the box to the world, then builds one');
rect(500,1040,520,380,{strokeWidth:4}); text('homestay',760,1240,64);
// door on the side
rect(1020,1140,150,260,{stroke:BLUE,strokeWidth:4}); ell(1138,1275,22,22,{stroke:BLUE,fill:BLUE,fillStyle:'solid'});
// pipe down to the cylinder
line(735,1420,735,1545); line(785,1420,785,1545); cyl(590,1540,340,260);
// paper leaning on the box
line(205,1100,420,1060); line(420,1060,498,1400); line(498,1400,283,1440); line(283,1440,205,1100);
const t=text('Dockerfile',340,1192,40); t.setAttribute('transform','rotate(-11 340 1192)');
[[262,1260,420,1229],[276,1315,434,1284],[288,1370,412,1346]].forEach(a=>line(...a,{stroke:GREY,strokeWidth:2.2}));
signature();
