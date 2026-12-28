const NOPT=[4,6,8];
const LVN=()=>[TT('4 opções','4 options'),TT('6 opções','6 options'),TT('8 opções','8 options'),TT('Escrever a resposta','Type the answer')];
function mk(L,q,v,a,cands,extra){
  const o={q,v,a,...extra};
  if(L===4){o.typ=1;o.sug=o.sug||uniq((o.U||cands).concat([a]));delete o.U;return o}
  delete o.U;const n=NOPT[L-1];const ex=new Set([a].concat(o.x||[]).concat(o.acc||[]));
  const pick=uniq(cands).filter(c=>c&&!ex.has(c)).slice(0,n-1);
  o.o=shuf([a].concat(pick));return o;
}
const fill=(first,rest)=>uniq(first.concat(shuf(rest)));
function chunk(a,n){const out=[];for(let i=0;i<a.length;i+=n)out.push(a.slice(i,i+n));if(out.length>1&&out[out.length-1].length<n/2){const l=out.pop();out[out.length-1]=out[out.length-1].concat(l)}return out}
