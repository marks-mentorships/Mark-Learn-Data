// size: 1500x2000
// out: comics/terminal/images/2-08-find.png
// kit: tools/comic-kit.js
// Reader gets: find looks for files by name in a folder and everything under it, while grep looks inside files.
cCaption('grep looks inside files. find looks for the file itself.',130,{size:62,maxW:1200});
text('homestay',60,380,44,'start');
line(85,400,85,470); line(85,470,120,470); text('sheets',132,484,44,'start');
line(155,500,155,575); line(155,575,190,575); text('old',202,589,44,'start');
line(225,605,225,680); line(225,680,250,680); text('city_sheet.csv',260,694,38,'start');
const y=frame(570,300,880,560,'terminal','homestay');
const c='$ find . -name "city*"', x0=610, z=46;
text(c,x0,y+80,z,'start');
const dx=756, nx=838, qx=972;
line(dx,y+105,dx-40,y+170,{strokeWidth:2.2}); text('start here',dx-60,y+215,38,'middle',GREY);
line(nx,y+105,nx,y+250,{strokeWidth:2.2}); text('match the name',nx,y+295,38,'middle',GREY);
line(qx,y+105,qx+50,y+150,{strokeWidth:2.2}); lines(['starts with city.','keep the quotes'],qx+80,y+200,38,48,'middle',GREY);
highlight(x0-10,y+355,566,58);
text('./sheets/old/city_sheet.csv',x0,y+398,44,'start');
arrow([[900,875],[880,910],[840,935]]);
text('city_sheet.csv',505,950,40,'start',GREY);
rect(500,975,480,330); line(500,1055,980,1055); line(740,975,740,1305);
[['city','amount'],['Hanoi','12.5'],['Hanio','12,5'],['Hanoi','12.5']].forEach(([a,b],i)=>{const ry=1030+i*80;text(a,620,ry,46);text(b,860,ry,46);});
ell(620,1176,180,72,{stroke:BLUE,strokeWidth:3.5,roughness:1});
const gy=1900,s=0.65,head=gy-790*s;
person(230,gy,{s,pose:'think',mood:'happy',look:1});
cBubble('the sheet with the Hanio typo. good, not using that one.',880,1580,{to:[320,head+40],size:48,maxW:560});
cLabel('an',280,1730);
signature();
