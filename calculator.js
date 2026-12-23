function calculate(expr) {
  const tokens = expr.match(/(?:\d+(?:\.\d*)?|\.\d+)|[+*/-]/g) || [];
  if (!tokens.length || tokens.join('') !== expr) throw Error('Invalid expression');
  let i=0;
  function number(){let sign=1;if(tokens[i]==='-'){sign=-1;i++;}const t=tokens[i++];if(!t||!/^\d|^\./.test(t))throw Error('Expected number');return sign*Number(t);}
  function term(){let x=number();while(tokens[i]==='*'||tokens[i]==='/'){const op=tokens[i++], y=number();x=op==='*'?x*y:x/y;}return x;}
  let x=term();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++], y=term();x=op==='+'?x+y:x-y;}
  if(i!==tokens.length||!Number.isFinite(x))throw Error('Invalid result');return x;
}
if(typeof module!=='undefined')module.exports=calculate;
if(typeof document!=='undefined'){
  const display=document.getElementById('display'); let expr='';
  function press(val){if(val==='C'){expr='';display.textContent='0';return;}if(val==='='){try{expr=String(calculate(expr));display.textContent=expr;}catch{expr='';display.textContent='Error';}return;}if(expr.length>=80)return;expr+=val;display.textContent=expr;}
  document.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>press(btn.textContent.trim())));
  document.addEventListener('keydown',e=>{if(/^[0-9+*./-]$/.test(e.key)||e.key==='Enter'||e.key==='Escape'){e.preventDefault();press(e.key==='Enter'?'=':e.key==='Escape'?'C':e.key);}});
}
