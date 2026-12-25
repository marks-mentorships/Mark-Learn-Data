// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a lake stores any file, a warehouse manages tables, and a lakehouse adds a table format, so the files of the lake act like tables.
text('what an learned',750,210,96);
[['a warehouse usually asks for columns first.','a lake asks when you read.'],['a folder can show half a day.','a list of files shows all of it or none.'],['the names blur. ask who manages the','files and which engines need them.']].forEach((ls,i)=>{const y=390+i*245;
  ell(165,y+12,104,104,{strokeWidth:3.2});text(String(i+1),165,y+32,56);ls.forEach((l,k)=>text(l,270,y+k*72,54,'start'));});
rect(480,1160,960,570,{strokeWidth:3.2});
highlight(518,1197,350,76);text('in one breath:',535,1252,50,'start');
['a lake stores any file, a warehouse','manages tables, and a lakehouse adds','a table format to the lake, so its','files act like tables that several','engines can share.'].forEach((l,i)=>text(l,535,1360+i*78,50,'start'));
person(240,1800,{s:0.75,mood:'happy',look:1});cLabel('an',290,1640);
signature();
