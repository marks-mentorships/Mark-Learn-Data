// Shared drawings of this comic: a string, a box on a string, the hand that pulls, the ruler of r, a house, a ticket.
const ccString=(pts,o={})=>curve(pts,Object.assign({strokeWidth:2.6,roughness:0.7,disableMultiStroke:true},o));
// a box that hangs on a string: cx, y of its upper edge
const ccTag=(s,cx,y,w=340,h=120,size=60)=>{rect(cx-w/2,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  ell(cx,y,20,20,{fill:INK,fillStyle:'solid',strokeWidth:1.5});if(s)text(s,cx,y+h/2+size*0.33,size);};
// a fist from above that holds strings: cx, y of the lowest point of the fist, s = scale
const ccHand=(cx,y,s=1)=>{const P=(a,b)=>[cx+a*s,y+b*s],w={strokeWidth:3.4*Math.max(s,0.7),roughness:0.8};
  line(...P(-34,-190),...P(-30,-98),w);line(...P(34,-190),...P(32,-98),w);
  rect(cx-52*s,y-226*s,104*s,44*s,Object.assign({fill:'#fff',fillStyle:'solid'},w));
  curve([P(-30,-98),P(-62,-84),P(-68,-40),P(-58,-8),P(-30,0),P(0,-2),P(30,0),P(58,-8),P(68,-40),P(60,-84),P(32,-98)],w);
  [-30,0,30].forEach(x=>line(...P(x,-2),...P(x,-42),w));
  curve([P(-64,-50),P(-40,-60),P(0,-56),P(34,-62),P(44,-48),P(30,-40)],w);};
// the ruler of r from -1 to 1. Returns the x of a value
const ccRuler=(x0,x1,y)=>{const X=v=>x0+(v+1)/2*(x1-x0);line(x0,y,x1,y,{strokeWidth:3.6});
  [-1,-0.5,0,0.5,1].forEach(v=>line(X(v),y-14,X(v),y+14,{strokeWidth:3,roughness:0.6}));
  [-1,0,1].forEach(v=>text(String(v),X(v),y+66,46));return X;};
const ccHouse=(cx,gy,w,o={})=>{const h=w*0.62;rect(cx-w/2,gy-h,w,h,Object.assign({strokeWidth:3},o));
  line(cx-w*0.6,gy-h,cx,gy-h-w*0.42,{strokeWidth:3});line(cx,gy-h-w*0.42,cx+w*0.6,gy-h,{strokeWidth:3});};
const ccTicket=(cx,cy,w=130,h=74)=>{rect(cx-w/2,cy-h/2,w,h,{strokeWidth:2.8,roughness:1});
  line(cx-w*0.22,cy-h/2+6,cx-w*0.22,cy+h/2-6,{strokeWidth:2,strokeLineDash:[7,8],disableMultiStroke:true});text('!',cx+w*0.14,cy+17,48);};
const ccDot=(x,y,d,on=true)=>ell(x,y,d,d,on?{fill:INK,fillStyle:'solid',strokeWidth:1.5,roughness:0.8}:{strokeWidth:2.2,roughness:0.8});
