// size: 1500x2000
// out: comics/ai-agents/images/3-07-ask-a-person.png
// kit: tools/comic-kit.js
// Reader gets: for queries that matter, a person sees the SQL and says yes or no; a no goes back to Claude as a result.
cCaption('some queries should wait for a person. so the agent asks before it runs one.',130,{size:62});
const claudeBox=(x,y)=>{rect(x,y,280,150);text('claude',x+140,y+95,56);};const gate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
  line(x+w/3,y+14,x+w/3,y+h-14,{strokeWidth:2.2});line(x+w*2/3,y+14,x+w*2/3,y+h-14,{strokeWidth:2.2});};
frame(60,300,1380,240,'terminal','terminal');
highlight(1085,460,125,52);
text('Run SELECT * FROM',100,435,44,'start');text('LEARN_SNOWFLAKE.RAW.RAW_CUSTOMERS? [y/N] n',100,497,44,'start');
arrow([[750,545],[752,575],[750,610]]);
gate(710,620,80,160);text('approve(sql)',815,660,42,'start');
rect(60,860,360,110);text('the tool runs',240,930,46);
arrow([[705,720],[500,760],[340,850]]);text('yes',530,725,46);
arrow([[110,545],[85,690],[130,850]]);
text('describe_table:',150,625,40,'start',GREY);text('no need to ask',150,675,40,'start',GREY);
arrow([[795,720],[930,760],[1010,825]]);text('no',950,735,46);
rect(690,840,760,200);text('tool_result',720,895,40,'start',GREY);
text('The user did not approve this query.',720,955,40,'start');text('"is_error": True',720,1012,40,'start');
claudeBox(1100,1180);arrow([[1300,1045],[1330,1110],[1270,1170]],{stroke:BLUE,strokeWidth:3.6});
const gy=1890,s=0.5,head=gy-790*s;
person(750,gy,{s,pose:'think',mood:'neutral'});cLabel('an',795,gy-190);
cBubble('ask for everything, and i would stop reading the question.',370,1280,{to:[710,head],size:44,maxW:540});
signature();
