export const TPB=12;
export const NOTES={q:{ticks:12,name:'四分音符'},e:{ticks:6,name:'八分音符'},s:{ticks:3,name:'十六分音符'},h:{ticks:24,name:'二分音符'},w:{ticks:48,name:'全音符'},dq:{ticks:18,name:'附点四分音符'},dh:{ticks:36,name:'附点二分音符'},de:{ticks:9,name:'附点八分音符'},t:{ticks:4,name:'八分三连音'},rq:{ticks:12,name:'四分休止符',rest:true},re:{ticks:6,name:'八分休止符',rest:true},rh:{ticks:24,name:'二分休止符',rest:true},rs:{ticks:3,name:'十六分休止符',rest:true}};
export const CHAPTERS=[{id:0,name:'森林鼓队',tag:'跟着小熊，找到第一拍',scene:'forest',icon:'🌿',color:'#e5efe3',reward:'森林鼓手帽'},{id:1,name:'海边乐队',tag:'听，海浪也有自己的节奏',scene:'sea',icon:'🐚',color:'#e1eef0',reward:'贝壳鼓'},{id:2,name:'游乐场乐团',tag:'让每一种节奏，都闪闪发光',scene:'park',icon:'🎡',color:'#f3e5dc',reward:'星光披风'}];
export const LEVELS=[
['你好，第一拍','四分音符',2,'先听一听，再跟着一拍敲一下。'],['长音小火车','四分与二分音符',4,'长音只敲开头，心里继续数拍。'],['星星睡着啦','全音符',4,'敲一下，在心里数满四拍。'],['小兔跳跳','八分音符',2,'一拍可以住下两个小音符。'],['森林散步','四分与八分组合',3,'长短音符一起走，也要保持一样快。'],['森林音乐会','初级综合',4,'把学过的节奏，连成一段音乐吧。'],
['安静的魔法','四分与二分休止',4,'看到休止符，小手停，心里继续数。'],['躲猫猫','八分休止符',2,'半拍的安静，也很重要。'],['音符的小尾巴','附点节奏',3,'附点会让音符多长一半。'],['海浪摇摆','简单切分',4,'重心换个位置，心里的拍子仍然不变。'],['小螃蟹快走','十六分音符',2,'一拍四个小脚步，先慢慢练。'],['海边音乐会','中级综合',4,'听见声音，也听见声音之间的安静。'],
['旋转木马','三连音',4,'一拍平均分成三份：哒、哒、哒。'],['蹦蹦糖','附点八分与十六分',2,'长一点、短一点，合起来还是一拍。'],['提前出发','弱起小节',3,'从第三拍进入，最后的小节补齐。'],['过山车','复杂切分与延音',4,'弧线连着的第二个音，不用再敲。'],['换轨小火车','2/4 与 3/4 交替',2,'注意新小节的拍号，强拍会告诉你方向。'],['星光音乐会','高级综合',4,'带上所有本领，完成你的音乐会。']
].map((v,i)=>({id:i+1,title:v[0],skill:v[1],meter:v[2],tip:v[3],chapter:Math.floor(i/6),difficulty:i<6?'easy':i<12?'medium':'hard',bpm:i<6?72:i<12?68:60}));
export const MODES=[{id:'listen',name:'听辨模式',short:'听一听，选一选',icon:'headphones',color:'#e5eee6',desc:'听完节奏，找到正确的节奏谱。'},{id:'follow',name:'跟拍模式',short:'跟着节奏敲一敲',icon:'drum',color:'#fce7d4',desc:'先听示范，再敲出同样的节奏。'},{id:'read',name:'看谱敲击',short:'自己当小鼓手',icon:'notes',color:'#e7e9f5',desc:'看着节奏谱，按自己的拍子演奏。'},{id:'create',name:'节奏创编',short:'摆出你的音乐',icon:'wand',color:'#f9e8eb',desc:'把音符放进小节，创作一段音乐。'},{id:'relay',name:'节奏接龙',short:'你一小节，我一小节',icon:'relay',color:'#e6eff4',desc:'精灵敲完一小节，你接着敲下一小节。'},{id:'match',name:'节奏配对',short:'帮声音找到朋友',icon:'cards',color:'#f8edcd',desc:'听听声音卡，把对应的节奏谱配起来。'}];
export const DIFFICULTIES={easy:{name:'轻松',window:180},medium:{name:'标准',window:140},hard:{name:'挑战',window:100}};
export function rng(seed){let n=seed>>>0;return()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function token(raw){if(typeof raw==='string')return{type:raw,...NOTES[raw]};return{...NOTES[raw.type],...raw};}
const MOTIFS={
1:[['q']],2:[['q'],['h']],3:[['w'],['h'],['q']],4:[['e','e'],['q']],5:[['e','e'],['q'],['h']],6:[['e','e'],['q'],['h'],['w']],
7:[['rq'],['q'],['rh'],['h']],8:[['re','e'],['e','re'],['e','e'],['q']],9:[['dq','e'],['dh'],['q'],['e','e']],10:[['e','q','e'],['q'],['e','e'],['rq']],11:[['s','s','s','s'],['e','s','s'],['s','s','e'],['q']],12:[['dq','e'],['e','q','e'],['s','s','e'],['rq'],['e','re'],['q']],
13:[['t','t','t'],['q'],['e','e']],14:[['de','s'],['s','de'],['e','e'],['q']],15:[['q'],['e','e'],['h']],16:[['e',{type:'e',tieStart:true},{type:'q',continuation:true}],['e','q','e'],['re','e'],['s','s','e'],['q']],17:[['q'],['e','e'],['rq'],['t','t','t']],18:[['de','s'],['t','t','t'],['e',{type:'e',tieStart:true},{type:'q',continuation:true}],['s','s','e'],['rq'],['q']]};
function fillBar(beats,level,random){const goal=beats*TPB;let remaining=goal;const motifs=MOTIFS[level];const result=[];let first=true;
  while(remaining>0){let candidates=motifs.filter(a=>a.reduce((s,n)=>s+NOTES[typeof n==='string'?n:n.type].ticks,0)<=remaining);if(!candidates.length)candidates=[['q']];
    let m=candidates[Math.floor(random()*candidates.length)];
    // Each new lesson includes its defining rhythm whenever it fits.
    if(first&&random()<.8&&motifs[0].reduce((s,n)=>s+NOTES[typeof n==='string'?n:n.type].ticks,0)<=remaining)m=motifs[0];
    result.push(...m.map(token));remaining-=m.reduce((s,n)=>s+NOTES[typeof n==='string'?n:n.type].ticks,0);first=false;
  }return{meter:beats,notes:result,ticks:goal};
}
export function exercise(levelId,seed=1,meterOverride=null){const level=LEVELS[levelId-1];const random=rng(seed);const meter=Number(meterOverride)||level.meter;let bars;
  if(levelId===15){bars=[{meter,notes:[token('q')],ticks:12,pickup:true},fillBar(meter,levelId,random),{meter,notes:Array.from({length:meter-1},()=>token('q')),ticks:(meter-1)*12,closing:true}];}
  else if(levelId===17&&!meterOverride){bars=[fillBar(2,levelId,random),fillBar(3,levelId,random)];}
  else if(levelId===3&&meter===4){bars=[{meter,notes:[token('w')],ticks:48},fillBar(4,3,random)];}
  else {bars=[fillBar(meter,levelId,random),fillBar(meter,levelId,random)];}
  if(!bars.some(b=>b.notes.some(n=>!n.rest))){const n=bars[0].notes[0];bars[0].notes[0]=token(n.ticks===24?'h':n.ticks===6?'e':'q');}
  return{levelId,bars,title:level.skill};
}
export function totalTicks(ex){return ex.bars.reduce((s,b)=>s+b.ticks,0);}
export function onsetEvents(ex){let tick=0;const events=[];ex.bars.forEach((bar,barIndex)=>{let local=0;bar.notes.forEach((n,i)=>{if(!n.rest&&!n.continuation)events.push({tick:tick+local,ticks:n.ticks,barIndex,noteIndex:i,type:n.type});local+=n.ticks;});tick+=bar.ticks;});return events;}
export function fingerprint(ex){return `${totalTicks(ex)}:${onsetEvents(ex).map(n=>n.tick).join(',')}`;}
export function choicesFor(ex,seed){const out=[ex];const seen=new Set([fingerprint(ex)]);const random=rng(seed);
  for(let i=0;out.length<3&&i<150;i++){const alt=exercise(i<80?ex.levelId:(ex.levelId<=6?[2,4,5,6]:ex.levelId<=12?[4,7,8,11]:[8,11,13,14])[i%4],seed+i*79+1,ex.bars[0].meter);const fp=fingerprint(alt);if(!seen.has(fp)){seen.add(fp);out.push(alt);}}
  // A whole-note exercise can have only one variant in its lesson; other mastered patterns provide audible distractors.
  for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
}
export function scoringWindow(ex,bpm,difficulty){const base=DIFFICULTIES[difficulty].window;const times=onsetEvents(ex).map(n=>n.tick/TPB*60000/bpm);let spacing=Infinity;for(let i=1;i<times.length;i++)spacing=Math.min(spacing,times[i]-times[i-1]);return Math.min(base,spacing*.45);}
export function scoreTaps(ex,taps,bpm,difficulty='easy',calibration=0){const expected=onsetEvents(ex).map(n=>n.tick/TPB*60000/bpm);const window=scoringWindow(ex,bpm,difficulty);const actual=taps.map((t,i)=>({time:t-calibration,index:i})).sort((a,b)=>a.time-b.time);
  // Dynamic programming maximizes matches first, then minimizes total timing error.
  const dp=Array.from({length:expected.length+1},()=>Array.from({length:actual.length+1},()=>({hits:0,cost:0,errors:[],matches:[]})));
  const best=(a,b)=>a.hits>b.hits||a.hits===b.hits&&a.cost<=b.cost?a:b;
  for(let i=1;i<=expected.length;i++)for(let j=1;j<=actual.length;j++){let value=best(dp[i-1][j],dp[i][j-1]);const error=actual[j-1].time-expected[i-1];if(Math.abs(error)<=window){const prev=dp[i-1][j-1];value=best(value,{hits:prev.hits+1,cost:prev.cost+Math.abs(error),errors:[...prev.errors,error],matches:[...prev.matches,{target:i-1,tap:actual[j-1].index,error}]});}dp[i][j]=value;}
  const res=dp[expected.length][actual.length],hits=res.hits;const accuracy=expected.length+actual.length?2*hits/(expected.length+actual.length):0;const avgError=hits?res.cost/hits:null;const bias=hits?res.errors.reduce((a,b)=>a+b,0)/hits:0;const stability=hits>1?Math.sqrt(res.errors.reduce((a,b)=>a+(b-bias)**2,0)/hits):null;
  const timing=hits?Math.max(0,1-avgError/window):0;const steady=hits>1?Math.max(0,1-stability/window):0;const score=hits?Math.round(70*accuracy+20*timing+10*steady):0;
  const matched=new Set(res.matches.map(n=>n.tap));let combo=0,maxCombo=0,lastTarget=-1;
  actual.forEach(t=>{const m=res.matches.find(n=>n.tap===t.index);if(!m){combo=0;return;}combo=m.target===lastTarget+1?combo+1:1;lastTarget=m.target;maxCombo=Math.max(maxCombo,combo);});
  return{score,accuracy,hits,expected:expected.length,tapCount:taps.length,avgError,stability,bias,maxCombo,window,matches:res.matches,misses:expected.length-hits,extras:taps.length-matched.size,perfect:accuracy===1&&hits>1&&avgError<=window*.25&&stability<=window/3};
}
export function aggregate(results){const taps=results.filter(r=>r.kind==='tap');const expected=taps.reduce((s,r)=>s+r.expected,0),tapCount=taps.reduce((s,r)=>s+r.tapCount,0),hits=taps.reduce((s,r)=>s+r.hits,0);const scored=results.length?results.reduce((s,r)=>s+r.score,0)/results.length:0;
 const accuracy=taps.length?(expected+tapCount?2*hits/(expected+tapCount):0):(results.length?results.reduce((s,r)=>s+r.accuracy,0)/results.length:0);
 const avgError=hits?taps.reduce((s,r)=>s+(r.avgError||0)*r.hits,0)/hits:null;
 const stable=taps.filter(r=>r.stability!==null);const stability=stable.length?stable.reduce((s,r)=>s+r.stability,0)/stable.length:null;
 let stars=scored>=90&&accuracy>=.95&&taps.every(r=>r.avgError!==null&&r.avgError<=r.window/2&&(r.expected===1||r.stability!==null&&r.stability<=r.window/3))?3:scored>=78&&accuracy>=.8?2:scored>=60&&accuracy>=.6?1:0;
 if(!taps.length)stars=scored>=95?3:scored>=80?2:scored>=60?1:0;
 return{score:Math.round(scored),accuracy,avgError,stability,maxCombo:Math.max(0,...results.map(r=>r.maxCombo||0)),stars,perfect:results.some(r=>r.perfect)};
}
export function lessonModes(id){return['follow',id>=15?'relay':'follow','read','read','listen','match'];}
export function noteLabel(ex){return ex.bars.map(b=>`${b.pickup?'弱起，':''}${b.meter}/4拍：${b.notes.map(n=>n.name+(n.continuation?'（延音，不再敲击）':'')).join('、')}`).join('；');}
export function notation(ex,{id='',compact=false}={}){const h=compact?132:150;const y=compact?64:67;let x=50;let globalTick=0;let content='';let lastMeter=0;let prevTie=null;
 ex.bars.forEach((bar,bi)=>{const units=bar.notes.length;const width=Math.max(bar.ticks*5.1,units*29+22,100);let localX=x+26;let tick=0;let points=[];
 if(bar.meter!==lastMeter){content+=`<text x="${x-13}" y="${y-2}" class="meter">${bar.meter}</text><text x="${x-13}" y="${y+17}" class="meter">4</text>`;lastMeter=bar.meter;}
 content+=`<line x1="${x-20}" y1="${y}" x2="${x+width}" y2="${y}" class="staff"/>`;
 if(bar.pickup)content+=`<text x="${localX}" y="${h-8}" class="guide">弱起 · 从第 ${bar.meter} 拍进</text>`;
 bar.notes.forEach((n,ni)=>{const nx=localX+(width-45)*tick/bar.ticks;const gid=`${id}-${bi}-${ni}`;let shape='';
 if(n.rest){if(n.type==='rq')shape=`<path d="M${nx+1} ${y-20}l-5 9 8 9-8 6 5 10-10-6 4-9-6-7z" fill="currentColor"/>`;else if(n.type==='rh')shape=`<rect x="${nx-7}" y="${y-7}" width="15" height="6" fill="currentColor"/>`;else shape=`<circle cx="${nx-1}" cy="${y-11}" r="4" fill="currentColor"/><path d="M${nx+5} ${y-15}l-10 34" fill="none" stroke="currentColor" stroke-width="2.5"/>${n.type==='rs'?`<circle cx="${nx-4}" cy="${y-3}" r="4" fill="currentColor"/>`:''}`;}
 else {const open=['h','w','dh'].includes(n.type);shape=`<ellipse cx="${nx}" cy="${y}" rx="${n.type==='w'?9:7}" ry="5" transform="rotate(-18 ${nx} ${y})" fill="${open?'var(--paper)':'currentColor'}" stroke="currentColor" stroke-width="2"/>`;if(n.type!=='w')shape+=`<path d="M${nx+6} ${y}v-32" stroke="currentColor" stroke-width="2"/>`;if(['dq','dh','de'].includes(n.type))shape+=`<circle cx="${nx+13}" cy="${y-3}" r="2.4" fill="currentColor"/>`;}
 const short=['e','s','de','t'].includes(n.type);points.push({nx,n,tick,short,ni});
 if(n.continuation&&prevTie!==null)shape+=`<path d="M${prevTie} ${y+12}Q${(prevTie+nx)/2} ${y+29} ${nx} ${y+12}" fill="none" stroke="currentColor" stroke-width="1.7"/>`;
 prevTie=n.tieStart?nx:null;
 content+=`<g class="note" id="${gid}" data-tick="${globalTick+tick}">${shape}</g>`;tick+=n.ticks;
 });
 // Beam short notes within each beat; display a bracket for each three-note tuplet.
 let pi=0;while(pi<points.length){const p=points[pi];if(!p.short){pi++;continue;}let end=pi+1;while(end<points.length&&points[end].short&&Math.floor(points[end].tick/12)===Math.floor(p.tick/12))end++;const group=points.slice(pi,end);
 if(group.length>1){content+=`<path d="M${p.nx+6} ${y-32}H${group.at(-1).nx+6}" stroke="currentColor" stroke-width="4"/>`;group.forEach((g,k)=>{if(g.n.type==='s'){const next=group[k+1],prev=group[k-1];const x2=next?.n.type==='s'?next.nx+6:prev?.n.type==='s'?g.nx+6:g.nx+16;const x1=next?.n.type==='s'?g.nx+6:prev?.n.type==='s'?prev.nx+6:g.nx+6;content+=`<path d="M${x1} ${y-25}H${x2}" stroke="currentColor" stroke-width="3"/>`;}});}else{content+=`<path d="M${p.nx+6} ${y-32}q15 6 7 19" fill="none" stroke="currentColor" stroke-width="2.5"/>`;if(p.n.type==='s')content+=`<path d="M${p.nx+6} ${y-25}q15 6 7 19" fill="none" stroke="currentColor" stroke-width="2.5"/>`;}
 if(group.every(g=>g.n.type==='t')&&group.length===3)content+=`<path d="M${p.nx+2} ${y-43}v-5H${group.at(-1).nx+10}v5" fill="none" stroke="currentColor"/><text x="${(p.nx+group.at(-1).nx)/2+6}" y="${y-51}" class="tuplet">3</text>`;
 pi=end;}
 if(!compact&&!bar.pickup){for(let b=0;b<bar.ticks/12;b++)content+=`<circle cx="${localX+(width-45)*b*12/bar.ticks}" cy="${h-27}" r="2.2" fill="${b===0?'#327766':'#d5dbd0'}"/>`;}
 content+=`<line x1="${x+width}" y1="${y-19}" x2="${x+width}" y2="${y+19}" class="staff"/>`;if(bi===ex.bars.length-1)content+=`<line x1="${x+width+4}" y1="${y-19}" x2="${x+width+4}" y2="${y+19}" stroke="currentColor" stroke-width="3"/>`;
 x+=width+24;globalTick+=bar.ticks;
 });
 return `<svg class="score-svg ${compact?'compact':''}" viewBox="0 0 ${x+5} ${h}" role="img" aria-label="${noteLabel(ex)}" xmlns="http://www.w3.org/2000/svg"><title>${noteLabel(ex)}</title>${content}</svg>`;
}
