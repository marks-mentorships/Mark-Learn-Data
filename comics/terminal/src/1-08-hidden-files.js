// size: 1500x2000
// out: comics/terminal/images/1-08-hidden-files.png
// kit: tools/comic-kit.js
// Reader gets: a name that starts with a dot is hidden from ls, and ls -la shows it along with the details of every file.
cCaption('some files hide. their names start with a dot.',130,{size:60,maxW:1450});
let ty=frame(260,230,1200,240,'terminal');
text('$ ls',290,ty+70,40,'start');
['README.txt','exports','server.log','sheets'].forEach((s,i)=>text(s,[290,560,780,1030][i],ty+135,40,'start'));
ty=frame(260,500,1200,720,'terminal');
const Y=i=>ty+70+i*60;
highlight(280,Y(5)-40,1165,52);
text('$ ls -la',290,Y(0),38,'start');text('total 24',290,Y(1),38,'start');
[['drwxr-xr-x','8','256','.'],['drwxr-xr-x','20','640','..'],['drwxr-xr-x','12','384','.git'],['-rw-r--r--','1','72','.handover.txt'],['-rw-r--r--','1','74','README.txt'],['drwxr-xr-x','5','160','exports'],['-rw-r--r--','1','419','server.log'],['drwxr-xr-x','3','96','sheets']].forEach(([p,n,z,f],i)=>{
  const y=Y(i+2);
  text(p,290,y,38,'start');text(n,585,y,38,'end');text('an',615,y,38,'start');text('staff',695,y,38,'start');
  text(z,895,y,38,'end');text('Jan',925,y,38,'start');text('6',1025,y,38,'end');text('10:00',1055,y,38,'start');text(f,1205,y,38,'start');});
text('d = a folder',15,Y(8)+10,38,'start');line(200,Y(8)-28,284,Y(7)-10,{strokeWidth:2.4});
text('- = a file',20,Y(5),38,'start');line(200,Y(5),284,Y(6)-14,{strokeWidth:2.4});
text('you will meet more: .zshrc  .ssh',1420,1280,40,'end',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
text('an',450,gy-100,48);
cBubble('hidden is not secret. just out of the way.',800,1440,{to:[350,head],size:46,maxW:520});
signature();
