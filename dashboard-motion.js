// Interaction helpers shared by the four dashboard tabs. Scrolling belongs
// to the browser. There are no gesture or animation loops on document scroll.
const dashboardUI = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.getElementById('main');
  const folds = new Map();

  // A collapse near the end of the page can make the current viewport taller
  // than the remaining document. Leave only the room needed to avoid a jump.
  function reserve(y = window.scrollY) {
    if (y > 0) main.style.minHeight = Math.ceil(y + document.documentElement.clientHeight - main.offsetTop) + 'px';
  }
  function release() {
    if (!main.style.minHeight || folds.size) return;
    const panel = main.querySelector('[data-panel]:not([hidden])');
    const bottom = panel.getBoundingClientRect().bottom + parseFloat(getComputedStyle(main).paddingBottom);
    if (scrollY <= 0 || bottom >= document.documentElement.clientHeight) main.style.minHeight = '';
    else reserve();
  }
  document.addEventListener('scrollend', release, {passive:true});
  if (!('onscrollend' in document)) {
    document.addEventListener('touchend', release, {passive:true});
  }

  // Unit step response of a damped spring. Sample once and let the Web
  // Animations API interpolate at the display refresh rate.
  const response = Array.from({length:33}, (_,i) => {
    if (i === 32) return 1;
    const t = i / 32;
    return 1 - Math.exp(-7.4*t)*(Math.cos(6.4*t) + 7.4/6.4*Math.sin(6.4*t));
  });
  // A critically damped return uses the whole closing motion without
  // hitting zero early or bouncing a sliver of content back into view.
  const compression = response.map((_,i) => {
    const t = 7*i/(response.length-1);
    return (1-(1+t)*Math.exp(-t))/(1-8*Math.exp(-7));
  });

  // The inside of a disclosure keeps its natural size throughout the
  // animation, including padding, tables and nested open sections.
  function fold(button, content) {
    reserve();
    const details = content ? null : button.parentElement;
    let clip = details ? button.nextElementSibling : content.parentElement;
    if (!clip.classList.contains('fold-clip')) {
      clip = document.createElement('div');
      clip.className = 'fold-clip';
      if (details) {
        while (button.nextSibling) clip.append(button.nextSibling);
        details.append(clip);
      } else {
        content.before(clip);
        clip.append(content);
      }
    }
    const previous = folds.get(clip);
    const open = previous ? !previous.open : details ? !details.open : content.hidden;
    const visible = state => {
      if (details) details.open = state;
      else content.hidden = !state;
    };
    for (const [other,job] of folds) {
      if (other !== clip && (other.contains(clip) || clip.contains(other))) job.finish();
    }
    const from = clip.getBoundingClientRect().height;
    previous?.cancel();
    button.setAttribute('aria-expanded', String(open));
    if (button.hasAttribute('data-wk-toggle')) button.closest('.wk-card').classList.toggle('open',open);
    const finish = () => {
      visible(open);
      clip.classList.remove('moving');
      clip.inert = false;
      folds.delete(clip);
      release();
    };
    if (reduced.matches || !clip.animate) return finish();
    if (open) visible(true);
    const to = open ? clip.getBoundingClientRect().height : 0;
    const distance = Math.abs(to-from);
    if (distance < 1) return finish();
    clip.inert = !open;
    clip.classList.add('moving');
    const duration = open ? 415 : 320;
    const animation = clip.animate((open ? response : compression).map(s => {
      // Cap the rebound for long tables and keep the collapsed height at zero.
      const p = s <= 1 ? s : 1 + (s-1) * Math.min(1,260/distance);
      return {height:Math.max(0,from+(to-from)*p)+'px'};
    }), {duration,fill:'both'});
    // WebKit can defer the finish event if a frame was skipped during a
    // tab change. Never leave an invisible disclosure trapping input.
    let fallback;
    const job = {
      open,
      cancel(){clearTimeout(fallback); animation.cancel();},
      finish(){
        if (folds.get(clip) !== job) return;
        job.cancel();
        finish();
      }
    };
    folds.set(clip,job);
    animation.onfinish = job.finish;
    fallback = setTimeout(job.finish,duration+80);
  }
  function changeTab() {
    for (const job of folds.values()) job.finish();
    main.style.minHeight = '';
  }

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
      read(e);
    });
    element.addEventListener('pointerup', e => {
      if (start?.id === e.pointerId) read(e);
      start = null;
    });
    element.addEventListener('pointercancel', () => { start = null; });
  }

  function sheet(dialog) {
    let y, opener, animation, closing = false;
    function motion(show) {
      animation?.cancel();
      if (reduced.matches || !dialog.animate) return null;
      const frames = response.map((s,i) => {
        const offset = show ? 1-s : s;
        return {
          transform:'translateY('+(34*offset)+'px) scale('+(1-.025*offset)+')',
          opacity:show ? Math.min(1,.36+s) : Math.max(0,1-i/24)
        };
      });
      return dialog.animate(frames,{duration:show?370:220,fill:'both'});
    }
    function close() {
      if (!dialog.open || closing) return;
      closing = true;
      dialog.classList.add('leaving');
      let fallback;
      const finish = () => {
        if (!closing) return;
        clearTimeout(fallback);
        closing = false;
        dialog.close();
        animation?.cancel();
        dialog.classList.remove('leaving');
        opener?.focus({preventScroll:true});
        if (Math.abs(scrollY-y) > .5) window.scrollTo({top:y,behavior:'instant'});
      };
      animation = motion(false);
      if (!animation) return finish();
      animation.onfinish = finish;
      fallback = setTimeout(finish,300);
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
      dialog.scrollTop = 0;
      animation = motion(true);
    };
  }

  return {fold,changeTab,reserve,release,inspect,sheet};
})();
