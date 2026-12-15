import {TPB,onsetEvents,totalTicks} from './engine.js';
export class SoundEngine {
 constructor(){this.ctx=null;this.nodes=new Set();this.volume=.65;this.timers=new Set();this.mic=null;this.recording=null;this.loopTimer=null;this.mediaUnlock=null;}
 setSessionType(type){try{if(navigator.audioSession)navigator.audioSession.type=type;}catch{}}
 prepareMobileOutput(){
  const mobile=/iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1;
  if(!mobile)return;
  if(!this.mediaUnlock){
   // A media element opens the phone's media audio route alongside Web Audio.
   // Keep its silent PCM loop separate from scheduled notes and scoring.
   const samples=8000,bytes=new Uint8Array(44+samples),view=new DataView(bytes.buffer);
   const label=(offset,s)=>{for(let i=0;i<s.length;i++)bytes[offset+i]=s.charCodeAt(i);};
   label(0,'RIFF');view.setUint32(4,36+samples,true);label(8,'WAVE');label(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,8000,true);view.setUint32(28,8000,true);view.setUint16(32,1,true);view.setUint16(34,8,true);label(36,'data');view.setUint32(40,samples,true);bytes.fill(128,44);
   const media=document.createElement('audio');media.src='data:audio/wav;base64,'+btoa(String.fromCharCode(...bytes));media.loop=true;media.preload='auto';media.setAttribute('playsinline','');media.setAttribute('webkit-playsinline','');media.setAttribute('aria-hidden','true');media.style.display='none';document.body.appendChild(media);this.mediaUnlock=media;
  }
  if(this.mediaUnlock.paused){try{const play=this.mediaUnlock.play();play?.catch(()=>{});}catch{}}
 }
 pauseMobileOutput(){this.mediaUnlock?.pause();}
 async ready(){
  this.setSessionType(this.mic?'play-and-record':'playback');
  if(!this.ctx||this.ctx.state==='closed'){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error('这个浏览器还不能播放节奏，请使用新版 Safari、Chrome 或 Edge。');this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=this.volume;this.master.connect(this.ctx.destination);const count=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,count,this.ctx.sampleRate);const data=this.noise.getChannelData(0);for(let i=0;i<count;i++)data[i]=Math.random()*2-1;}
  // These calls must happen inside the original tap, before the first await.
  this.prepareMobileOutput();
  const pending=this.ctx.state==='running'?Promise.resolve():this.ctx.resume();
  const primer=this.ctx.createBufferSource();primer.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate);primer.connect(this.ctx.destination);primer.onended=()=>primer.disconnect();primer.start(0);
  let timer;try{await Promise.race([pending,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('声音还没开启，请点右上角“开启声音”再试一次；微信里仍无声，可从菜单选择在浏览器打开。')),3500);})]);if(this.ctx.state!=='running')throw new Error('声音被手机暂停了，请点“开启声音”再试一次。');return this.ctx;}finally{clearTimeout(timer);}
 }
 setVolume(v){this.volume=v;if(this.master)this.master.gain.setTargetAtTime(v,this.ctx.currentTime,.025);}
 oscillator(time,freq,endFreq,duration,type='sine',gain=.5){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,time);o.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),time+duration);g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(gain,time+.005);g.gain.exponentialRampToValueAtTime(.0001,time+duration);o.connect(g);g.connect(this.master);o.start(time);o.stop(time+duration+.015);this.nodes.add(o);o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect();};}
 hit(time=this.ctx.currentTime,sound='drum',gain=1){if(!this.ctx)return;time=Math.max(time,this.ctx.currentTime);if(sound==='drum'){this.oscillator(time,155,48,.22,'sine',.85*gain);this.oscillator(time,650,180,.035,'triangle',.17*gain);}else if(sound==='wood'){this.oscillator(time,870,570,.1,'triangle',.5*gain);this.oscillator(time,1250,1150,.045,'sine',.3*gain);}else if(sound==='cat'){this.oscillator(time,620,390,.2,'triangle',.3*gain);this.oscillator(time+.035,890,460,.17,'sine',.13*gain);}else if(sound==='dog'){this.oscillator(time,240,105,.1,'sawtooth',.18*gain);this.oscillator(time+.09,220,100,.09,'triangle',.2*gain);}else{const src=this.ctx.createBufferSource(),g=this.ctx.createGain(),filter=this.ctx.createBiquadFilter();src.buffer=this.noise;filter.type='highpass';filter.frequency.value=950;g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(.65*gain,time+.002);g.gain.exponentialRampToValueAtTime(.0001,time+.12);src.connect(filter);filter.connect(g);g.connect(this.master);src.start(time);src.stop(time+.13);this.nodes.add(src);src.onended=()=>{this.nodes.delete(src);src.disconnect();filter.disconnect();g.disconnect();};}}
 click(time,strong=false){this.oscillator(time,strong?1250:900,strong?1250:900,.038,'sine',strong?.2:.105);}
 success(){if(!this.ctx)return;[523.25,659.25,783.99].forEach((f,i)=>this.oscillator(this.ctx.currentTime+.02+i*.1,f,f,.2,'sine',.18));}
 pattern(ex,start,bpm,sound){const beat=60/bpm;onsetEvents(ex).forEach(n=>this.hit(start+n.tick/TPB*beat,sound));return start+totalTicks(ex)/TPB*beat;}
 beats(ex,start,bpm){const beat=60/bpm;let offset=0;ex.bars.forEach(b=>{for(let t=0;t<b.ticks;t+=12)this.click(start+(offset+t)/12*beat,t===0&&!b.pickup);offset+=b.ticks;});}
 stop(){this.nodes.forEach(n=>{try{n.stop();}catch{}});this.nodes.clear();this.timers.forEach(t=>clearTimeout(t));this.timers.clear();}
 async micReady(){if(this.mic)return this.mic;if(!navigator.mediaDevices?.getUserMedia)throw new Error('麦克风需要在 localhost 或 HTTPS 中打开，也可以使用点击敲鼓。');this.setSessionType('play-and-record');const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const source=this.ctx.createMediaStreamSource(stream),analyser=this.ctx.createAnalyser();analyser.fftSize=512;source.connect(analyser);this.mic={stream,source,analyser,data:new Float32Array(analyser.fftSize)};return this.mic;}
 startRecording(){if(!this.mic||!window.MediaRecorder)throw new Error('当前浏览器不支持真实录音，可以使用演奏回放。');const chunks=[];const recorder=new MediaRecorder(this.mic.stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};this.recording={recorder,chunks};recorder.start();}
 stopRecording(){if(!this.recording)return Promise.resolve(null);const {recorder,chunks}=this.recording;this.recording=null;return new Promise(resolve=>{recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType||'audio/webm'}));if(recorder.state!=='inactive')recorder.stop();else resolve(null);});}
 async releaseMic(){await this.stopRecording();if(this.mic){this.mic.stream.getTracks().forEach(t=>t.stop());this.mic.source.disconnect();this.mic=null;}this.setSessionType('playback');}
 startAmbient(scene=0){if(this.loopTimer)return;const loop=()=>{if(this.ctx?.state==='running'){const bases=[[261.63,329.63,392],[293.66,369.99,440],[349.23,440,523.25]][scene];bases.forEach((f,i)=>this.oscillator(this.ctx.currentTime+i*.22,f,f,1.8,'sine',.035));}};loop();this.loopTimer=setInterval(loop,2400);}
 stopAmbient(){clearInterval(this.loopTimer);this.loopTimer=null;}
}
