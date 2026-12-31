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
  // A poster costs no decoder or video download while the visitor shops.
  const editions = {
    en:['Play films','View chapter','Original','Campaign','Close','Pause film','Replay film','Play film'],
    de:['Filme ansehen','Zum Kapitel','Original','Kampagne','Schließen','Film pausieren','Film wiederholen','Film abspielen'],
    fr:['Voir les films','Voir le chapitre','Original','Campagne','Fermer','Mettre en pause','Revoir le film','Lire le film'],
    it:['Guarda i film','Vedi il capitolo','Originale','Campagna','Chiudi','Pausa film','Rivedi il film','Guarda il film']
  };
  function filmArrow(screen, swap) {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = 'ev-swap';
    arrow.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
    arrow.onclick = swap;
    screen.append(arrow);
    return original => {
      const msg = editions[document.documentElement.lang.slice(0,2)] || editions.en;
      arrow.dataset.side = original ? 'right' : 'left';
      arrow.title = original ? msg[3]+' 2027' : msg[2];
      arrow.setAttribute('aria-label', arrow.title);
    };
  }

  // Decode the hovered time independently. Keep only the most recent request while seeking.
  function filmTimeline(screen, video, resume) {
    const track = screen.querySelector('.ev-progress,.ev-timeline');
    track.className = 'ev-seek';
    track.removeAttribute('aria-hidden');
    track.innerHTML = '<input type="range" min="0" max="1" step="0.001" value="0" disabled>'+
      '<span class="ev-peek" aria-hidden="true" hidden><canvas></canvas><span></span></span>';
    const input = track.querySelector('input'), bubble = track.querySelector('.ev-peek');
    const canvas = bubble.firstChild, stamp = bubble.lastChild;
    const clock = t => Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
    const duration = () => Number.isFinite(video.duration) ? video.duration : 0;
    const time = ratio => Math.max(0,Math.min(duration()-.001,ratio*duration()));
    let sample, target=0, dragging=false, timer;
    function progress() {
      const length = duration();
      input.disabled = !length;
      if (!dragging) input.value = length ? video.currentTime/length : 0;
      track.style.setProperty('--at', (+input.value*100)+'%');
      input.setAttribute('aria-valuetext',clock(+input.value*length)+' / '+clock(length));
    }
    function release() {
      clearTimeout(timer);
      if (!sample) return;
      sample.onloadedmetadata=sample.onseeked=sample.onloadeddata=null;
      sample.removeAttribute('src');
      sample.load();
      sample=null;
    }
    function hide() {
      bubble.hidden=true;
      dragging=false;
      clearTimeout(timer);
      timer=setTimeout(release,3500);
    }
    function reset() {
      hide();release();
      input.disabled=true;
      track.style.setProperty('--at','0%');
      canvas.hidden=true;
    }
    function draw() {
      if (!sample || !sample.readyState || sample.seeking || bubble.hidden) return;
      if (Math.abs(sample.currentTime-target)>.001) {
        sample.currentTime=target;
        return;
      }
      if (sample.readyState<2) return;
      canvas.getContext('2d').drawImage(sample,0,0,canvas.width,canvas.height);
      canvas.hidden=false;
    }
    function preview(ratio) {
      if (input.disabled) return;
      clearTimeout(timer);
      target=time(ratio);
      stamp.textContent=clock(target);
      bubble.style.setProperty('--where',100*ratio+'%');
      bubble.hidden=false;
      if (!sample) {
        canvas.hidden=true;
        const wide=video.videoWidth>=video.videoHeight;
        canvas.width=wide?320:144;
        canvas.height=wide?180:256;
        bubble.classList.toggle('ev-vertical',!wide);
        sample=document.createElement('video');
        sample.muted=sample.playsInline=true;
        sample.onloadedmetadata=sample.onloadeddata=sample.onseeked=draw;
        sample.src=video.currentSrc;
      }
      draw();
    }
    function pointer(e) {
      const rect=input.getBoundingClientRect();
      preview(Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)));
    }
    function commit(){
      if (input.disabled) return;
      video.currentTime=time(+input.value);
      progress();resume();
    }
    input.onpointerdown=e=>{dragging=true;input.setPointerCapture(e.pointerId);pointer(e)};
    input.onpointermove=pointer;
    input.onpointerleave=()=>{if(!dragging)hide()};
    input.onpointercancel=input.onblur=hide;
    input.onpointerup=e=>{
      dragging=false;
      commit();
      if(e.pointerType!=='mouse'||!input.matches(':hover'))hide();
    };
    input.oninput=()=>{
      preview(+input.value);
      if(!dragging)commit();
      else progress();
    };
    input.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      input.value=+input.value+(['ArrowRight','ArrowUp'].includes(e.key)?1:-1)/duration();
      preview(+input.value);commit();
    };
    video.addEventListener('emptied',reset);
    video.addEventListener('loadedmetadata',()=>{
      const labels={en:'Seek',de:'Filmposition',fr:'Position de lecture',it:'Posizione di riproduzione'};
      input.setAttribute('aria-label',labels[document.documentElement.lang.slice(0,2)]||labels.en);
      progress();
    });
    video.addEventListener('timeupdate',progress);
    return reset;
  }

  function openFilms(button,key,msg) {
    if (modalPlayer) return;
    const dialog=document.createElement('dialog');
    dialog.className='ev-dialog ev-screening';
    dialog.setAttribute('aria-label',button.dataset.title);
    dialog.innerHTML=`
      <div class="ev-reel">
        <header><span></span><button type="button" class="ev-close">×</button></header>
        <div class="ev-stage"><video muted playsinline disablepictureinpicture disableremoteplayback></video>
          <button type="button" class="ev-toggle"><span></span></button>
          <a class="ev-signup" href="/newsletter" hidden></a><div class="ev-progress"></div>
        </div>
        <footer><button type="button"></button><button type="button"></button></footer>
      </div>`;
    const video=dialog.querySelector('video'), toggle=dialog.querySelector('.ev-toggle');
    const notify=dialog.querySelector('.ev-signup');
    notify.setAttribute('aria-label',copy()[5]);
    notify.onclick=e=>{
      const trigger=document.querySelector('.collection-preorder-trigger[data-preorder-trigger]');
      dialog.close();
      if(trigger){ e.preventDefault();trigger.click() }
    };
    const exit=dialog.querySelector('.ev-close'), controls=dialog.querySelectorAll('footer button');
    const vertical=matchMedia('(orientation:portrait)');
    let index=0,edition='',sequence=0;
    dialog.querySelector('header span').textContent=button.dataset.title;
    exit.setAttribute('aria-label',msg[4]);
    controls[0].textContent='01  /  '+msg[2];
    controls[1].textContent='02  /  '+msg[3]+' 2027';
    modalPlayer=dialog;
    document.body.append(dialog);
    document.documentElement.classList.add('ev-open');
    dialog.showModal();
    exit.focus({preventScroll:true});
    function render() {
      if(video.paused)notify.hidden=true;
      const label=video.error?copy()[7]:video.ended?msg[6]:video.paused?msg[7]:msg[5];
      toggle.setAttribute('aria-label',label);
      toggle.firstElementChild.textContent=label;
      dialog.classList.toggle('ev-running',!video.paused&&!video.ended);
    }
    function playFilm(){
      const ticket=++sequence;
      video.muted=true;
      video.play().catch(()=>{if(ticket===sequence && dialog.open)render()});
    }
    const screen=dialog.querySelector('.ev-stage');
    const direction=filmArrow(screen,()=>select(1-index));
    const resetTimeline=filmTimeline(screen,video,playFilm);
    function select(i,keep=false) {
      resetTimeline();
      direction(i===0);
      const at=keep?video.currentTime:0,run=!keep||!video.paused;
      index=i;notify.hidden=true;
      edition=i===0?'original':vertical.matches?'9x16':'16x9';
      dialog.classList.toggle('ev-tall',edition==='9x16');
      controls.forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)));
      const path='/assets/films/'+key+'-'+edition;
      video.poster=path+'.webp';
      video.src=path+'.mp4';
      video.onloadedmetadata=()=>{if(at)video.currentTime=at};
      if(run)playFilm();
      render();
    }
    function orient(){if(index===1)select(1,true)}
    function visibility(){if(document.hidden)video.pause()}
    controls.forEach((c,i)=>c.onclick=()=>select(i));
    toggle.onclick=()=>{
      if(video.error)select(index);
      else if(video.paused)playFilm();
      else video.pause();
    };
    exit.onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    video.ontimeupdate=()=>{
      notify.hidden=!(index===1 && video.currentTime>=20.81 && video.currentTime<video.duration-.44 && !video.paused);
    };
    video.onplaying=video.onpause=video.onerror=render;
    video.onended=()=>{if(!index && dialog.open && !document.hidden)select(1);else render()};
    vertical.addEventListener('change',orient);
    document.addEventListener('visibilitychange',visibility);
    dialog.onclose=()=>{
      resetTimeline();
      vertical.removeEventListener('change',orient);
      document.removeEventListener('visibilitychange',visibility);
      video.pause();video.removeAttribute('src');video.load();
      document.documentElement.classList.remove('ev-open');
      dialog.remove();modalPlayer=null;button.focus({preventScroll:true});
    };
    select(0);
  }
  const teasers=document.querySelectorAll('.ev-teaser');
  function labelTeasers(){
    const lang=document.documentElement.lang.slice(0,2);
    const msg=editions[lang]||editions.en, prefix=editions[lang]&&lang!=='en'?'/'+lang:'';
    for (const tile of teasers) {
      const button=tile.querySelector('button'), link=tile.querySelector('a');
      button.setAttribute('aria-label',msg[0]+' · '+button.dataset.title);
      button.querySelector('span span').textContent=msg[0];
      link.firstChild.nodeValue=msg[1]+' ';
      link.href=prefix+'/chapters/the-'+tile.dataset.chapterFilm+'/';
      button.onclick=()=>openFilms(button,tile.dataset.chapterFilm,msg);
    }
  }
  if(teasers.length){
    labelTeasers();
    new MutationObserver(labelTeasers).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }

  for (const stage of document.querySelectorAll('.ev-cinema[data-film]')) {
    const find = name => stage.querySelector(name);
    const video = find('video'), play = find('.ev-play'), restart = find('.ev-restart');
    const expand = find('.ev-expand'), jump = find('.ev-signup'), key = stage.dataset.film;
    const screen = find('.ev-screen');
    const original = stage.classList.contains('ev-original');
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
      const next = original?'original':screen.clientWidth < screen.clientHeight?'9x16':'16x9';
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
      jump.hidden=original||!(video.currentTime>=(key==='neant'?34.75:20.81) && video.currentTime<video.duration-.44);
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
    players.push({sync, key, original, screen, show(full) {
      if(full) expand.click();
      else screen.scrollIntoView({block:'center',behavior:manual()?'instant':'smooth'});
      screen.querySelector('.ev-swap').focus({preventScroll:true});
      if(state==='ended') rewind();
      else {human=true;userPaused=false;start()}
    }, leave() {
      const full=!!dialog;
      userPaused=true;
      clearTimeout(timer);
      video.pause();
      close();
      return full;
    }});
    if (key !== 'neant') filmTimeline(screen,video,()=>{
      human=true;userPaused=false;whenReady=0;
      start();
    });
    choose();ui();
  }
  for(const player of players) {
    const other=players.find(p=>p.key===player.key && p.original!==player.original);
    if (!other) continue;
    const direction=filmArrow(player.screen,()=>other.show(player.leave()));
    direction(player.original);
  }
})();
