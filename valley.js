// Route geometry and hillshade derived from Ventura-terrain.json. The course
// is rotated so the start in Ojai is on the left, and the finish on the right.
function valleyMap() {
  const path = 'M308.0,208.0 234.3,220.7 233.6,262.5 236.6,263.8 261.6,259.6 261.5,302.9 266.7,302.5 289.5,298.7 288.3,291.9 288.8,255.3 359.8,243.5 358.2,262.9 337.7,331.9 343.1,398.4 348.5,446.5 341.2,448.3 340.5,442.7 347.9,441.0 339.6,355.5 298.7,362.4 298.8,329.3 288.5,294.5 288.8,255.3 359.7,243.8 358.2,262.9 337.6,333.3 343.1,398.4 349.6,456.7 350.6,458.4 368.4,470.0 395.2,507.3 404.1,508.3 420.6,512.9 454.1,513.7 457.4,514.5 461.4,517.4 463.9,523.2 466.4,536.5 462.3,567.8 462.6,584.9 469.1,615.1 472.9,622.1 477.5,625.9 485.1,628.7 527.7,624.2 539.2,625.5 561.4,634.2 568.7,635.7 623.0,637.7 642.8,645.5 650.5,653.4 655.1,655.3 674.1,655.5 679.0,656.8 683.0,659.8 690.8,670.4 698.5,674.6 699.6,676.2 712.1,676.4 723.1,672.7 736.1,671.1 750.5,667.7 756.6,668.3 761.9,671.2 766.0,672.0 771.3,671.5 785.1,666.6 790.1,666.6 799.2,668.7 807.9,668.1 838.3,659.9 876.9,647.0 908.8,640.8 930.2,641.4 954.2,645.6 968.4,644.2 989.3,645.6 1046.2,626.3 1058.5,619.5 1066.2,611.4 1072.6,600.2 1079.0,585.1 1081.5,583.6 1088.3,572.0 1097.1,565.1 1196.7,536.9 1216.0,536.9 1225.5,535.2 1230.1,533.3 1231.2,527.8 1233.9,525.6 1265.1,515.9 1283.9,501.7 1309.7,493.3 1347.6,489.5 1356.0,489.7 1372.9,498.1 1384.1,500.8 1383.9,511.2 1396.7,512.9 1399.0,511.2 1405.2,513.4 1413.7,514.2 1445.1,514.2 1451.9,516.0 1452.2,519.3 1466.9,523.8 1498.7,528.4 1517.8,530.0 1527.4,532.1 1534.3,531.3 1560.4,523.2 1580.1,510.6 1581.1,506.5 1594.4,505.8 1595.5,504.3 1599.2,483.2';
  return `<div class="valley" role="img" aria-label="Ventura Marathon course from Ojai to Ventura">
    <svg viewBox="0 0 1800 850" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="${path}" stroke="#070709" stroke-opacity=".75" stroke-width="12"/>
      <path class="v-track" d="${path}" stroke="currentColor" stroke-width="6" pathLength="1"/>
    </svg>
    <span class="v-pin v-ojai">Ojai</span>
    <span class="v-pin v-ventura">Ventura</span>
  </div>`;
}

function runMark(){
  return `<svg viewBox="0 0 28 28" class="run-mark" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="18.2" cy="4.1" r="2.7" fill="currentColor" stroke="none"/>
    <path d="m6 12 4-4 5.2 1-3.5 7 5.8 2.9-.4 6.1M15.3 9.5l4.2 4 4.6-2.8M11.7 16l-4 5-5.4-1.6"/>
  </svg>`;
}

// A single continuous arc tracks mileage against the plan. Leave over-target
// values uncapped in the label, without drawing a misleading second lap.
function mileageRing(done,target,view) {
  const fraction = target>0 ? done/target : 0;
  const arc=Math.min(1,Math.max(0,fraction));
  const id='miles-'+view;
  return `<span class="mileage-ring">
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs><linearGradient id="${id}" x1=".85" y1="0" x2=".15" y2=".94">
        <stop stop-color="#588dff"/><stop offset=".55" stop-color="#60b3ff"/><stop offset="1" stop-color="#8ae6ff"/>
      </linearGradient></defs>
      <circle cx="60" cy="60" r="51" stroke="#26374d" stroke-width="15"/>
      ${arc ? `<circle cx="60" cy="60" r="51" stroke="url(#${id})" stroke-width="15" stroke-linecap="round" transform="rotate(-90 60 60)" pathLength="100" stroke-dasharray="${100*arc} 100"/>`:''}
    </svg>
    ${view==='weeks'?`<strong>${Math.round(100*fraction)}<small>%</small></strong>`:`<strong>${done.toFixed(1)}</strong><span>of ${+target.toFixed(1)} mi</span>`}
  </span>`;
}
