// ================= PROGRESSO =================
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const rhex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const yesterday=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function isoWeek(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y+'-W'+String(w).padStart(2,'0')}
function fresh(){return{since:today(),v:1,err:[],g:{},xp:0,xpw:0,hints:5,chests:1,pz:null,st:{games:0,correct:0,trains:0,perfect:0,quests:0,chests:0,hints:0,puzzles:0,bonus:0,ans:0,chE:1},ach:{},q:null,day:{last:'',streak:0},x3:0,wk:{w:'',xp:0},nick:'',uid:uuid(),sec:rhex(16),welcome:1,sets:null,unl:0}}
let S=store.get('__P___save',null)||fresh();
const save=()=>{store.set('__P___save',S);if(window.__cloud)window.__cloud()};
// curva de níveis como na Atom
const LN=L=>Math.round(37000*Math.pow(1.035,L-1));
function lvlInfo(xp){let L=1,x=xp;while(x>=LN(L)){x-=LN(L);L++}return{L,cur:x,need:LN(L)}}

