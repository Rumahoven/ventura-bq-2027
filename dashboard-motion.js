// Shared motion for the dashboard. Ordinary scrolling stays entirely native.
const dashboardUI = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.getElementById('main');
  const springs = new Map();
  let nextId = 0;
  let stopReturn;

  // If a collapse removes the bottom of the document, keep the tapped row in
  // place. Reclaim this space when the user has actually stopped scrolling.
  function reserve(y = window.scrollY) {
    if (y <= 0) return;
    const height = Math.ceil(y + document.documentElement.clientHeight - main.offsetTop) + 'px';
    if (main.style.minHeight !== height) main.style.minHeight = height;
  }
  function release() {
    if (!main.style.minHeight || springs.size) return;
    const panel = main.querySelector('[data-panel]:not([hidden])');
    const bottom = panel.getBoundingClientRect().bottom + parseFloat(getComputedStyle(main).paddingBottom);
    if (scrollY <= 0 || bottom >= document.documentElement.clientHeight) main.style.minHeight = '';
    else reserve();
  }
  if ('onscrollend' in document) document.addEventListener('scrollend',release);
  else {
    let idle;
    document.addEventListener('scroll',()=>{
      if (!main.style.minHeight || springs.size) return;
      clearTimeout(idle);
      idle = setTimeout(release,180);
    },{passive:true});
  }
  function toTop() {
    const y = scrollY;
    if (y <= 0 || stopReturn) return;
    if (reduced.matches || y < 4) return window.scrollTo({top:0,behavior:'instant'});
    // A native smooth scroll may deliver a final offset after the next tab
    // takes over. Only run this short glide on explicit re-selection, and
    // hand control back on the first sign of user input.
    const duration = Math.min(690,315+6*Math.sqrt(y));
    const inputs = new AbortController();
    const start = performance.now();
    let frame;
    stopReturn = () => {
      cancelAnimationFrame(frame);
      inputs.abort();
      stopReturn = null;
    };
    for (const type of ['pointerdown','touchstart','wheel','keydown','pagehide']) {
      window.addEventListener(type,stopReturn,{passive:true,capture:true,signal:inputs.signal});
    }
    function glide(now) {
      const t = Math.max(0,Math.min(1,(now-start)/duration));
      const remaining=(1-t)**4*(1+4*t);
      window.scrollTo({top:y*remaining,behavior:'instant'});
      if (t < 1) frame=requestAnimationFrame(glide);
      else { stopReturn(); release(); }
    }
    frame=requestAnimationFrame(glide);
  }
  // WebKit can clamp scrollY while replacing a chart near the end of the
  // page, even if the final content is just as tall. Hold the page through
  // the complete update and measure the new layout before releasing it.
  function preserve(update) {
    const y = window.scrollY;
    reserve(y);
    update();
    if (y > 0 && Math.abs(window.scrollY-y) > .5) window.scrollTo({top:y,behavior:'instant'});
    release();
  }

  // The inner wrapper keeps its natural height. Only the outer height
  // animates, so glass, borders, grid tracks and following rows never need
  // separate transforms or a handoff back to normal layout.
  function wrap(button, content) {
    if (button.nextElementSibling?.classList.contains('fold-clip')) return button.nextElementSibling;
    const clip = document.createElement('div');
    clip.className = 'fold-clip';
    clip.id = 'fold-' + (++nextId);
    button.setAttribute('aria-controls',clip.id);
    const inner = document.createElement('div');
    inner.className = 'fold-content';
    if (content) inner.append(content);
    else while (button.nextSibling) inner.append(button.nextSibling);
    clip.append(inner);
    button.after(clip);
    return clip;
  }

  // All disclosures use one clock. Retargeting preserves the displayed
  // position and velocity. The frame loop writes styles without measuring.
  let springFrame, lastFrame;
  function paintSpring(job) {
    if (job.sheet) return job.paint(job.value/job.height);
    job.clip.style.height = job.value + 'px';
    const fraction = job.height ? Math.min(1,job.value/job.height) : 0;
    if (job.caret) job.caret.style.transform = 'rotate('+180*fraction+'deg)';
    else job.button.style.setProperty('--fold-arrow',
      'translateY('+(4*fraction-2)+'px) rotate('+(45+180*fraction)+'deg)');
  }
  function settleSprings() {
    cancelAnimationFrame(springFrame);
    springFrame = lastFrame = undefined;
    const settling=Array.from(springs.values());
    springs.clear();
    for (const job of settling) {
      if (job.sheet) {job.finish(); continue;}
      const {button,clip,caret,open,visible}=job;
      visible(open);
      clip.style.height = '';
      clip.inert = false;
      clip.classList.remove('moving');
      if (caret) caret.style.transform = '';
      else button.style.removeProperty('--fold-arrow');
    }
    release();
  }
  function advance(now) {
    // Limit time skipped by a stalled frame, so a busy browser can't jump
    // straight to the end. Solve the critically damped spring analytically.
    const dt=Math.min(48,Math.max(0,now-lastFrame));
    lastFrame=now;
    const k=.019, decay=Math.exp(-k*dt);
    let resting=true;
    for (const job of springs.values()) {
      const x=job.value-job.target, b=job.speed+k*x;
      const raw=job.target+(x+b*dt)*decay;
      job.value=Math.max(0,Math.min(job.height,raw));
      job.speed=raw===job.value ? (job.speed-k*b*dt)*decay : 0;
      paintSpring(job);
      if (Math.abs(job.value-job.target)>.15 || Math.abs(job.speed)>.003) resting=false;
    }
    if (resting) settleSprings();
    else springFrame=requestAnimationFrame(advance);
  }
  function fold(button,content) {
    const previous=springs.get(button);
    const details=content ? null : button.parentElement;
    const open=previous ? !previous.open : details ? !details.open : content.hidden;
    reserve();
    const clip=wrap(button,content);
    const visible=show=>{
      if (details) details.open=show;
      else content.hidden=!show;
    };
    if (!open && clip.contains(document.activeElement)) button.focus({preventScroll:true});
    const value=previous?.value ?? (open ? 0 : clip.getBoundingClientRect().height);
    const caret=button.querySelector('.wk-caret');
    button.setAttribute('aria-expanded',String(open));
    if (button.hasAttribute('data-wk-toggle')) button.closest('.wk-card').classList.toggle('open',open);
    springs.set(button,{button,clip,open,visible,caret,value,speed:previous?.speed || 0});
    if (reduced.matches) return settleSprings();

    visible(true);
    clip.inert=!open;
    clip.classList.add('moving');
    // Measure the final layout once per tap, including nested open rows.
    for (const job of springs.values()) if (job.clip) job.clip.style.height=job.open?'auto':'0px';
    for (const job of springs.values()) {
      if (!job.clip) continue;
      const natural=job.clip.firstElementChild.getBoundingClientRect().height;
      job.height=Math.max(job.value,natural);
      job.target=job.open?natural:0;
    }
    for (const job of springs.values()) paintSpring(job);
    startClock();
  }
  function startClock() {
    if (springFrame===undefined) {
      lastFrame=performance.now();
      springFrame=requestAnimationFrame(advance);
    }
  }

  // Blend just the panels. The background, header and tab strip stay live.
  // Keep the previous panel at its exact viewport position while the new
  // one takes over the document and restores its own scroll offset.
  const layers = new Map();
  const tabOrder = Array.from(document.querySelectorAll('.seg-btn[data-tab]'),b=>b.dataset.tab);
  const tabTiming = {duration:420,easing:'cubic-bezier(.28,.10,.22,1)',fill:'both'};
  function endBlend(keep) {
    for (const {motion} of layers.values()) motion.cancel();
    layers.clear();
    for (const panel of main.querySelectorAll('.departing')) {
      if (keep?.has(panel)) continue;
      panel.classList.remove('departing');
      panel.style.top = '';
    }
  }
  function changeTab(previous,next,restore,render) {
    stopReturn?.();
    const animate = main.animate && !reduced.matches && !document.hidden;
    const moveFocus = previous.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    const weights = new Map(), offsets = new Map();
    // Use navigation order, since Pulse appears first in the document.
    const direction = Math.sign(tabOrder.indexOf(next.dataset.panel)-tabOrder.indexOf(previous.dataset.panel));
    const distance = Math.min(26,innerWidth*.045);
    if (animate) {
      // A second tap should continue from the mixture already on screen.
      // Start at the fully opaque panel only when no switch is in flight.
      if (!layers.size) weights.set(previous,1);
      for (const [panel,{motion,from,to,x0,x1}] of layers) {
        const progress = motion.effect.getComputedTiming().progress ?? 0;
        const value = from + (to-from)*progress;
        offsets.set(panel,x0+(x1-x0)*progress);
        if (panel !== next && value > .005) weights.set(panel,value);
      }
    } else settleSprings();
    // Measure the live panel before changing layout. Earlier departures
    // already have a fixed top, including on a quick third or fourth tap.
    const top = weights.has(previous) ? previous.getBoundingClientRect().top+'px' : '';
    if (restore) reserve(restore);
    else main.style.minHeight = '';
    if (layers.size) endBlend(weights);
    previous.inert = true;
    previous.hidden = true;
    next.hidden = false;
    next.inert = false;
    if (top) {
      previous.style.top = top;
      previous.classList.add('departing');
    }
    try {
      render();
      if (moveFocus) {
        const title = next.querySelector('h1');
        if (title) {
          title.tabIndex = -1;
          title.focus({preventScroll:true});
        }
      }
      if (!weights.size) return;
      let remaining = 1;
      for (const value of weights.values()) remaining -= value;
      weights.set(next,Math.max(0,remaining));
      // One timeline for the fade and horizontal drift. Preserve both
      // coordinates on interruption instead of restarting from a tab edge.
      const frame=(opacity,x)=>({opacity,transform:'translate3d('+x+'px,0,0)'});
      for (const [panel,from] of weights) {
        const to = panel === next ? 1 : 0;
        const x0=offsets.get(panel) ?? (to ? direction*distance : 0);
        const x1=to ? 0 : -direction*distance*.72;
        const motion=panel.animate([frame(from,x0),frame(to,x1)],tabTiming);
        layers.set(panel,{motion,from,to,x0,x1});
      }
      // WebKit can queue finish events behind more input. Use the finished
      // promise and guard against a cancellation from an earlier selection.
      const final = layers.get(next).motion;
      const settle = ()=>{
        if (layers.get(next)?.motion === final) endBlend();
      };
      final.finished.then(settle,settle);
    } catch (error) {
      endBlend();
      throw error;
    }
  }
  reduced.addEventListener('change',()=>{
    settleSprings();
    if (layers.size) endBlend();
  });
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && layers.size) endBlend();
    if (document.hidden && springs.size) settleSprings();
  });
  // Let keyboard navigation reach a newly opened descendant immediately.
  main.addEventListener('focusin',e=>{
    if (!e.target.matches(':focus-visible')) return;
    for (const job of springs.values()) if (job.clip?.contains(e.target)) return settleSprings();
  });
  // A vertical swipe must not select a data point, move focus or rewrite
  // the chart. Let touch/pencil taps and deliberate sideways inspection
  // share the same readout as desktop hover.
  function inspect(element, read) {
    let start;
    element.addEventListener('pointerdown', e => {
      if (!e.isPrimary) { start = null; return; }
      if (e.pointerType === 'mouse') return read(e);
      start = {id:e.pointerId,x:e.clientX,y:e.clientY,drag:false};
    });
    element.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') return read(e);
      if (start?.id !== e.pointerId) return;
      if (!start.drag) {
        const dx = Math.abs(e.clientX-start.x), dy = Math.abs(e.clientY-start.y);
        if (dy > 6 && dy >= dx) { start = null; return; }
        if (dx < 8) return;
        start.drag = true;
      }
      read(e,true);
    });
    element.addEventListener('pointerup', e => {
      if (start?.id === e.pointerId) read(e,start.drag);
      start = null;
    });
    element.addEventListener('pointercancel', () => { start = null; });
  }

  // Narrow bars and dots can be inspected with one deliberate drag. Keep
  // native click/keyboard activation, ignoring a drag's trailing click.
  function series(plot, select) {
    const buttons=Array.from(plot.querySelectorAll('button'));
    let dragged=false, bounds;
    plot.addEventListener('pointerdown',()=>{dragged=false;bounds=null;});
    inspect(plot,(e,drag)=>{
      if (!drag && e.pointerType!=='mouse') return;
      dragged=!!drag;
      const box=drag ? (bounds ??= plot.getBoundingClientRect()) : plot.getBoundingClientRect();
      const i=Math.floor((e.clientX-box.left)*buttons.length/box.width);
      select(Math.max(0,Math.min(i,buttons.length-1)));
    });
    // One set of input handlers per plot, independent of history length.
    const index = e=>buttons.indexOf(e.target.closest('button'));
    plot.addEventListener('focusin',e=>{
      const i=index(e);
      if (i>=0 && (!dragged || buttons[i].matches(':focus-visible'))) select(i);
    });
    plot.addEventListener('click',e=>{
      const i=index(e);
      if (i>=0 && (!dragged || !e.detail)) select(i);
    });
    plot.addEventListener('keydown',e=>{
      const i=index(e);
      if (i<0) return;
      const target={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:buttons.length-1}[e.key];
      if (target===undefined) return;
      e.preventDefault();
      dragged=false;
      buttons[target]?.focus({preventScroll:true});
    });
    return buttons;
  }

  // A native range can emit input as soon as a finger touches the track.
  // Wait for intent before changing the projection. Keep pointer, keyboard
  // and assistive input native, coalescing previews to one per paint.
  function range(slider, update) {
    let touch, frame, preview;
    const commit=(save=true)=>{
      cancelAnimationFrame(frame);
      frame=0;
      // A drag can return to its starting value just before a paint. Clear
      // the pending preview even when the browser skips the change event.
      if (save || (preview!=null && preview!==slider.value)) update(Number(slider.value),save);
      preview=null;
    };
    slider.addEventListener('pointerdown',e=>{
      if (e.pointerType==='mouse' || !e.isPrimary) return;
      touch={id:e.pointerId,x:e.clientX,y:e.clientY,initial:slider.value};
    });
    slider.addEventListener('pointermove',e=>{
      if (touch?.id!==e.pointerId || touch.drag || touch.vertical) return;
      const dx=Math.abs(e.clientX-touch.x),dy=Math.abs(e.clientY-touch.y);
      if (dy>5 && dy>=dx) touch.vertical=true;
      else if (dx>8) touch.drag=true;
    });
    slider.addEventListener('input',()=>{
      if (touch && !touch.drag) {
        touch.candidate=slider.value;
        slider.value=touch.initial;
        return;
      }
      if (!frame) frame=requestAnimationFrame(()=>{
        frame=0;
        preview=slider.value;
        update(Number(preview),false);
      });
    });
    function end(e) {
      if (touch?.id!==e.pointerId) return;
      if (e.type==='pointercancel' || touch.vertical) {
        slider.value=touch.initial;
      } else if (!touch.drag && touch.candidate) slider.value=touch.candidate;
      const changed=slider.value!==touch.initial;
      touch=null;
      commit(changed);
    }
    slider.addEventListener('pointerup',end);
    slider.addEventListener('pointercancel',end);
    slider.addEventListener('change',()=>{if (!touch) commit();});
  }

  function sheet(dialog) {
    let y, opener, closing = false;
    const body = dialog.querySelector('.px-dialog-body');
    function move(show) {
      const previous=springs.get(dialog);
      const job={sheet:true,height:36,target:show?36:0,value:previous?.value??(show?0:36),speed:previous?.speed||0,
        paint(p) {
          dialog.style.transform='translate3d(0,'+(1-p)*36+'px,0) scale('+(1-(1-p)*.02)+')';
          dialog.style.opacity=p;
          dialog.style.setProperty('--shade',p);
        },
        finish() {
          if (!show) dismiss();
          dialog.style.transform='';
          dialog.style.opacity='';
          dialog.style.removeProperty('--shade');
        }
      };
      springs.set(dialog,job);
      job.paint(job.value/job.height);
      startClock();
    }
    function dismiss() {
      closing = false;
      dialog.close();
      opener?.focus({preventScroll:true});
      if (Math.abs(scrollY-y) > .5) window.scrollTo({top:y,behavior:'instant'});
    }
    function close() {
      if (!dialog.open || closing) return;
      if (reduced.matches) return dismiss();
      closing = true;
      move(false);
    }
    dialog.querySelector('.px-close').onclick = close;
    dialog.oncancel = e => { e.preventDefault(); close(); };
    dialog.onclick = e => {
      if (e.target !== dialog) return;
      const b = dialog.getBoundingClientRect();
      if (e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom) close();
    };
    return source => {
      y = window.scrollY;
      opener = source;
      source?.focus({preventScroll:true});
      dialog.showModal();
      body.scrollTop = 0;
      body.tabIndex = body.scrollHeight>body.clientHeight ? 0 : -1;
      if (!reduced.matches) move(true);
    };
  }

  return {fold,changeTab,toTop,preserve,reserve,release,inspect,series,range,sheet};
})();
