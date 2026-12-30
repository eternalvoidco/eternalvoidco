(() => {
  const language = {
    en: ['Play film','Pause film','Replay film','Full screen','Exit full screen','Get notified','The Film','Try again'],
    de: ['Film abspielen','Film pausieren','Film wiederholen','Vollbild','Vollbild verlassen','Benachrichtigen','Der Film','Erneut versuchen'],
    fr: ['Lire le film','Mettre en pause','Revoir le film','Plein écran','Quitter le plein écran','Me prévenir','Le film','Réessayer'],
    it: ['Riproduci film','Pausa','Rivedi il film','Schermo intero','Esci da schermo intero','Avvisami','Il film','Riprova']
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const manual = () => reduce.matches || document.documentElement.classList.contains('reduce-motion') || navigator.connection?.saveData;
  const copy = () => language[document.documentElement.lang.slice(0,2)] || language.en;
  const players = [];
  let modalPlayer;
  for (const stage of document.querySelectorAll('.ev-cinema[data-film]')) {
    const find = name => stage.querySelector(name);
    const video = find('video'), play = find('.ev-play'), restart = find('.ev-restart');
    const expand = find('.ev-expand'), jump = find('.ev-signup'), key = stage.dataset.film;
    const screen = find('.ev-screen');
    const home = stage.classList.contains('ev-shop');
    let after, dialog, ratio, timer, visible = false, auto = !manual(), userPaused = false, human = false;
    let state = 'ready', whenReady = 0, attempt = 0;
    function ui(next=state) {
      stage.dataset.state = state = next;
      const msg = copy(), label = msg[({playing:1,ended:2,failed:7})[state] || 0];
      find('.ev-mark span').textContent = label;
      play.setAttribute('aria-label', label);
      restart.setAttribute('aria-label',msg[2]); restart.title=msg[2];
      expand.setAttribute('aria-label',msg[dialog?4:3]); expand.title=msg[dialog?4:3];
      expand.querySelector('path').setAttribute('d',dialog?'M5 5L19 19M19 5L5 19':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
      jump.setAttribute('aria-label',msg[5]);
      if (key === 'neant') document.getElementById('ev-scent-title').textContent = msg[6];
    }
    function choose(){
      const next = screen.clientWidth < screen.clientHeight?'9x16':'16x9';
      if (ratio===next) return;
      ratio=next;
      video.poster='/assets/films/'+key+'-'+ratio+'.webp';
      if (video.hasAttribute('src')) {
        whenReady=video.currentTime || whenReady;
        load();
        sync();
      }
    }
    function load(){
      attempt++;
      video.muted=true;
      video.src='/assets/films/'+key+'-'+ratio+'.mp4';
      video.load();
    }
    function start(){
      clearTimeout(timer);
      if(!video.hasAttribute('src') || state==='failed') load();
      const request=++attempt;
      video.play().catch(err=>{
        if(attempt!==request || err.name==='AbortError')return;
        userPaused=true;
        ui(video.error?'failed':'paused');
      });
    }
    function rewind(){
      userPaused=false;human=true;whenReady=0;
      video.currentTime=0;
      ui('ready');start();
    }
    function sync(){
      clearTimeout(timer);
      const covered=home && document.body.matches('.void-auth-open,.preorder-open,.mobile-menu-open,.gate-open,.void-region-open');
      const active=!covered && (!modalPlayer || modalPlayer===stage) && (visible || dialog) && !document.hidden;
      if(!active || userPaused || (!auto&&!human)){
        video.pause();
      }else if(state==='ended'){
        if(auto) timer=setTimeout(rewind,2400);
      }else if(video.paused) start();
    }
    function close(){
      if(!dialog)return;
      dialog.close();after.replaceWith(stage);stage.classList.remove('ev-max');
      dialog.remove();dialog=null;modalPlayer=null;document.documentElement.classList.remove('ev-open');
      choose();ui();expand.focus({preventScroll:true});players.forEach(p=>p.sync());
    }
    expand.addEventListener('click',()=>{
      if(dialog){close();return;}
      after=document.createElement('div');after.className=stage.className;after.style.height=stage.offsetHeight+'px';
      stage.before(after);
      modalPlayer=stage;
      dialog=document.createElement('dialog');dialog.className='ev-dialog';
      dialog.setAttribute('aria-label',stage.getAttribute('aria-label'));
      dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
      document.body.append(dialog);dialog.append(stage);
      document.documentElement.classList.add('ev-open');
      stage.classList.add('ev-max');dialog.showModal();
      choose();ui();players.forEach(p=>p.sync());
    });
    play.addEventListener('click',()=>{
      if(state==='ended')return rewind();
      if(video.paused){human=true;userPaused=false;start()}
      else{userPaused=true;video.pause();ui('paused')}
    });
    restart.addEventListener('click',rewind);
    jump.addEventListener('click',e=>{
      userPaused=true;video.pause();close();
      if(home){
        const trigger=document.querySelector('.collection-preorder-trigger[data-preorder-trigger]');
        if(trigger){e.preventDefault();trigger.click()}
      }
    });
    video.addEventListener('loadedmetadata',()=>{if(whenReady>0){video.currentTime=whenReady;whenReady=0}});
    video.addEventListener('playing',()=>ui('playing'));
    video.addEventListener('pause',()=>{if(state==='playing'&&video.paused&&!video.ended)ui('paused')});
    video.addEventListener('timeupdate',()=>{
      stage.style.setProperty('--played',String(video.currentTime/video.duration || 0));
      jump.hidden=!(video.currentTime>=(key==='neant'?34.75:20.81) && video.currentTime<video.duration-.44);
    });
    video.addEventListener('error',()=>{ui('failed');userPaused=true});
    video.addEventListener('ended',()=>{human=false;ui('ended');sync()});
    const io=new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=.56;sync();
    },{threshold:[0,.56,1]});
    io.observe(screen);
    if (home) new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
    new ResizeObserver(choose).observe(screen);
    function prefs(){
      const next=!manual();
      if(auto!==next){auto=next;human=false;sync()}
      ui();
    }
    const observer=new MutationObserver(prefs);
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','class']});
    reduce.addEventListener('change',prefs);
    document.addEventListener('visibilitychange',sync);
    players.push({sync});
    choose();ui();
  }
})();
