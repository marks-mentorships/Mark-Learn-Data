// size: 1500x2000
// out: comics/python/images/1-03-virtual-environment.png
// kit: tools/comic-kit.js
// Reader gets: a virtual environment is a folder with one project's own Python and packages, and activating it makes this tab use them.
cCaption('one computer can hold many pythons. each project gets its own.',150,{size:60,maxW:1350});
frame(100,300,1300,480,'terminal','learn_python');
highlight(136,516,290,54);
['$ uv sync','$ source .venv/bin/activate','(python-learn) $ which python','.../learn_python/.venv/bin/python','(python-learn) $ python --version','Python 3.13.15'].forEach((t,i)=>text(t,145,432+i*62,44,'start'));
text('installs the packages into .venv',1360,432,38,'end',GREY);
line(805,420,360,420,{stroke:GREY,strokeWidth:2});
// toolbox
curve([[360,850],[380,815],[430,815],[450,850]],{strokeWidth:5});
rect(100,850,720,270,{strokeWidth:3.4});line(100,910,820,910,{strokeWidth:2.4});
text('.venv',410,895,44);
const tag=(x,y,w,t)=>{rect(x,y,w,64,{strokeWidth:2.4});text(t,x+w/2,y+45,40);};
tag(130,935,270,'python 3.13');tag(425,935,170,'pandas');tag(620,935,170,'duckdb');tag(230,1025,210,'requests');tag(480,1025,180,'pytest');
rect(900,880,500,220,{stroke:GREY,strokeWidth:2.6});
lines(['another python on','this computer, with','none of these'],1150,940,40,56,'middle',GREY);
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,look:-1});
text('an',340,gy+75,48);text('tuan',1130,gy+75,48);
cBubble('the prompt changed. am i inside?',370,1295,{to:[345,head],size:44,maxW:480});
cBubble('yes. this tab now uses this project\u2019s python.',1070,1295,{to:[1125,head],size:44,maxW:530});
signature();
