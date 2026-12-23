// size: 1500x2000
// out: comics/cicd/images/3-06-act.png
// kit: tools/comic-kit.js
// Reader gets: act runs your workflow on your own computer in Docker, so you can see red without pushing.
cCaption('an wants a real run without ten commits called fix ci. act does it on the laptop.',130,{size:60,maxW:1300});
const t=frame(60,300,1380,545,'terminal','stays');
highlight(362,t+180,756,52);
lines(['$ act pull_request --trust-project-actrc','[CI/lint  ]   | All checks passed!','[CI/test-1]   | FAILED tests/test_clean.py::','[CI/test-1]   |   test_parse_price_reads_decimal_comma','[CI/test-1]   | 1 failed, 8 passed, 1 deselected','[CI/lint  ] Job succeeded','[CI/test-1] Job failed',"Error: Job 'test' failed"],100,t+60,38,54);
text('start here, at the',1200,t+90,38,'middle',GREY);text('first failure',1200,t+136,38,'middle',GREY);
arrow([[1100,t+150],[1040,t+170],[975,t+168]],{stroke:GREY,strokeWidth:2.6});
// laptop with three containers
rect(200,870,620,230,{strokeWidth:3.4});line(140,1125,880,1125,{strokeWidth:4});line(200,1100,140,1125);line(820,1100,880,1125);
[['lint',230],['test-1',425],['test-2',620]].forEach(([m,x])=>{rect(x,930,170,110,{strokeWidth:2.6});text(m,x+85,1000,40);});
curve([[820,1000],[900,1020],[950,1000]]);rect(950,980,34,40);line(984,990,1004,990);line(984,1010,1004,1010);
rect(1040,980,34,40);curve([[1074,1000],[1100,1010],[1135,995]]);
curve([[1140,1005],[1152,958],[1205,950],[1232,910],[1300,908],[1340,948],[1398,958],[1405,1015],[1360,1048],[1300,1038],[1245,1060],[1185,1042],[1140,1005]],{roughness:0.8});text('github',1270,1004,44);
const gy=1900,s=0.48,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('it cannot read 12,5 any more. i fix it. nothing was pushed.',420,1305,{to:[225,head-4],size:44,maxW:560});
cBubble('a good sign. the run on github still decides.',1100,1320,{to:[1280,head-4],size:44,maxW:520});
cLabel('an',210+60*s,gy-380*s);
cLabel('tuan',1290-60*s,gy-380*s,{side:'left'});
signature();
