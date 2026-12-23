// size: 1500x2000
// out: comics/terraform/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about Terraform: you write down what must exist, and a program builds it.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};
const pail=(cx,y,w,h)=>{line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);ell(cx,y,w,w*0.24,{fill:'#fff',fillStyle:'solid'});};
const doc=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});[0.3,0.52,0.74].forEach(f=>line(x+w*0.18,y+h*f,x+w*0.82,y+h*f,{strokeWidth:2}));};
const crate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});[0.25,0.5,0.75].forEach(f=>line(x+w*f,y+16,x+w*f,y+h-16,{strokeWidth:2}));};

text('terraform,',W/2,220,120);text('drawn',W/2,355,120);
text('a comic in four chapters',W/2,440,48,'middle',GREY);
paper(520,520,900,380);
text('main.tf',970,590,48);line(520,620,1420,620,{strokeWidth:2});
highlight(552,660,192,52);
text('resource "local_file" "readme" {',560,700,40,'start');
text('filename',600,755,40,'start');text('=',790,755,40,'start');text('"lake/README.md"',830,755,40,'start');
text('content',600,810,40,'start');text('=',790,810,40,'start');text('"Homestay data lake\\n"',830,810,40,'start');
text('}',560,865,40,'start');
// half-erased web page behind the shelf
const g={stroke:'#999',strokeWidth:2.4,strokeLineDash:[26,18]};
line(420,1180,1440,1180,g);line(420,1180,420,1640,g);line(1440,1180,1440,1420,g);line(420,1260,1100,1260,g);
[0,1,2].forEach(i=>ell(460+i*36,1220,20,20,{stroke:'#999',strokeWidth:2}));
rect(460,1300,230,80,g);text('Create',575,1356,46,'middle','#999');
// three arrows from the paper to the shelf
arrow([[950,910],[800,1120],[650,1430]]);arrow([[970,910],[945,1150],[930,1430]]);arrow([[990,910],[1140,1120],[1220,1420]]);
doc(585,1460,140,170);crate(820,1475,230,155);pail(1225,1470,190,150);
line(440,1645,1440,1645,{strokeWidth:5});line(520,1645,560,1705);line(1360,1645,1320,1705);
text('a file',655,1760,40);text('a container',935,1760,40);text('a bucket',1225,1760,40);
person(210,1300,{s:0.75,pose:'point',mood:'happy',look:1,to:[505,760]});
text('an',210,1380,52);
signature();
