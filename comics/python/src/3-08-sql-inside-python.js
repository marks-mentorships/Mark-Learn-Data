// size: 1500x2000
// out: comics/python/images/3-08-sql-inside-python.png
// kit: tools/comic-kit.js
// Reader gets: DuckDB is a database that runs inside your script and can query files directly, with values passed as parameters.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
cCaption('then an finds a database\nthat is just an import. SQL is back.',130,{size:60,maxW:1400});
highlight(1065,1155,270,55);
frame(40,270,1420,720,'editor');
const L=['import duckdb','','sql = """','    SELECT COUNT(*) AS stays,','           SUM(b.amount_vnd)::BIGINT AS revenue_vnd',"    FROM 'data/bookings.csv' AS b","    JOIN 'data/listings.csv' AS l",'      ON l.listing_id = b.listing_id',"    WHERE b.status = 'confirmed' AND l.city = $city",'"""','print(duckdb.sql(sql, params={"city": "Da Nang"}).df())'];
cd3(L,75,390,38,52);
// script with a database inside
rect(1090,355,330,215,{strokeWidth:3});text('script',1255,400,40);cyl(1165,418,180,135);text('duckdb',1255,515,40);
lines(['no server,','no password'],1065,425,38,48,'end',GREY);
text('a file, used as a table',920,650+0,38,'start',GREY);line(905,638,745,645,{stroke:GREY,strokeWidth:2});
lines(['the value goes in here,','never glued','into the SQL'],1010,860,38,46,'start',GREY);line(1060,825,1008,803,{stroke:GREY,strokeWidth:2});
arrow([[850,880],[915,862],[945,825]],{stroke:BLUE,strokeWidth:3.6});
// result
text('stays',420,1110,42);text('revenue_vnd',1200,1110,42);line(320,1132,1340,1132,{strokeWidth:2.8});
text('114',420,1197,44);text('367880000',1200,1197,44);
const gy=1900,s=0.55,head=gy-790*s;
person(200,gy,{s,pose:'wave',mood:'happy',look:1});person(1180,gy,{s,look:-1});
cBubble('same number as pandas. two ways, one answer.',560,1375,{to:[235,head],size:46,maxW:460});
cBubble('good. that is how you check yourself.',690,1710,{to:[1130,head+40],size:44,maxW:420});
cLabel('an',200+75*s,gy-300*s);cLabel('tuan',1180-75*s,gy-300*s,{side:'left'});
signature();
