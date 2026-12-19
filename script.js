let n=5,grid=[],moves=0,history=[],won=false;
const board=document.getElementById('board');
function bestKey(){return 'era-lights-best-'+n;}
function flip(g,r,c){[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<n&&cc>=0&&cc<n)g[rr][cc]=!g[rr][cc];});}
function newPuzzle(){n=+document.getElementById('diff').value;grid=Array.from({length:n},()=>Array(n).fill(false));moves=0;history=[];won=false;
 const presses=n*n;let applied=0;while(applied<presses){const r=Math.floor(Math.random()*n),c=Math.floor(Math.random()*n);flip(grid,r,c);applied++;}
 if(grid.every(row=>row.every(v=>!v)))flip(grid,0,0);
 render('Turn all the lights off.');}
function render(msg){const lit=grid.flat().filter(Boolean).length;
 document.getElementById('moves').textContent=moves;document.getElementById('lit').textContent=lit;
 const b=localStorage.getItem(bestKey());document.getElementById('best').textContent=b||'—';
 if(msg)document.getElementById('msg').textContent=msg;
 board.innerHTML='<div class="lights" style="grid-template-columns:repeat('+n+',1fr)">'+grid.map((row,r)=>row.map((v,c)=>'<button class="light'+(v?' on':'')+'" data-r="'+r+'" data-c="'+c+'" aria-label="Light '+(r+1)+','+(c+1)+' '+(v?'on':'off')+'"></button>').join('')).join('')+'</div>';
 board.querySelectorAll('.light').forEach(el=>el.onclick=()=>tap(+el.dataset.r,+el.dataset.c));}
function tap(r,c){if(won)return;history.push(JSON.stringify(grid));flip(grid,r,c);moves++;
 if(grid.every(row=>row.every(v=>!v))){won=true;const b=+localStorage.getItem(bestKey())||0;if(!b||moves<b)localStorage.setItem(bestKey(),moves);
  render('★ Solved in '+moves+' moves! Press New Puzzle for another.');}
 else render('Keep going — '+grid.flat().filter(Boolean).length+' lights still on.');}
document.getElementById('newBtn').onclick=newPuzzle;
document.getElementById('diff').onchange=newPuzzle;
document.getElementById('undoBtn').onclick=()=>{if(!history.length||won)return;grid=JSON.parse(history.pop());moves=Math.max(0,moves-1);render('Move undone.');};
newPuzzle();
