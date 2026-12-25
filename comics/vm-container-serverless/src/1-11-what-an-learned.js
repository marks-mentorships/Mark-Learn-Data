// size: 1500x2000
// out: comics/vm-container-serverless/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: ask what you want to look after. A VM gives you the whole computer, a container the program and its libraries, serverless only the code.
text('what an learned',W/2,200,96);
[['from VM to serverless, each step','takes chores away, and choices.'],['a VM costs money while it waits.','serverless mostly does not.'],['start with the fewest chores.','move when the job no longer fits.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,680,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['a VM is a whole computer,','a container is a program with its','libraries on a shared kernel,','and serverless is only my code,','started by an event.'],560,1225,52,88);
const gy=1860,s=0.84;
vBrooms(2,390,gy,190,84);
person(210,gy,{s,look:1,mood:'happy'});text('an',210,1935,46);
signature();
