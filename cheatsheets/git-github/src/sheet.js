// size: 2480x3508
// out: cheatsheets/git-github/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the Git and GitHub commands of the course on one page, in course order.
csSheet({title:'Git and GitHub',slug:'git-github',sub:'Git 2.34 or newer and the gh CLI, on Mac or Windows with WSL.',boxes:[
  {title:'make commits',items:[
    ['git init','make this folder a repo'],
    ['git status','what changed? run it often'],
    ['git add index.html','stage a file (git add . stages all)'],
    ['git commit -m "Add homepage"','save what is staged'],
  ]},
  {title:'read history',items:[
    ['git log --oneline --graph --all','every branch, one line per commit'],
    ['git log --oneline --author=Mei --grep=tax','search by author and message'],
    ['git diff --staged','what is staged (git diff: what is not)'],
    ['git blame -L 7,11 cart.py','who last changed lines 7 to 11'],
  ]},
  {title:'undo',items:[
    ['git restore plan.txt','throw away unstaged edits. no undo'],
    ['git restore --staged todo.txt','unstage, keep the edits'],
    ['git commit --amend --no-edit','add staged changes to the last commit'],
    ['git revert --no-edit b3a398b','new commit that undoes one. safe if pushed'],
    ['git reset --hard HEAD~2','drop 2 commits and all uncommitted edits'],
  ]},
  {title:'branches and conflicts',items:[
    ['git switch -c add-footer','make a branch and move to it'],
    ['git switch main','change branch (git switch - goes back)'],
    ['git merge add-search','bring a branch into the one you are on'],
    ['git branch -d add-footer','delete a merged branch'],
    ['git checkout --ours config.json','in a merge: keep yours (--theirs: theirs)'],
    ['git add menu.txt && git commit --no-edit','finish after you fix the conflict'],
    ['git merge --abort','give up and go back to before the merge'],
  ]},
  {title:'GitHub and pull requests',items:[
    ['git push -u origin add-about','first push of a branch'],
    ['git fetch','download news, change none of your files'],
    ['git pull','fetch and merge. do it if push is rejected'],
    ['gh pr create --fill','open a PR, text taken from your commits'],
    [['gh pr merge add-about \\','  --squash --delete-branch'],'merge as one commit, delete the branch'],
  ]},
  {title:'tidy up and rescue',items:[
    [['git stash -u','git stash pop'],'put work aside (new files too), bring back','apart'],
    [['git rebase main','git rebase -i HEAD~4'],'replay on main, or squash the last 4','apart'],
    ['git cherry-pick 47d4dd8','copy one commit to this branch'],
    ['git push --force-with-lease','after a rebase. never on main'],
    [['git reflog','git branch rescue f109120'],'find a lost commit, put a branch on it','apart'],
    [['git bisect start HEAD 10a1ef4','git bisect run ./check.sh','git bisect reset'],'find the bad commit, then go back'],
  ]},
  {title:'speed up, release, automate',items:[
    ['git worktree add ../hotfix hotfix','a second folder for another branch'],
    [['git tag -a v1.0.0 -m "First release"','git push origin v1.0.0','gh release create v1.0.0 \\','  --generate-notes --verify-tag'],'tag, push the tag, publish a release'],
    [['# .github/workflows/ci.yml','name: CI','on: [push, pull_request]','jobs:','  check:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@v7','      - run: test -f README.md'],'run a check on every push'],
  ]},
]});
