// Shared motion for the dashboard. Ordinary scrolling stays entirely native.
const dashboardUI = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.getElementById('main');
  let active, nextId = 0;
  let stopReturn;

  // If a collapse removes the bottom of the document, keep the tapped row in
  // place. Reclaim this space when the user has actually stopped scrolling.
  function reserve(y = window.scrollY) {
    if (y <= 0) return;
    const height = Math.ceil(y + document.documentElement.clientHeight - main.offsetTop) + 'px';
    if (main.style.minHeight !== height) main.style.minHeight = height;
  }
  function release() {
    if (!main.style.minHeight || active) return;
    const panel = main.querySelector('[data-panel]:not([hidden])');
    const bottom = panel.getBoundingClientRect().bottom + parseFloat(getComputedStyle(main).paddingBottom);
    if (scrollY <= 0 || bottom >= document.documentElement.clientHeight) main.style.minHeight = '';
    else reserve();
  }
  if ('onscrollend' in document) document.addEventListener('scrollend',release);
  else {
    let idle;
    document.addEventListener('scroll',()=>{
      if (!main.style.minHeight || active) return;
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

  // Damped oscillator, expressed in pixels and milliseconds. A second tap
  // changes the destination without resetting the current position or speed.
  // Near-critical damping brings a reveal to its boundary without a bounce.
  function spring(from, to, speed, duration, damping = .92) {
    const phase = Math.PI - Math.acos(damping);
    const w = phase / duration;
    const drag = w*damping / Math.sqrt(1-damping*damping);
    const a = from-to, b = (speed + drag*a)/w;
    function at(time) {
      if (time >= duration) return {value:to, speed:0};
      const cos = Math.cos(w*time), sin = Math.sin(w*time);
      const envelope = Math.exp(-drag*time);
      const offset = envelope*(a*cos+b*sin);
      return {value:to+offset, speed:envelope*w*(b*cos-a*sin)-drag*offset};
    }
    // The browser interpolates between the samples at display refresh rate.
    // All moving layers use the same timeline, with no per-frame JS writes.
    const count = Math.ceil(duration/10);
    const samples = Array.from({length:count+1},(_,i)=>at(i*duration/count).value);
    const layers = [];
    const timing = {duration,fill:'both'};
    let fallback;
    return {
      samples,
      move(element, frames) { layers.push(element.animate(frames,timing)); },
      read() { return at(layers[0].currentTime || 0); },
      done(finish) {
        layers[0].onfinish = finish;
        fallback = setTimeout(finish,duration+240);
      },
      cancel() {
        clearTimeout(fallback);
        for (const layer of layers) {
          layer.onfinish = null;
          layer.cancel();
        }
      }
    };
  }

  // The mask slides; the inner layer moves in the opposite direction. Text
  // and charts stay at natural size and the browser lays the panel out once.
  function wrap(button, content) {
    if (button.nextElementSibling?.classList.contains('fold-clip')) return button.nextElementSibling;
    const clip = document.createElement('div');
    clip.className = 'fold-clip';
    clip.id = 'fold-' + (++nextId);
    button.setAttribute('aria-controls',clip.id);
    const mask = document.createElement('div');
    mask.className = 'fold-mask';
    if (!content) {
      content = document.createElement('div');
      content.className = 'fold-content';
      while (button.nextSibling) content.append(button.nextSibling);
    }
    mask.append(content);
    clip.append(mask);
    button.after(clip);
    return clip;
  }

  function fold(button, content) {
    // Sibling rows share a layout. Settle the old branch before measuring a
    // different one. A reversal of the same row inherits its spring instead.
    if (active && active.button !== button) active.finish();
    const previous = active;
    const details = content ? null : button.parentElement;
    const open = previous ? !previous.open : details ? !details.open : content.hidden;
    const start = previous?.motion.read();
    const visible = show => {
      if (details) details.open = show;
      else content.hidden = !show;
    };
    reserve();
    const clip = wrap(button,content);
    if (!open && clip.contains(document.activeElement)) button.focus({preventScroll:true});
    button.setAttribute('aria-expanded',String(open));
    if (button.hasAttribute('data-wk-toggle')) button.closest('.wk-card').classList.toggle('open',open);
    previous?.motion.cancel();
    const card = clip.closest('.wk-card,#px-history');
    const glass = previous?.glass || document.createElement('div');
    function finish() {
      visible(open);
      clip.inert = false;
      clip.classList.remove('moving');
      card?.classList.remove('folding');
      glass.remove();
      active = null;
      release();
    }
    if (reduced.matches || !clip.animate) return finish();

    visible(true);
    const mask = clip.firstElementChild;
    const height = clip.getBoundingClientRect().height;
    const from = start?.value ?? (open ? 0 : height);
    const target = open ? height : 0;
    const travel = Math.abs(target-from);
    if (travel < .5 && Math.abs(start?.speed || 0) < .01) return finish();
    clip.inert = !open;
    clip.classList.add('moving');
    if (card && !previous) {
      glass.className = 'fold-glass';
      glass.setAttribute('aria-hidden','true');
      card.classList.add('folding');
      card.prepend(glass);
    }
    const duration = Math.min(755,(open ? 405 : 350) + 8.4*Math.sqrt(travel));
    const motion = spring(from,target,start?.speed || 0,duration);
    const offsets = motion.samples.map(h=>Math.min(0,Math.max(-height,h-height)));
    const move = offsets.map(y=>({transform:'translate3d(0,'+y+'px,0)'}));
    motion.move(mask,move);
    motion.move(mask.firstElementChild,offsets.map(y=>({transform:'translate3d(0,'+(-y)+'px,0)'})));
    if (card) motion.move(glass,move);
    // Follow the document flow from this row out to its week and the next
    // weeks. Moving them together keeps gaps constant even for tall tables.
    for (let row=clip; !row.hasAttribute('data-panel'); row=row.parentElement) {
      for (let next=row.nextElementSibling; next; next=next.nextElementSibling) {
        if (!next.matches('dialog,script,style,[hidden]')) motion.move(next,move);
      }
    }
    const job = {open,button,clip,glass,motion,finish(){
      if (active !== job) return;
      motion.cancel();
      finish();
    }};
    active = job;
    motion.done(job.finish);
  }
  // Blend just the panels. The background, header and tab strip stay live.
  // Keep the previous panel at its exact viewport position while the new
  // one takes over the document and restores its own scroll offset.
  const layers = new Map();
  const canBlend = CSS.supports('mix-blend-mode','plus-lighter') && !!main.animate;
  function endBlend(keep) {
    for (const {motion} of layers.values()) motion.cancel();
    layers.clear();
    for (const panel of main.querySelectorAll('.departing')) {
      if (keep?.has(panel)) continue;
      panel.classList.remove('departing');
      panel.style.top = '';
    }
    if (!keep?.size) main.classList.remove('blending');
  }
  function changeTab(previous,next,restore,render) {
    stopReturn?.();
    const animate = canBlend && !reduced.matches && !document.hidden;
    const moveFocus = previous.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
    const weights = new Map();
    if (animate) {
      // A second tap should continue from the mixture already on screen.
      // Start at the fully opaque panel only when no switch is in flight.
      if (!layers.size) weights.set(previous,1);
      for (const [panel,{motion,from,to}] of layers) {
        const progress = motion.effect.getComputedTiming().progress ?? 0;
        const value = from + (to-from)*progress;
        if (panel !== next && value > .005) weights.set(panel,value);
      }
    } else active?.finish();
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
    main.classList.toggle('blending',weights.size>0);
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
      const timing = {duration:190, easing:'cubic-bezier(.32,.08,.32,1)', fill:'both'};
      for (const [panel,from] of weights) {
        const to = panel === next ? 1 : 0;
        const motion = panel.animate([{opacity:from},{opacity:to}],timing);
        layers.set(panel,{motion,from,to});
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
    active?.finish();
    if (layers.size) endBlend();
  });
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && layers.size) endBlend();
  });
  // Let keyboard navigation reach a newly opened descendant immediately.
  main.addEventListener('focusin',e=>{
    if (active?.clip.contains(e.target) && e.target.matches(':focus-visible')) active.finish();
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
    let y, opener, motion, closing = false;
    const body = dialog.querySelector('.px-dialog-body');
    function move(show) {
      const start = motion?.read() || {value:show?0:1,speed:0};
      motion?.cancel();
      const track = spring(start.value,show?1:0,start.speed,show?455:330,.85);
      track.move(dialog,track.samples.map(p=>({
        transform:'translate3d(0,'+((1-p)*36)+'px,0) scale('+(1-(1-p)*.02)+')',
        opacity:Math.min(1,Math.max(0,p*1.45))
      })));
      motion = track;
      track.done(()=>{
        if (motion !== track) return;
        track.cancel();
        motion = null;
        if (!show) dismiss();
      });
    }
    function dismiss() {
      closing = false;
      dialog.close();
      dialog.classList.remove('leaving');
      opener?.focus({preventScroll:true});
      if (Math.abs(scrollY-y) > .5) window.scrollTo({top:y,behavior:'instant'});
    }
    function close() {
      if (!dialog.open || closing) return;
      if (reduced.matches || !dialog.animate) return dismiss();
      closing = true;
      dialog.classList.add('leaving');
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
      if (!reduced.matches && dialog.animate) move(true);
    };
  }

  return {fold,changeTab,toTop,preserve,reserve,release,inspect,series,range,sheet};
})();
