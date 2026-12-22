// size: 1500x2000
// out: comics/terminal/images/4-09-github-knows-me.png
// kit: tools/comic-kit.js
// Reader gets: you paste the public key into GitHub once, test it with ssh -T, and git stops asking who you are.
cCaption('an gives github the padlock, then knocks on the door.',130,{size:60,maxW:1300});
text('1  copy',80,270,48,'start');
let y=frame(80,295,1340,200,'terminal');
text('$ pbcopy < ~/.ssh/id_ed25519.pub',110,y+60,42,'start');
text('windows WSL: clip.exe < ~/.ssh/id_ed25519.pub',110,y+112,38,'start',GREY);
text('2  paste',80,565,48,'start');
y=frame(80,590,1340,350,'browser','github.com/settings/keys');
text('Title',130,y+65,40,'start');rect(260,y+20,600,62,{strokeWidth:2});text('MacBook',285,y+65,40,'start');
text('Key',130,y+160,40,'start');rect(260,y+115,800,62,{strokeWidth:2});text('ssh-ed25519 AAAAC3...',285,y+160,40,'start');
rect(260,y+200,310,62,{strokeWidth:3});text('Add SSH key',415,y+245,40);
arrow([[785,398],[1100,430],[1220,600],[1180,780],[1075,806]],{stroke:BLUE});
text('3  test',80,1010,48,'start');
y=frame(80,1035,1340,290,'terminal');
highlight(500,y+97,540,52);
text('$ ssh -T git@github.com',110,y+60,42,'start');
text('Hi your-name! You\'ve successfully authenticated,',110,y+135,42,'start');
text('but GitHub does not provide shell access.',110,y+195,42,'start');
lines(['the first time it asks if you trust github.com. compare the','fingerprint with github\'s docs, then type yes.'],750,1385,38,50,'middle',GREY);
const gy=1920,s=0.52,head=gy-790*s;
person(400,gy,{s,pose:'wave',mood:'happy'});cLabel('an',470,1780);
cBubble('that last part sounds bad, but it means it worked.',920,1620,{to:[430,head],size:44,maxW:520});
signature();
