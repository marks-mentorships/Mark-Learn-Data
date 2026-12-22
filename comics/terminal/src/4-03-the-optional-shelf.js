// size: 1500x2000
// out: comics/terminal/images/4-03-the-optional-shelf.png
// kit: tools/comic-kit.js
// Reader gets: nicer tools exist for later, and all of them are optional.
cCaption('there is a shelf of nice extras. an takes one, not all.',150,{size:64,maxW:1200});
rect(420,285,660,85,{fill:'#fff',fillStyle:'solid'});highlight(590,296,320,64);text('all optional',750,346,54);
[['Oh My Zsh',['themes for the','prompt (mac)']],['zoxide',['a cd that','remembers folders']],['eza',['a clearer ls']],
 ['lazygit',['git with a screen']],['lzop',['very fast','compression']],['iTerm2',['another window,','same shell (mac)']]]
.forEach(([n,d],i)=>{const x=80+(i%3)*460,y=i<3?400:680;rect(x,y,420,250);text(n,x+210,y+75,56);lines(d,x+210,y+150,38,52,'middle',GREY);});
line(60,655,1440,655,{strokeWidth:6});line(60,935,1440,935,{strokeWidth:6});
ell(750,530,490,290,{stroke:BLUE,strokeWidth:3.5});
rect(330,965,840,130,{strokeWidth:2.4});text('Oh My Zsh replaces ~/.zshrc.',750,1018,42);text('back up first.',750,1070,42);
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,look:1});person(1200,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',330,1760);cLabel('an',1280,1760);
cBubble('learn the plain commands first. they work on every computer.',480,1255,{to:[280,head],size:44,maxW:560});
cBubble('just zoxide, then.',1140,1280,{to:[1195,head],size:46,maxW:400});
signature();
