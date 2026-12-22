// size: 1500x2000
// out: comics/git-github/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about sharing one repo with other people through GitHub.
cChapter('chapter 3','together on github','tuan joins the repo, and two people edit at once');
const hist=(x,y)=>{line(x-70,y,x+70,y,{strokeWidth:2.4});[-70,0,70].forEach(d=>ell(x+d,y,30,30,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));};
rect(540,850,420,230);text('github',750,940,64);hist(750,1015);
const laptop=x=>{rect(x,1300,300,190);hist(x+150,1395);line(x-35,1520,x+335,1520,{strokeWidth:3});line(x,1490,x-35,1520);line(x+300,1490,x+335,1520);};
laptop(340);laptop(860);
arrow([[430,1280],[455,1120],[530,1010]],{stroke:BLUE,strokeWidth:3.6});
arrow([[600,1100],[560,1190],[545,1285]]);
arrow([[1070,1280],[1045,1120],[970,1010]]);
arrow([[900,1100],[940,1190],[955,1285]]);
const gy=1790,s=0.55;
person(160,gy,{s,mood:'happy',look:1});person(1340,gy,{s,mood:'happy',look:-1});
text('an',160,gy+75,48);text('tuan',1340,gy+75,48);
signature();
