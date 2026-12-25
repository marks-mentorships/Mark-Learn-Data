// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-03-what-a-test-is.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a data test is a query that looks for bad rows, so no rows back means that it passes.
cCaption('a test is a query\nthat asks for the bad rows.',150,{size:68});
frame(200,330,1100,370,'editor','the test: is there a price?');
highlight(248,592,765,68);
lines(['SELECT id, amount_vnd','FROM raw_bookings','WHERE amount_vnd IS NULL'],265,475,54,84);
text('NULL: no value',1270,559,40,'end',GREY);
arrow([[500,715],[440,790],[390,870]],{strokeWidth:4});arrow([[1000,715],[1060,790],[1110,870]],{strokeWidth:4});
[[90,'friday 6:00','48 rows to check'],[780,'monday 6:00','50 rows to check']].forEach(([x,d,n])=>{
  rect(x,900,630,850,{strokeWidth:3});text(d,x+315,985,56);text(n,x+315,1050,42,'middle',GREY);});
const cols=[['id',130,'end'],['amount_vnd',300,'end']];
kTable(190,1130,cols,[],{size:46,rh:86});kTable(880,1130,cols,[['49','NULL'],['50','NULL']],{size:46,rh:86});
text('no rows back',405,1470,52);text('2 rows back',1095,1470,52);
kTick(405,1575,2);kCross(1095,1575,1.7);
text('the test passes',405,1695,52);text('the test fails',1095,1695,52);
text('a made-up rename',60,H-50,38,'start',GREY);
signature();
