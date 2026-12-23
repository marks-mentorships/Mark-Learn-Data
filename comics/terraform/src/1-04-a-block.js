// size: 1500x2000
// out: comics/terraform/images/1-04-a-block.png
// kit: tools/comic-kit.js
// Reader gets: a resource block has a type, a name you choose, and arguments; type and name together are its address.
cCaption('an starts small: one text file on the laptop, written down as code.',150);
frame(130,500,1240,370,'editor','main.tf');
text('resource "local_file" "readme" {',180,640,46,'start');
text('filename',230,705,46,'start');text('=',450,705,46,'start');text('"lake/README.md"',500,705,46,'start');
text('content',230,770,46,'start');text('=',450,770,46,'start');text('"Homestay data lake\\n"',500,770,46,'start');
text('}',180,835,46,'start');
const L={stroke:GREY,strokeWidth:2.4};
text('the type: what kind of thing',130,400,40,'start');line(430,420,480,595,L);
text('the name: you choose it',860,460,40,'start');line(990,475,760,600,L);
text('an argument: name = value',130,945,40,'start');line(150,900,150,715,L);line(150,715,218,695,L);
text('ends the line',1010,945,40,'start');line(1060,905,950,782,L);
text('type',540,1045,46);text('name',960,1045,46);
arrow([[550,1065],[600,1100],[660,1130]]);arrow([[950,1065],[900,1100],[840,1130]]);
highlight(540,1155,420,66);
rect(500,1138,500,100);text('local_file.readme',750,1205,52);
text('its address',750,1290,44);
text('text goes in quotes. an address never does.',W/2,1360,40,'middle',GREY);
text('the files end in .tf. the order of the blocks does not matter.',W/2,1415,40,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[370,1450]});
cBubble('i do not say how. i say what.',820,1650,{to:[290,head+145],size:50,maxW:460});
cLabel('an',185,1720,{side:'left'});
signature();
