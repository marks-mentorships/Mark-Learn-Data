// size: 1500x2000
// out: comics/terraform/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about the notes Terraform keeps, and about writing code once instead of copying it.
cChapter('chapter 2','what terraform remembers','the file next to the code');
// the paper
rect(70,950,340,460); text('main.tf',240,1020,48);
[1090,1140,1190,1260,1310].forEach((y,i)=>line(110,y,[350,310,270,340,290][i],y,{strokeWidth:2.4}));
// the notebook
rect(560,900,420,560);
for(let i=0;i<10;i++)ell(560,940+i*52,34,20,{strokeWidth:2.4});
text('terraform.tfstate',772,975,40); line(600,1005,940,1005,{strokeWidth:2});
[1100,1220,1340].forEach(y=>curve([[620,y],[680,y-14],[740,y+10],[800,y-10],[860,y+8],[920,y-4]],{strokeWidth:2.6}));
// the folder
curve([[1100,1050],[1105,1000],[1220,1000],[1250,1050]]); rect(1100,1050,340,300); text('lake',1270,1220,56);
line(350,1090,620,1100,{strokeWidth:2.2,stroke:BLUE});
line(920,1096,1100,1150,{strokeWidth:2.2});
line(340,1260,620,1220,{strokeWidth:2.2}); line(920,1216,1100,1240,{strokeWidth:2.2});
line(290,1310,620,1340,{strokeWidth:2.2}); line(920,1336,1100,1300,{strokeWidth:2.2});
signature();
