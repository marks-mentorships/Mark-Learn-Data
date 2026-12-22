// size: 1500x2000
// out: comics/terminal/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about working with files and turning a file into an answer.
cChapter('chapter 2','files and answers','which city books the most?');
rect(330,760,840,380); text('bookings.csv',750,830,52);
line(370,860,1130,860,{strokeWidth:2,stroke:GREY});
lines(['id,user_id,listing_id,city,created_at','43,12,8,Saigon,2020-01-04','44,5,2,Hanoi,2020-01-04','45,7,2,Hanoi,2020-01-04'],380,920,38,60,'start');
arrow([[750,1160],[700,1250],[470,1280],[420,1370]]);
[[340,0],[660,1],[980,2]].forEach(([x])=>rect(x,1400,180,130));
text('|',590,1490,90); text('|',910,1490,90);
arrow([[1070,1550],[1020,1620],[900,1650],[850,1660]],{stroke:BLUE,strokeWidth:4});
rect(520,1610,310,130); text('Hanoi  5',675,1695,64);
signature();
