const screens = [...document.querySelectorAll(".screen")];
const progress = document.getElementById("progressFill");
let current = 0;
function showScreen(index){
  current = index;
  screens.forEach((screen,i)=>screen.classList.toggle("active",i===index));
  progress.style.width = `${(index+1)*25}%`;
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-next]").forEach(button=>button.addEventListener("click",()=>showScreen(Math.min(current+1,3))));
document.getElementById("restart").addEventListener("click",()=>showScreen(0));

function celebrate(){
  const layer=document.getElementById("confetti");
  const colors=["#f5d88d","#d9c9ff","#f5bfd9","#ffffff","#a9e2d0"];
  for(let i=0;i<95;i++){
    const bit=document.createElement("i");
    bit.className="confetto";
    bit.style.left=Math.random()*100+"%";
    bit.style.background=colors[i%colors.length];
    bit.style.setProperty("--dur",(2.2+Math.random()*2.5)+"s");
    bit.style.setProperty("--drift",((Math.random()-.5)*260)+"px");
    bit.style.setProperty("--rot",(Math.random()*360)+"deg");
    bit.style.animationDelay=(Math.random()*.5)+"s";
    layer.appendChild(bit);
    setTimeout(()=>bit.remove(),5200);
  }
}
document.getElementById("celebrate").addEventListener("click",celebrate);

// Melodía original sencilla, tipo campanillas/piano, generada localmente.
// El navegador solo la inicia después de que la persona toca el control.
let audioContext=null, musicTimer=null, noteIndex=0, musicOn=false;
const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5];
function playNote(freq){
  if(!audioContext)return;
  const now=audioContext.currentTime;
  const osc=audioContext.createOscillator();
  const gain=audioContext.createGain();
  const filter=audioContext.createBiquadFilter();
  osc.type="sine"; osc.frequency.value=freq;
  filter.type="lowpass"; filter.frequency.value=2600;
  gain.gain.setValueAtTime(0.0001,now);
  gain.gain.exponentialRampToValueAtTime(0.11,now+0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001,now+0.72);
  osc.connect(filter);filter.connect(gain);gain.connect(audioContext.destination);
  osc.start(now);osc.stop(now+0.75);
}
function startMusic(){
  if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();
  if(audioContext.state==="suspended")audioContext.resume();
  musicOn=true;
  playNote(melody[noteIndex++%melody.length]);
  musicTimer=setInterval(()=>playNote(melody[noteIndex++%melody.length]),520);
  document.getElementById("musicToggle").setAttribute("aria-pressed","true");
  document.getElementById("musicLabel").textContent="Melodía activada";
}
function stopMusic(){
  clearInterval(musicTimer);musicTimer=null;musicOn=false;
  document.getElementById("musicToggle").setAttribute("aria-pressed","false");
  document.getElementById("musicLabel").textContent="Activar melodía";
}
document.getElementById("musicToggle").addEventListener("click",()=>musicOn?stopMusic():startMusic());
