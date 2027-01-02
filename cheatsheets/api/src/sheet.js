// size: 2480x3508
// out: cheatsheets/api/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: how to send each kind of request with curl, read the answer, and write down an API, in course order.
csSheet({title:'APIs',slug:'api',sub:'curl on Mac and WSL. port 8400 is the practice API of the course.',boxes:[
  {title:'send a request',items:[
    ['api-learn serve','start the practice API. Ctrl + C stops it'],
    ['curl http://127.0.0.1:8400/listings/3','get one thing by its id'],
    ['curl -i http://127.0.0.1:8400/listings/3','show the status code and headers too'],
    ['curl -v http://127.0.0.1:8400/listings/4','show what you sent (>) and what came back (<)'],
  ]},
  {title:'filter a list and turn its pages',items:[
    [['curl \\'," 'http://127.0.0.1:8400/listings?city=Hue'"],'keep only some. always put quotes around a ?'],
    ['?city=Hanoi&min_guests=6','two filters: join them with &','keys'],
    ['?per_page=5&page=2','the second five. next_page is null at the end','keys'],
  ]},
  {title:'send a header and a key',items:[
    ['-H "Content-Type: application/json"','add one header to a curl command','keys'],
    ['export HOMESTAY_KEY=practice-key','keep the key out of the command'],
    [['curl http://127.0.0.1:8400/payouts \\',' -H "Authorization: Bearer $HOMESTAY_KEY"'],'send the key. in single quotes, $ stays a $'],
  ]},
  {title:'the four calls',items:[
    ['GET /bookings/20','read. changes nothing','keys'],
    ['POST /bookings','make a new one. sent twice, it makes two','keys'],
    ['PUT /bookings/20','replace all of it: send every field','keys'],
    ['DELETE /bookings/20','remove it. there is no undo','keys'],
  ]},
  {title:'read the status code',items:[
    ['200   201   204','it worked: here it is, created, nothing to show','keys'],
    ['400   415','fix the body, or its Content-Type header','keys'],
    ['401   403','who are you? I know you, but no','keys'],
    ['404   405','nothing at this path, or not with this method','keys'],
    ['500','the server broke. not your request','keys'],
  ]},
  {title:'design an API',items:[
    ['/guests   /guests/{id}','all of them, one of them. no verbs in a path','keys'],
    ['GET  /guests  200','one endpoint: method, path, status code','keys'],
    ['POST  /guests  201  name:text','the fields that the body must have','keys'],
    ['DELETE  /guests/{id}  204  key','a call that needs a key','keys'],
    ['api-learn serve my_list.txt','try your own list of endpoints, on port 8401'],
  ]},
  {title:'put it together: book a room, then change it',wide:true,items:[
    [['curl -i -H "Content-Type: application/json" \\',`  -d '{"listing_id": 4, "guest": "Thu", "check_in": "2027-08-10", "nights": 3}' \\`,'  http://127.0.0.1:8400/bookings'],'-d sends a body, and makes it a POST. the answer is 201, with the new id'],
    [['curl -i -X PUT -H "Content-Type: application/json" \\',`  -d '{"listing_id": 4, "guest": "Long", "check_in": "2027-06-25", "nights": 2}' \\`,'  http://127.0.0.1:8400/bookings/20'],'-X names the method. PUT sends all the fields, not only the new one'],
  ]},
]});
