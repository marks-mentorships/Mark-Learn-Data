// size: 1500x2000
// out: comics/terminal/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about the terminal: a person, a text window and a blinking prompt.
const g={stroke:GREY,strokeWidth:2};
const win=(x,y,w,h)=>{rect(x,y,w,h,g);line(x,y+50,x+w,y+50,g);[0,1,2].forEach(i=>ell(x+30+i*30,y+25,16,16,g));};
const fold=(x,y)=>{rect(x,y+25,170,110,g);line(x,y+25,x+10,y,g);line(x+10,y,x+70,y,g);line(x+70,y,x+82,y+25,g);};
text('the terminal,',750,230,120);text('drawn',750,370,120);
text('a comic in four chapters',750,480,56,'middle',GREY);
win(60,560,360,280);win(1080,540,360,300);win(90,1180,330,230);
fold(1240,1150);fold(70,930);fold(1260,900);
rect(230,660,1040,540,{fill:'#fff',fillStyle:'solid',stroke:'none'});
const ty=frame(230,660,1040,540,'terminal','homestay');
highlight(280,ty+326,140,72);
lines(['$ pwd','/Users/an/homestay','$ '],290,ty+110,60,135);
rect(345,ty+330,34,62,{fill:INK,fillStyle:'solid'});
const gy=1830,s=0.66;
person(1150,gy,{s,pose:'point',look:-1,mood:'happy',to:[820,1220]});
text('an',1150,gy+80,52);
signature();
