// size: 1500x2000
// out: comics/vm-container-serverless/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a VM is a whole computer to look after, a container shares one, and serverless takes only your code.
text('VM, container,',W/2,260,160);text('serverless',W/2,430,160);
highlight(616,520,652,74);
text('one night job. who does the chores?',W/2,574,60);
const g=1420;
// VM: a house of its own
vHouse(85,1010,370,g-1010,230);vJob(270,1130,290,{size:42});
rect(225,1250,90,g-1250,{strokeWidth:3});ell(298,1340,12,12,{strokeWidth:2.6});
// container: one flat of many
const f=vFlats(555,790,390,g-790,2,4,{pad:22});
f.forEach(([x,y,w,h],i)=>{if(i<2||i>3)rect(x,y,w,h,{strokeWidth:2.4,stroke:GREY});});
rect(f[2][0],f[2][1],f[3][0]+f[3][2]-f[2][0],f[2][3],{strokeWidth:3.4});vJob(750,f[2][1]+f[2][3]/2,300,{size:42});
// serverless: a hotel room for one night
vHotel(1050,790,370,g-790);rect(1075,1010,320,200,{strokeWidth:3.4});vJob(1235,1110,280,{size:42});
line(40,g,1460,g,{strokeWidth:4});
[['VM',270,5],['container',750,4],['serverless',1235,2]].forEach(([n,x,b])=>{text(n,x,1520,72);vBrooms(b,x,1770,170,72);});
signature();
