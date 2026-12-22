// size: 1500x2000
// out: comics/terminal/images/4-02-package-managers.png
// kit: tools/comic-kit.js
// Reader gets: a package manager is an app store for the terminal: Homebrew on a Mac, apt on Ubuntu.
cCaption('an app store for the terminal is called a package manager.',150,{size:62,maxW:1250});
let y=frame(80,270,1340,180,'terminal','mac: Homebrew');
highlight(256,y+35,128,54);
text('$ brew',110,y+75,42,'start');text('install',267,y+75,42,'start');text('tree jq',400,y+75,42,'start');
y=frame(80,480,1340,290,'terminal','windows WSL: apt');
text('$ sudo apt update',110,y+75,42,'start');text('$ sudo apt install -y tree jq',110,y+170,42,'start');
text('apt update: refresh the list first',720,y+75,38,'start',GREY);
text('sudo: run as administrator.',800,y+146,38,'start',GREY);text('asks for your password',800,y+192,38,'start',GREY);
y=frame(80,800,720,355,'terminal','what tree gives you');
text('$ tree sheets',110,y+70,42,'start');text('sheets',110,y+130,42,'start');
line(130,y+145,130,y+175);line(130,y+175,165,y+175);text('old',180,y+190,42,'start');
line(200,y+205,200,y+235);line(200,y+235,235,y+235);text('city_sheet.csv',250,y+250,42,'start');
text('tree draws folders',870,940,48,'start',GREY);text('jq reads JSON',870,1030,48,'start',GREY);
const gy=1915,s=0.46,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});person(1140,gy,{s,mood:'happy',look:-1});
cLabel('hoa',330,1760);cLabel('an',1070,1760,{side:'left'});
cBubble('i typed my password and nothing showed up.',420,1335,{to:[280,head],size:44,maxW:470});
cBubble('that is normal. type it and press enter.',1070,1325,{to:[1120,head],size:44,maxW:440});
signature();
