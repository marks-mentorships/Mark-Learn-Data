// size: 1500x2000
// out: comics/data-modeling/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about saying what one row means, and building a first star from the app’s tables.
cChapter('chapter 1','one row per what?','an turns the app\u2019s tables into a first star');
const x=150,y=1000,w=780,rh=130;
rect(x,y,w,rh*5,{strokeWidth:3.4});line(x,y+rh,x+w,y+rh,{strokeWidth:3});
[2,3,4].forEach(i=>line(x,y+rh*i,x+w,y+rh*i,{strokeWidth:2}));
[1,2].forEach(i=>line(x+w/3*i,y,x+w/3*i,y+rh*5,{strokeWidth:2}));
[0,1,2].forEach(i=>line(x+w/3*i+50,y+rh/2,x+w/3*i+200,y+rh/2,{stroke:GREY,strokeWidth:6}));
ell(x+w/2,y+rh*2.5,w+90,rh+10,{stroke:BLUE,strokeWidth:4,roughness:1});
curve([[x+w+48,y+rh*2.5],[1070,y+rh*2.5-40],[1150,y+rh*2.5]],{strokeWidth:3.4});
text('?',1280,1460,420);
signature();
