// size: 1500x2000
// out: comics/terraform/images/4-10-a-test.png
// kit: tools/comic-kit.js
// Reader gets: terraform test checks that good values give the right result and bad values are refused, without building anything.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
cCaption('an wants to know that the rules still work next year. so an writes a test.',90,{size:60,maxW:1200});
let y=frame(70,210,1360,1040,'editor','tests/naming.tftest.hcl');
const c=code(['run "names_the_dev_bucket" {','  command = plan','  variables {','    environment = "dev"','  }','  assert {',
 ['    condition','output.bucket_name == "homestay-lake-dev"'],['    error_message','"The dev bucket has the wrong name."'],'  }','}','',
 'run "refuses_a_typo" {','  command = plan','  variables {','    environment = "prd"','  }','  expect_failures = [var.environment]','}'],100,y+46,38,51,350);
mk(c[16],'expect_failures');
const lab=(s,x,ly,tx,ty)=>{text(s,x,ly,38,'start',GREY);line(x-15,ly-12,tx,ty,{stroke:GREY,strokeWidth:2});};
lab('only plans. builds nothing.',750,y+97,440,y+85);
lab('a good value: this must be true',600,y+301,300,y+289);
text('a bad value: this must be refused',600,y+913,38,'start',GREY);line(585,y+901,330,y+875,{stroke:GREY,strokeWidth:2});
y=frame(70,1330,820,400,'terminal','lake');
code(['$ terraform test','tests/naming.tftest.hcl... in progress','  run "names_the_dev_bucket"... pass','  run "refuses_a_typo"... pass','...','Success! 2 passed, 0 failed.'],110,y+46,38,50);
const gy=1860,s=0.45,head=gy-790*s;
person(1360,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('if someone deletes the check, this test fails.',1105,1468,{to:[1335,head-8],size:40,maxW:320});
cLabel('an',1330,1790,{side:'left'});
signature();
