// size: 1500x2000
// out: comics/index-vs-partition/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: an index for a few rows in the app, a partition for a big warehouse table by date, clustering for a big one by city or guest, and nothing for a small table.
text('what an learned',750,190,96);
[['a few rows in the app: an index.','the price: each new row takes longer to add.'],['a big warehouse table: cut it by date,','and cluster it by city or guest.'],['no filter on that column? usually no help.','and a small table needs none of them.']].forEach((l,i)=>{const y=390+i*210;
  ell(150,y+16,104,100,{strokeWidth:3.4});text(String(i+1),150,y+34,58);l.forEach((t,k)=>text(t,250,y+k*70,54,'start'));});
const x=470,y=1010;
highlight(x+45,y+38,350,72);rect(x,y,970,760,{strokeWidth:3.4});
text('in one breath:',x+60,y+90,52,'start');
lines(['all three let a query read less:','an index finds a few rows,','a partition skips the pieces','i cut myself, and clustering keeps','alike rows together, so the engine','can skip blocks.'],x+60,y+195,50,92);
const gy=1850,s=0.95;
person(235,gy,{s,mood:'happy',look:1});cLabel('an',300,1800);
signature();
