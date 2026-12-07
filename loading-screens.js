/* Run independently of game downloads, for both startup and account-entry loading. */
(()=>{
 const screen=document.getElementById('boot-screen');if(!screen)return;
 const wallpapers=['/art/loading/clay-home-v3.webp','/art/loading/clay-farm-v3.webp'];
 const layers=[0,1].map((_,index)=>{const image=document.createElement('img');image.className='boot-wallpaper'+(index===0?' is-visible':'');image.alt='';image.setAttribute('aria-hidden','true');screen.prepend(image);return image;});
 layers[0].src=wallpapers[0];
 const decoded=new Map();
 function prepare(src){if(!decoded.has(src)){const image=new Image();image.src=src;decoded.set(src,image.decode().then(()=>true,()=>false));}return decoded.get(src);}
 let current=0,front=0,timer=0,generation=0,approved=false;
 const visible=()=>approved&&!screen.hidden&&!document.hidden;
 function stop(){clearTimeout(timer);timer=0;generation++;}
 function schedule(){if(visible())timer=setTimeout(advance,2500);}
 async function advance(){
  timer=0;const run=generation;
  for(let attempt=1;attempt<wallpapers.length;attempt++){
   const next=(current+attempt)%wallpapers.length;
   if(!await prepare(wallpapers[next]))continue;
   if(run!==generation||!visible())return;
   const back=1-front;layers[back].src=wallpapers[next];
   // Decode the displayed element too, so a cached image never exposes an empty frame.
   try{await layers[back].decode();}catch{continue;}
   if(run!==generation||!visible())return;
   layers[back].classList.add('is-visible');layers[front].classList.remove('is-visible');
   current=next;front=back;break;
  }
  if(run===generation)schedule();
 }
 function sync(){stop();if(visible()){void prepare(wallpapers[(current+1)%wallpapers.length]);schedule();}}
 const observer=new MutationObserver(sync);observer.observe(screen,{attributes:true,attributeFilter:['hidden']});
 window.addEventListener('questland:download-approved',()=>{approved=true;sync();});
 document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',sync);sync();
})();
