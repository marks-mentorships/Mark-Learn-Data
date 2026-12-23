// size: 1500x2000
// out: comics/cicd/images/3-03-matrix.png
// kit: tools/comic-kit.js
// Reader gets: a matrix runs the same job once for each value in a list, here for two versions of Python.
cCaption('tuan has python 3.12. an has 3.13.\nso test both.',130,{size:62,maxW:1350});
const t=frame(70,270,1360,650,'editor','ci.yml');
highlight(522,t+248,222,50);
lines(['  test:','    runs-on: ubuntu-latest','    strategy:','      fail-fast: false','      matrix:','        python-version: ["3.12", "3.13"]','    steps:','      - uses: actions/checkout@v7','      - uses: astral-sh/setup-uv@v10.4.2','        with:','          python-version: ${{ matrix.python-version }}','      ...'],110,t+56,40,46);
text('let both finish',760,t+194,42,'start',GREY);arrow([[740,t+180],[660,t+173],[545,t+182]],{stroke:GREY,strokeWidth:2.4});
text('keep the quotes:',1120,t+282,38,'middle',GREY);text('3.10 without them',1120,t+330,38,'middle',GREY);text('becomes 3.1',1120,t+378,38,'middle',GREY);
arrow([[970,t+272],[860,t+270],[755,t+272]],{stroke:GREY,strokeWidth:2.4});
rect(130,1015,240,110);text('test',250,1085,48);
const mk303=(x,y)=>{ell(x,y,64,64,{strokeWidth:3});line(x-16,y+1,x-4,y+14,{strokeWidth:3.4});line(x-4,y+14,x+18,y-14,{strokeWidth:3.4});};
[['test (3.12)',1000],['test (3.13)',1120]].forEach(([n,y])=>{rect(660,y-46,420,100);text(n,870,y+18,46);mk303(1150,y+4);
  arrow([[380,1070],[520,(1070+y+4)/2],[648,y+4]]);});
const gy=1900,s=0.5,head=gy-790*s;
person(210,gy,{s,mood:'neutral',look:1});
person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('it works on my machine.',400,1315,{to:[225,head-4],size:46,maxW:360});
cBubble('now it has to work on both.',1050,1345,{to:[1280,head-4],size:46,maxW:360});
cLabel('tuan',210+60*s,gy-380*s);
cLabel('an',1290-60*s,gy-380*s,{side:'left'});
signature();
