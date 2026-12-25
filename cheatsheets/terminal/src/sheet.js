// size: 2480x3508
// out: cheatsheets/terminal/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the terminal commands of the course on one page, in course order.
csSheet({title:'Terminal',slug:'terminal',sub:'zsh on Mac, bash on Windows (WSL). where they differ, both are shown.',boxes:[
  {title:'move around',items:[
    ['pwd','where am I?'],
    ['ls -la','list everything here, hidden files too'],
    ['cd documents/school','go into a folder'],
    ['cd ..','go up one folder'],
    ['cd ~','go to your home folder'],
    ['Tab   Up arrow   Ctrl + R','finish a name, last command, search history','keys'],
  ]},
  {title:'make, copy, delete',items:[
    ['mkdir -p app/src','make a folder, and its parents'],
    ['touch notes.txt','make an empty file'],
    ['cp -r photos photos_backup','copy a folder (one file: no -r)'],
    ['mv todo.txt archive/','move a file. also renames: mv old new'],
    ['rm -i file.txt','delete, but ask first. there is no undo'],
  ]},
  {title:'read and write files',items:[
    ['cat poem.txt','print a short file'],
    ['less server.log','scroll a long file. press q to quit'],
    ['head -n 3 server.log','first 3 lines. tail shows the last lines'],
    ['echo hello > greeting.txt','write to a file, erasing what was there'],
    ['echo second >> a.txt','add to the end of a file'],
  ]},
  {title:'search and count',items:[
    ['grep -i error server.log','lines with a word, any letter case'],
    ['grep -r "TODO" .','search every file under this folder'],
    ['find . -name "*.jpg"','find files by name'],
    ['find . -name "*.tmp" -delete','delete what it finds. run without -delete first'],
    ['wc -l orders.csv','count the lines in a file'],
  ]},
  {title:'run and stop programs',items:[
    ['chmod +x script.sh','allow a script to run'],
    ['./script.sh','run a script in this folder'],
    ['which python3','which program will run?'],
    ['pgrep sleep','find the process number (PID) by name'],
    ['kill 5120','stop it by PID (Ctrl + C stops what runs now)'],
  ]},
  {title:'set up your shell and tools',items:[
    ['cp ~/.zshrc ~/.zshrc.bak','back up first. WSL: use ~/.bashrc'],
    ["alias ll='ls -la'",'a shortcut. save it in your rc file'],
    ['export PATH="$HOME/tl-bin:$PATH"','run programs from your own folder'],
    ['source ~/.zshrc','reload settings. WSL: ~/.bashrc'],
    [['brew install tree','sudo apt install tree'],'install a tool: Mac, then WSL','apart'],
    ['ssh-keygen -t ed25519 -C "you@example.com"','make a key pair. share only the .pub file'],
    ['ssh -T git@github.com','test your GitHub key'],
    ['gh auth login','log in to GitHub from the terminal'],
  ]},
  {title:'put it together: which country has the most orders?',wide:true,items:[
    ['cut -d, -f3 orders.csv | tail -n +2 | sort | uniq -c | sort -rn | head -1','take column 3, skip the header, group equal lines, count them, biggest first, keep the top one'],
  ]},
]});
