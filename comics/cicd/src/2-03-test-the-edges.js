// size: 1500x2000
// out: comics/cicd/images/2-03-test-the-edges.png
// kit: tools/comic-kit.js
// Reader gets: bugs sit at the edges, so give one test a table of odd inputs, and test that bad input is refused.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('real data is full of odd spellings. one test can try them all.',130,{size:62,maxW:1300});
let y=frame(40,300,830,660,'editor','tests/test_city.py');
lines(['@pytest.mark.parametrize(','    ("raw", "expected"),','    [','        ("Hanio", "Hanoi"),','        (" hoi an ", "Hoi An"),','        ("DANANG", "Da Nang"),','        ("sa pa", "Sa Pa"),','    ],',')','def test_clean_city(raw, expected):','    assert clean_city(raw) == expected'],65,y+50,38,50);
highlight(895,421,495,64);
[['"Hanio"','Hanoi'],['" hoi an "','Hoi An'],['"DANANG"','Da Nang'],['"sa pa"','Sa Pa']].forEach(([a,b],i)=>{const r=466+i*130;
  text(a,905,r,40,'start');arrow([[1110,r-12],[1175,r-12]],{strokeWidth:2.6});text(b,1190,r,40,'start');tk(1420,r-13);});
y=frame(40,990,1420,240,'editor','');
lines(['def test_same_day_is_refused():','    with pytest.raises(ValueError):','        count_nights(date(2020, 1, 12), date(2020, 1, 12))'],65,y+50,38,48);
text('in and out on the same day must be an error',750,1285,42,'middle',GREY);
const gy=1800,s=0.55,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'happy',look:1});
text('an',220,gy+80,48);

cBubble('one test, four cases. next typo, one more line.',870,1530,{to:[270,head+10],size:48,maxW:720});
signature();
