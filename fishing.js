(() => {
  'use strict';

  const panel = document.querySelector('#fishing-window');
  const task = document.querySelector('.task-tab[aria-controls="fishing-window"]');
  const canvas = panel.querySelector('#pond');
  const art = createPondArt(canvas);
  const card = panel.querySelector('.fish-card');
  const start = panel.querySelector('#fish-start');
  const pause = panel.querySelector('#fish-pause');
  const restart = panel.querySelector('#fish-reset');
  const guide = panel.querySelector('#fish-guide');

  // Fixed world coordinates keep aiming independent of the window size.
  const W = 900, H = 600, lineX = 458, surface = 190, bottom = 554;
  const goal = 15;
  const species = [
    { name: 'Goldfish', points: 100 },
    { name: 'Banded butterflyfish', points: 125 },
    { name: 'Copperband butterflyfish', points: 150 },
    { name: 'Powder blue tang', points: 175 },
    { name: 'Clownfish', points: 150 }
  ];
  const warnings = ['Jellyfish', 'Crab', 'Drifting boot'];
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const bubbles = Array.from({ length: 19 }, () => ({
    x: random(50, 866), y: random(0, 400), r: random(1.3, 4), speed: random(9, 24)
  }));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'loading', frame = 0, lastTime = 0;
  let landed, bait, points, depth, target, hooked, fish, hazards;
  let time, splashStart, nextHazard, nextKind, protection, notice, noticeUntil;

  function makeFish(lane, initial = false) {
    const direction = initial ? (lane % 2 ? -1 : 1) : (Math.random() < .5 ? -1 : 1);
    const y = 241 + lane * 57;
    return {
      lane, kind: initial ? lane % species.length : Math.floor(random(0, species.length)),
      x: initial ? [310, 712, 124, 808, 204, 572][lane] : direction > 0 ? -55 : W + 55,
      y, base: y, speed: direction * random(69, 104), phase: random(0, 6.28)
    };
  }

  function reset() {
    landed = points = time = protection = noticeUntil = 0;
    splashStart = -1;
    bait = 5;
    depth = target = surface;
    hooked = null;
    fish = Array.from({ length: 6 }, (_, lane) => makeFish(lane, true));
    hazards = [];
    nextHazard = 5;
    nextKind = 0;
    updateCounters();
  }

  function updateCounters() {
    panel.querySelector('#caught').textContent = landed + ' / ' + goal;
    panel.querySelector('#bait').textContent = bait;
    panel.querySelector('#points').textContent = points;
  }

  function announce(text) {
    notice = text;
    noticeUntil = time + 1.35;
  }

  function spawnHazard() {
    const kind = nextKind++ % 3;
    const right = Math.random() < .5;
    const y = [random(275, 453), 544, random(224, 275)][kind];
    hazards.push({ kind, x: right ? W + 45 : -45, base: y, y,
      speed: (right ? -1 : 1) * random(73, 94) });
    nextHazard = time + random(5.8, 7.9) - 2.6 * landed / goal;
  }

  function update(dt) {
    time += dt;
    const speed = 1 + .48 * landed / goal;
    const step = (hooked ? 292 : 430) * dt;
    depth += clamp(target - depth, -step, step);
    if (time >= nextHazard) spawnHazard();

    for (const h of hazards) {
      h.x += h.speed * speed * dt;
      h.y = h.base + Math.sin(time * 2) * [33, 3, 9][h.kind];
    }
    hazards = hazards.filter(h => h.x > -60 && h.x < W + 60);

    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      f.x += f.speed * speed * dt;
      f.y = f.base + 13 * Math.sin(time * 1.6 + f.phase);
      if (f.x < -60 || f.x > W + 60) fish[i] = makeFish(f.lane);
    }

    // The hook is safe at the surface. Each collision costs at most one thing.
    if (depth > surface + 18 && time >= protection) {
      const hit = hazards.find(h => Math.abs(h.x - lineX) < 29 && Math.abs(h.y - depth) < 25);
      if (hit) {
        const lost = Boolean(hooked);
        if (!lost) bait--;
        hooked = null;
        hazards.splice(hazards.indexOf(hit), 1);
        protection = time + 1.25;
        target = surface;
        announce(warnings[hit.kind] + (lost ? ' • Fish escaped!' : ' • Lost one bait!'));
        updateCounters();
        if (!bait) return 'lost';
      } else if (!hooked) {
        const i = fish.findIndex(f => Math.abs(f.x + Math.sign(f.speed) * 17 - lineX) < 29 &&
          Math.abs(f.y - depth) < 22);
        if (i >= 0) {
          hooked = fish[i];
          fish[i] = makeFish(hooked.lane);
          noticeUntil = 0;
        }
      }
    }
    if (hooked && depth <= surface + 7) {
      splashStart = time;
      landed++;
      const { name, points: reward } = species[hooked.kind];
      points += reward;
      announce(name + '  +' + reward);
      hooked = null;
      updateCounters();
      if (landed === goal) return 'won';
    }
    return 'playing';
  }

  function paint() {
    art.paint({
      time, fish, hazards, depth, target, hooked, protection,
      bubbles: calm.matches ? [] : bubbles,
      splash: calm.matches ? -1 : time - splashStart
    });
  }

  function draw() {
    paint();
    const tip = hooked ? 'Hooked! Lift to the surface.' : time < noticeUntil ? notice :
      'Move or drag down to fish, then lift to reel in.';
    if (guide.textContent !== tip) guide.textContent = tip;
  }

  function showCard(mode) {
    cancelAnimationFrame(frame);
    state = mode;
    const paused = state === 'paused';
    const ready = state === 'ready';
    pause.disabled = true;
    restart.disabled = ready;
    card.hidden = false;
    card.querySelector('h2').textContent = {
      ready: 'Go Fish!', paused: 'Paused', won: 'You won!', lost: 'Out of bait!'
    }[state];
    card.querySelector('p').textContent = ready
      ? `Catch ${goal} fish. Dodge jellyfish, crabs and drifting boots to keep your bait.`
      : `${landed} of ${goal} fish landed · ${points} points`;
    start.disabled = false;
    start.textContent = paused ? 'Resume' : ready ? 'Start fishing' : 'Play again';
    guide.textContent = paused ? 'Your catch is safe.' : ready ?
      'Move or drag down to fish, then lift to reel in.' : 'Dodge hazards to protect your bait.';
  }

  function tick(now) {
    if (state !== 'playing') return;
    const result = update(Math.min(.05, (now - lastTime) / 1000));
    lastTime = now;
    draw();
    if (result !== 'playing') showCard(result);
    else frame = requestAnimationFrame(tick);
  }

  function run(fresh) {
    cancelAnimationFrame(frame);
    if (fresh) reset();
    card.hidden = true;
    pause.disabled = restart.disabled = false;
    state = 'playing';
    canvas.focus({ preventScroll: true });
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function suspend() {
    if (state === 'playing') showCard('paused');
  }

  start.addEventListener('click', () => run(state !== 'paused'));
  restart.addEventListener('click', () => run(true));
  pause.addEventListener('click', suspend);
  window.addEventListener('blur', suspend);
  document.addEventListener('visibilitychange', () => { if (document.hidden) suspend(); });

  function aim(event) {
    if (state !== 'playing' || !event.isPrimary) return;
    const rect = canvas.getBoundingClientRect();
    target = clamp((event.clientY - rect.top) * H / rect.height, surface, bottom);
  }
  canvas.addEventListener('pointerdown', event => {
    canvas.setPointerCapture(event.pointerId);
    aim(event);
  });
  canvas.addEventListener('pointermove', aim);
  canvas.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') target = surface;
  });
  canvas.addEventListener('keydown', event => {
    if (state !== 'playing') return;
    if (event.key === 'ArrowUp') target = Math.max(surface, target - 32);
    else if (event.key === 'ArrowDown') target = Math.min(bottom, target + 32);
    else if (event.key === ' ') target = surface;
    else if (event.key.toLowerCase() === 'p') suspend();
    else return;
    event.preventDefault();
  });

  // Redraw a still frame on resize, even while the game is paused.
  const sizeObserver = new ResizeObserver(() => {
    if (panel.hidden || state === 'loading') return;
    art.resize();
    paint();
  });
  sizeObserver.observe(canvas);

  function syncWindow() {
    if (panel.hidden || !task.classList.contains('active')) {
      suspend();
      return;
    }
    if (state === 'loading') {
      art.resize();
      reset();
      draw();
      showCard('ready');
    }
  }
  const observer = new MutationObserver(syncWindow);
  observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  observer.observe(task, { attributes: true, attributeFilter: ['class'] });
})();
