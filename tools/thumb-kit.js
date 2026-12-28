// Thumbnail kit: shared helpers for YouTube thumbnails (1280x720), which people see 170 to 360 px wide.
// A scene loads it with the header line "// kit: tools/thumb-kit.js". It runs after the render.mjs helpers.
// Two to four words, none under 110 px, and one drawing. Keep the bottom right corner free (x over 1010, y over 575):
// YouTube puts the length of the video there, and in a phone's list it is that large. The title stands beside the picture, so the words ask, they do not repeat it.

// tWord(s, x, y, size, anchor): large, bold words. 1.8% of ink around the letters, about half a letter wide per character.
const tWord=(s,x,y,size,anchor='middle')=>{const t=text(s,x,y,size,anchor);t.setAttribute('stroke',INK);t.setAttribute('stroke-width',size*0.036);t.setAttribute('stroke-linejoin','round');return t;};

// tBold(draw, k): what draw() draws, with lines k times as thick. The normal ink is too thin at this size.
const tBold=(draw,k=2.6)=>{const n=svg.childNodes.length;draw();
  [...svg.childNodes].slice(n).forEach(g=>g.querySelectorAll('path').forEach(p=>p.setAttribute('stroke-width',p.getAttribute('stroke-width')*k)));};

// tArrow(points, color): a thick arrow whose line stops inside its head.
const tArrow=(pts,color=INK,w=12,L=50)=>{const [x2,y2]=pts[pts.length-1],[x1,y1]=pts[pts.length-2],a=Math.atan2(y2-y1,x2-x1);
  curve([...pts.slice(0,-1),[x2-L*0.6*Math.cos(a),y2-L*0.6*Math.sin(a)]],{stroke:color,strokeWidth:w,roughness:1});
  add(rc.polygon([[x2,y2],[x2-L*Math.cos(a-0.5),y2-L*Math.sin(a-0.5)],[x2-L*Math.cos(a+0.5),y2-L*Math.sin(a+0.5)]],O({stroke:color,fill:color,fillStyle:'solid',roughness:0.8})));};

// tWave(x1, x2, y, color): a line of water.
const tWave=(x1,x2,y,color=INK,w=10)=>{const p=[],n=Math.round((x2-x1)/45);for(let i=0;i<=n;i++)p.push([x1+(x2-x1)*i/n,y+(i%2?-11:11)]);curve(p,{stroke:color,strokeWidth:w,roughness:0.6});};

// tFrame(): an ink edge, because YouTube's page is as white as the paper. Call it last.
const tFrame=()=>rect(7,7,W-14,H-14,{strokeWidth:14,roughness:0.8}).setAttribute('stroke-linecap','square');
