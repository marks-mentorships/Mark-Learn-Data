// size: 1500x2000
// out: comics/vm-container-serverless/images/1-02-the-vm.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a virtual machine (VM) is a rented slice of a big computer that behaves like a whole one, with its own operating system. You may change everything, and you update everything.
cCaption('first idea: rent a whole computer.\nit is called a virtual machine, a VM.',140,{size:62,maxW:1400});
const x=100,w=760,y0=570,fh=245,g=y0+3*fh;
vHouse(x,y0,w,3*fh,235);text('VM',x+w/2,510,90);
[1,2].forEach(i=>line(x,y0+i*fh,x+w,y0+i*fh,{strokeWidth:3}));
vJob(x+260,y0+fh/2,400,{size:54});
text('python, libraries',x+40,y0+fh+115,56,'start');text('code that others wrote',x+40,y0+fh+175,42,'start',GREY);
highlight(x+26,y0+2*fh+58,490,72);
text('operating system',x+40,y0+2*fh+115,56,'start');text('it runs the computer itself',x+40,y0+2*fh+175,42,'start',GREY);
vBroom(x+690,y0+fh-18,180);vBroom(x+600,y0+2*fh-18,180);vBroom(x+690,y0+2*fh-18,180);vBroom(x+690,g-18,180);
// other people's VMs on the same big computer
[960,1220].forEach(hx=>vHouse(hx,1105,190,g-1105,115,{stroke:GREY,strokeWidth:2.8}));
lines(['VMs of','other people'],1185,890,44,56,'middle',GREY);
vBroom(1035,560,190);lines(['each broom','is a chore that','tuan has to do'],1090,425,50,64);
rect(40,g,1420,115,{strokeWidth:4});text('a big computer of a cloud company: we rent a part of it',W/2,g+74,50);
const gy=1920,s=0.53,head=gy-790*s;
person(230,gy,{s,look:1});cLabel('tuan',275,gy-110);
cBubble('i can install anything. and i have to update everything.',790,1665,{to:[282,head+72],size:52,maxW:640});
signature();
