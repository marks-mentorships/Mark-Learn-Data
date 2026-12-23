// size: 1500x2000
// out: comics/python/images/1-04-read-the-error.png
// kit: tools/comic-kit.js
// Reader gets: Python runs a file from top to bottom, stops at the first line that fails, and the last line of the error says why.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('an runs a first script. it stops on line 3. the last line says why.',150,{size:62,maxW:1150});
frame(100,300,1300,290,'editor','price.py');
['price = 1_650_000','print("Price:", price)','print("Three nights:", prise * 3)'].forEach((t,i)=>{text(String(i+1),145,432+i*58,38,'start',GREY);text(t,200,432+i*58,42,'start');});
frame(100,620,1300,510,'terminal');
highlight(132,1006,740,54);
pyl(['$ python price.py','Price: 1650000','Traceback (most recent call last):','  File ".../price.py", line 3, in <module>','    print("Three nights:", prise * 3)',"NameError: name 'prise' is not defined.","Did you mean: 'price'?"],140,742,40,60);
line(588,996,682,996,{stroke:BLUE,strokeWidth:4});
text('2 then find the line',1360,840,38,'end',GREY);line(1050,857,810,905,{stroke:GREY,strokeWidth:2});
text('1 read this first',1360,1045,38,'end',GREY);line(1065,1033,890,1033,{stroke:GREY,strokeWidth:2});
const gy=1890,s=0.47,head=gy-790*s;
person(340,gy,{s,mood:'unsure',look:1});person(1130,gy,{s,mood:'happy',look:-1});
text('an',340,gy+75,48);text('tuan',1130,gy+75,48);
cBubble('that is a lot of angry words.',370,1295,{to:[345,head],size:44,maxW:530});
cBubble('start at the bottom. it even found your typo.',1070,1295,{to:[1125,head],size:44,maxW:530});
signature();
