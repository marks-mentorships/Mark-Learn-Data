// size: 1500x2000
// out: comics/terraform/images/3-05-prevent-destroy.png
// kit: tools/comic-kit.js
// Reader gets: prevent_destroy makes Terraform refuse any plan that would destroy a thing you cannot afford to lose.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});

cCaption('tuan types terraform destroy. in the wrong window.',160,{size:64,maxW:1200});
frame(60,300,900,500,'editor','main.tf');
highlight(170,598,520,56);
const cx=100,cy=430,lh=54,sz=42;
codeRows(['resource "docker_volume" "data" {'],cx,cy,sz,lh);
codeRows([['name','"tf-prod-data"']],cx+40,cy+lh,sz,lh,120);
codeRows(['','  lifecycle {'],cx,cy+2*lh,sz,lh);
codeRows([['prevent_destroy','true']],cx+80,cy+4*lh,sz,lh,350);
codeRows(['  }','}'],cx,cy+5*lh,sz,lh);
cyl(1070,370,300,330);
curve([[1185,540],[1185,475],[1220,455],[1255,475],[1255,540]],{strokeWidth:5});
rect(1160,535,120,100,{fill:'#fff',fillStyle:'solid',strokeWidth:4});ell(1220,575,22,22,{fill:INK,fillStyle:'solid'});line(1220,580,1220,610,{strokeWidth:5});
text('tf-prod-data',1220,765,44);
frame(60,825,1380,375,'terminal','protect_the_data');
lines(['$ terraform destroy','...','Plan: 0 to add, 0 to change, 3 to destroy.','','Error: Instance cannot be destroyed'],100,950,42,54);
text('delete this whole block from the code, and the lock is gone too',750,1250,38,'middle',GREY);
text('ignore_changes = [labels] leaves one setting to somebody else',750,1300,38,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('that was the production window.',600,1470,{to:[220,head+10],size:46,maxW:440});
cBubble('one locked thing stops the whole destroy.',850,1772,{to:[1270,head+35],size:46,maxW:460});
text('tuan',170,1945,44);text('an',1180,1870,44,'end');line(1200,1858,1265,1855,{strokeWidth:2.6});
signature();
