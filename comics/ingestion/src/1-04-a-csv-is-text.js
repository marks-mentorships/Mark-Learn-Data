// size: 1500x2000
// out: comics/ingestion/images/1-04-a-csv-is-text.png
// kit: tools/comic-kit.js
// Reader gets: a CSV file has no types, so load every column as text and do not let a tool guess.
cCaption('the list of homestays is not in the app. hoa types it in a sheet.',120,{size:60,maxW:1200});
text('listings.csv',80,295,46,'start');
rect(60,315,1380,315,{strokeWidth:2.8});
const cx=[90,290,660,870,1145];
const R=[['listing_id;','name;','city;','district_code;','commission_pct'],['1;','Lotus House;','Hanoi;','001;','12.5'],['2;','Old Quarter Loft;','Hanio;','002;','12,5'],['3;','West Lake Studio;','Hanoi;','003;','10']];
R.forEach((r,i)=>r.forEach((v,j)=>text(v,cx[j],375+i*72,38,'start')));
// notes
line(645,520,632,680,{strokeWidth:2,stroke:GREY}); text('typo',600,720,42);
ell(907,506,110,58,{stroke:BLUE,strokeWidth:3.4});
line(952,530,960,680,{strokeWidth:2,stroke:GREY}); lines(['a code,','not the number 2'],905,720,42,50,'middle');
line(1185,540,1250,680,{strokeWidth:2,stroke:GREY}); text('comma or point?',1250,720,42);
const y=frame(120,810,1260,370,'editor','SQL');
highlight(704,y+212,368,54);
lines(['CREATE TABLE raw_listings AS','SELECT *',"FROM read_csv('listings.csv', delim = ';',"],170,y+68,40,60);
text('header = true, all_varchar = true);',430,y+251,40,'start');
const gy=1890,s=0.48,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('it\u2019s fine! i typed it myself.',310,1330,{to:[235,head],size:44,maxW:380});
cBubble('everything comes in as text. nobody guesses.',1030,1330,{to:[1255,head-5],size:44,maxW:620});
cLabel('hoa',230+65*s,gy-380*s);
cLabel('an',1270-65*s,gy-380*s,{side:'left'});
signature();
