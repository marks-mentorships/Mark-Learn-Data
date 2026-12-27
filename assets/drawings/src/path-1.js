// size: 1200x900
// out: .shots/path-1.png
// Served as assets/drawings/path-1.webp: cwebp -q 60 -m 6 -resize 640 0 .shots/path-1.png -o assets/drawings/path-1.webp
// kit: tools/comic-kit.js
// Reader gets: step 1, an the analyst reads a page of the SQL comic: a row is one user.
text('read the comic',600,90,72);
// the page on the wall: a smaller comics/sql/src/1-02-a-table.js
rect(480,140,620,645,{strokeWidth:3.6});
text('SQL, drawn',790,220,56);
text('users',530,300,46,'start');
rect(530,320,480,288,{strokeWidth:3});
line(530,392,1010,392,{strokeWidth:2.4});line(625,320,625,608,{strokeWidth:1.8,stroke:GREY});
[['id','name'],['4','Daniel Kim'],['5','Emma Wilson'],['6','Farid Hassan']].forEach((r,i)=>{const y=372+i*72,c=i?INK:GREY;
  text(r[0],605,y,46,'end',c);text(r[1],650,y,46,'start',c);});
text('a row: one user',790,735,50);
ell(768,500,456,74,{stroke:BLUE,strokeWidth:4});
arrow([[990,715],[1065,630],[1020,515]],{strokeWidth:2.8});
person(200,840,{s:0.72,pose:'point',look:1,mood:'happy',to:[490,500]});
text('an,',275,690,46,'start');text('analyst',275,745,46,'start');
signature();
