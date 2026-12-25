// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a mask only covers the number, a plain hash of a phone number can be guessed, and encryption is as safe as its key. Treat a hashed phone number as personal data.
text('what an learned',W/2,200,96);
[['a mask covers the number.','the table still has it.'],['a plain hash of a phone number can','be guessed. put a secret into it.'],['whoever has the key has the number.','so guard the key.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['mask to show a part, hash with','a secret to match, encrypt to','get the value back, and treat','a hashed phone number as','personal data.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
