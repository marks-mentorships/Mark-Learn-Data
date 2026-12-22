// size: 1500x2000
// out: comics/airflow/images/4-09-unit-tests.png
// kit: tools/comic-kit.js
// Reader gets: Logic in a plain function can be tested in a moment, with no scheduler and no database running.
cCaption("an wants to find mistakes before tuan's servers do",140,{size:62});
frame(80,270,1340,530,'editor','test_prices.py');
lines(['def clean_price(price):','    return float(price.replace("$", "").replace(",", ""))','','def test_symbol():','    assert clean_price("$10.99") == 10.99','','def test_comma():','    assert clean_price("$1,234.56") == 1234.56'],130,395,40,54);
highlight(105,988,215,58);
frame(80,840,620,230,'terminal');
text('$ pytest test_prices.py',120,968,40,'start');text('2 passed',120,1032,44,'start');
text('not needed:',830,872,38,'start',GREY);
['scheduler','metadata db','worker'].forEach((t,i)=>{const y=895+i*78;
  rect(830,y,420,64,{stroke:GREY});text(t,1040,y+45,40,'middle',GREY);line(815,y+58,1265,y+6,{stroke:GREY,strokeWidth:2.4});});
text('two more checks:',80,1150,40,'start',GREY);
text('- does the dag file import?',80,1210,42,'start');text('- does the dag have 3 tasks?',80,1270,42,'start');
const gy=1870,s=0.66,head=gy-790*s;
person(1120,gy,{s,pose:'think',look:-1});
cBubble('but the city sheet has 12,5. that would become 125. one more test!',480,1520,{to:[1055,head+90],size:48,maxW:600,think:true});
cLabel('an',1120+70*s,gy-380*s);
signature();
