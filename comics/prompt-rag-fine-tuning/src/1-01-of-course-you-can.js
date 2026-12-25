// size: 1500x2000
// out: comics/prompt-rag-fine-tuning/images/1-01-of-course-you-can.png
// kit: tools/comic-kit.js
// kit: comics/prompt-rag-fine-tuning/kit.js
// Reader gets: a chatbot that nobody told the house rules still answers, and it sounds sure: a hallucination.
cCaption('what if a guest asks our new chatbot about a dog?',130,{size:66,maxW:1100});
kDesk(500,1290,480,470);kBot(740,1292,1.35,{look:-1});
text('front desk',740,1540,48);
const gy=1760;
person(190,gy,{s:0.8,look:1,mood:'happy'});kDog(365,gy,0.72,1);
person(1260,gy,{s:0.8,look:-1,mood:'unsure'});
cBubble('can i bring my dog to Lake View Studio?',310,500,{to:[195,1105],size:48,maxW:400});
cBubble('yes, of course! dogs are welcome.',862,632,{to:[770,895],size:52,maxW:420});
// the rule that nobody told the bot
kNote(1070,1340,380,228,['Lake View','Studio:','no pets'],42);
cBubble('who told it that?',1255,895,{to:[1262,1115],size:48,maxW:300});
text('tam, guest',215,1840,44);text('linh, founder',1260,1840,44);
text('we rent out homes. a made-up chat, a made-up house rule',W/2,300,40,'middle',GREY);
text('a made-up answer that sounds sure: a hallucination',60,1945,40,'start',GREY);
signature();
