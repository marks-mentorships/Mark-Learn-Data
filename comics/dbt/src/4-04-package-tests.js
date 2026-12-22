// size: 1500x2000
// out: comics/dbt/images/4-04-package-tests.png
// kit: tools/comic-kit.js
// Reader gets: the dbt_expectations package adds ready-made tests, such as a check that every amount is between 0 and 100.
cCaption('a booking for 4,000 dollars?\na range test would notice.',140,{size:64});
frame(120,280,1260,520,'editor','_models.yml');
lines(['- name: amount','  tests:','    - dbt_expectations.','        expect_column_values_to_be_between:','          arguments:','            min_value: 0','            max_value: 100'],170,405,42,56);
text('one name, split here',1340,440,38,'end',GREY);text('to fit the page',1340,488,38,'end',GREY);
// number line
const px=v=>150+v*8, ny=900;
highlight(px(0),ny-30,800,60);
line(px(0),ny,px(100),ny,{strokeWidth:3.2});
[0,100].forEach(v=>line(px(v),ny-24,px(v),ny+24));
text('0',px(0),ny+80,44);text('100',px(100),ny+80,44);
[[0,0],[40,0],[40,1],[45,0],[60,0],[60,1]].forEach(([v,k])=>ell(px(v),ny-k*34,26,26,{fill:INK,fillStyle:'solid',strokeWidth:1.5}));
line(1220,ny-18,1256,ny+18,{strokeWidth:4});line(1220,ny+18,1256,ny-18,{strokeWidth:4});
ell(1238,ny,110,100,{stroke:BLUE,strokeWidth:3.4});
text('4000: cents by mistake',1200,ny+130,42);
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'unsure',look:1});
person(1170,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('4000? someone forgot to divide by 100.',385,1215,{to:[325,head],size:46,maxW:520});
cBubble('the package already has this test. i only set the limits.',1110,1218,{to:[1170,head],size:46,maxW:540});
cLabel('tuan',330-70*s,gy-380*s,{side:'left'});cLabel('an',1170+80*s,gy-380*s);
signature();
