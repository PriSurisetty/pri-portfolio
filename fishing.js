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
  const duration = 20;
  const clock = panel.querySelector('#time-left');
  const timeBar = panel.querySelector('#time-bar');
  const bestKey = 'pri.goFish.bestScore';
  let best = 0;
  try {
    const saved = Number(localStorage.getItem(bestKey));
    if (Number.isSafeInteger(saved) && saved > 0) best = saved;
  } catch {
    // Storage can be disabled. The in-memory record still works.
  }
  const species = [
    { name: 'Goldfish', points: 100 },
    { name: 'Banded butterflyfish', points: 125 },
    { name: 'Copperband butterflyfish', points: 150 },
    { name: 'Powder blue tang', points: 175 },
    { name: 'Clownfish', points: 150 }
  ];
  const obstacles = [
    { message: 'A shocking catch!', speed: 123, wave: 28, rate: 2.3, length: 2.55 },
    { message: 'Snip! The crab wins.', speed: 109, wave: 4, rate: 6, length: 2.45 },
    { message: 'All tied up in a boot!', speed: 142, wave: 15, rate: 1.8, length: 2.6 },
    { message: 'The dolphin caught you!', speed: 206, wave: 29, rate: 3.5, length: 2.55 }
  ];
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const bubbles = Array.from({ length: 19 }, () => ({
    x: random(50, 866), y: random(0, 400), r: random(1.3, 4), speed: random(9, 24)
  }));
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'loading', frame = 0, lastTime = 0;
  let landed, points, depth, target, hooked, fish, hazards;
  let time, splashStart, notice, noticeUntil, ending, resumeState;
  let lanes, dolphinDirection, middlePass;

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
    landed = points = time = noticeUntil = 0;
    splashStart = -1;
    depth = target = surface;
    ending = hooked = null;
    fish = Array.from({ length: 6 }, (_, lane) => makeFish(lane, true));
    hazards = [];
    // A quiet surface and separate depth bands always leave an escape route.
    lanes = [
      { y: 275, due: 0 },
      { y: 406, due: random(1.6, 2.4) },
      { y: 540, due: 0 }
    ];
    middlePass = 0;
    dolphinDirection = Math.random() < .5 ? 1 : -1;
    spawnHazard(lanes[0], 105);
    spawnHazard(lanes[2], 730);
    updateCounters();
  }

  function updateClock() {
    timeBar.style.setProperty('--remaining', (duration - time) / duration);
    const left = Math.ceil(duration - time - 1e-9);
    const label = left + 's';
    if (clock.textContent !== label) {
      clock.textContent = label;
      clock.classList.toggle('urgent', left <= 5);
    }
  }

  function updateCounters() {
    updateClock();
    panel.querySelector('#caught').textContent = landed;
    panel.querySelector('#points').textContent = points;
    if (points > best) {
      best = points;
      try {
        localStorage.setItem(bestKey, String(best));
      } catch {
        // Keep playing with the session record.
      }
    }
    panel.querySelector('#best').textContent = best;
  }

  function spawnHazard(lane, initialX) {
    const middle = lane === lanes[1];
    let kind = lane === lanes[2] ? 1 : middle ? 0 : 2;
    // Open with a dolphin, leave a jellyfish pass, then alternate approaches.
    if (middle) {
      middlePass++;
      if ([1, 3, 4].includes(middlePass)) kind = 3;
    }
    const dir = initialX !== undefined ? Math.sign(lineX - initialX) :
      kind === 3 ? dolphinDirection : Math.random() < .5 ? 1 : -1;
    const x = initialX ?? (dir > 0 ? -18 : W + 18);
    let speed = dir * obstacles[kind].speed * random(.88, 1.12);
    // All lanes share the same acceleration. Space crossings in travel-time units.
    const arrivals = hazards.map(h => (lineX - h.x) / h.speed);
    const gap = 1.35 - .32 * time / duration;
    while (arrivals.some(eta => Math.abs(eta - (lineX - x) / speed) < gap)) {
      speed *= .9;
    }
    const base = lane.y + (kind === 3
      ? (middlePass === 3 ? random(14, 23) : random(-10, 0))
      : random(-6, 6));
    if (kind === 3) dolphinDirection *= -1;
    hazards.push({ lane, kind, x, base, y: base, speed, phase: random(0, 6.28) });
    lane.due = Infinity;
  }

  function moveHazards(dt, speed) {
    for (const lane of lanes) {
      if (time >= lane.due) spawnHazard(lane);
    }
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      const { wave, rate } = obstacles[h.kind];
      h.x += h.speed * speed * dt;
      h.y = h.base + Math.sin(time * rate + h.phase) * wave;
      if (h.x < -60 || h.x > W + 60) {
        h.lane.due = time + random(.12, .48) * (1 - .65 * time / duration);
        hazards.splice(i, 1);
      }
    }
  }

  function update(dt) {
    time += dt;
    if (duration - time < 1e-9) time = duration;
    updateClock();
    if (time >= duration) return 'finished';
    const speed = 1 + .45 * time / duration;
    const step = (hooked ? 292 : 430) * dt;
    depth += clamp(target - depth, -step, step);
    moveHazards(dt, speed);
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i];
      f.x += f.speed * speed * dt;
      f.y = f.base + 13 * Math.sin(time * 1.6 + f.phase);
      if (f.x < -60 || f.x > W + 60) fish[i] = makeFish(f.lane);
    }

    // Hit boxes follow the painted pixels, including in tall phone windows.
    const hit = hazards.find(h => {
      const dx = Math.abs(h.x - lineX) * canvas.width / W;
      const dy = Math.abs(h.y - depth) * canvas.height / H;
      return dx < [8, 10, 7, 19][h.kind] && dy < [9, 6, 6, 7][h.kind];
    });
    if (hit) {
      ending = { hit, elapsed: 0 };
      hooked = null;
      return 'ending';
    }
    if (!hooked && depth > surface + 18) {
      const i = fish.findIndex(f => Math.abs(f.x + Math.sign(f.speed) * 17 - lineX) < 29 &&
        Math.abs(f.y - depth) < 22);
      if (i >= 0) {
        hooked = fish[i];
        fish[i] = makeFish(hooked.lane);
        noticeUntil = 0;
      }
    }
    if (hooked && depth <= surface + 7) {
      splashStart = time;
      landed++;
      const { name, points: reward } = species[hooked.kind];
      points += reward;
      notice = name + '  +' + reward;
      noticeUntil = time + 1.35;
      hooked = null;
      updateCounters();
    }
    return 'playing';
  }

  function paint() {
    art.paint({
      time, fish, hazards, depth, target, hooked, ending,
      bubbles: calm.matches ? [] : bubbles,
      splash: calm.matches || ending ? -1 : time - splashStart
    });
  }

  const hint = 'Drag or use ↑ ↓ to fish. Lift or press Space to reel in.';
  function draw() {
    paint();
    const tip = ending ? obstacles[ending.hit.kind].message :
      hooked ? 'Hooked! Lift to the surface.' : time < noticeUntil ? notice : hint;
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
    card.querySelector('h2').textContent = ready ? 'Go Fish!' : paused ? 'Paused' :
      ending ? obstacles[ending.hit.kind].message : 'Time’s up!';
    card.querySelector('p').textContent = ready
      ? 'Catch as many fish as you can in 20 seconds. Hook a boot, jellyfish, crab or dolphin and the round ends!'
      : `Fish Caught: ${landed}  ·  ${paused ? 'Score' : 'Final Score'}: ${points}\nPersonal Best: ${best}`;
    start.disabled = false;
    start.textContent = paused ? 'Resume' : ready ? 'Start fishing' : 'Play Again';
    guide.textContent = paused ? 'Your round is paused.' : hint;
  }

  function tick(now) {
    if (state !== 'playing' && state !== 'ending') return;
    let elapsed = Math.max(0, (now - lastTime) / 1000);
    lastTime = now;
    if (state === 'ending') {
      ending.elapsed += elapsed;
      if (ending.elapsed >= obstacles[ending.hit.kind].length) state = 'finished';
    } else {
      // Substep slow frames for collision accuracy without slowing the countdown.
      while (elapsed > 0 && state === 'playing') {
        const step = Math.min(elapsed, 1 / 60, duration - time);
        state = update(step);
        elapsed -= step;
      }
      if (calm.matches && state === 'ending') state = 'finished';
    }
    draw();
    if (state === 'finished') showCard('finished');
    else frame = requestAnimationFrame(tick);
  }

  function run(fresh) {
    cancelAnimationFrame(frame);
    if (fresh) reset();
    card.hidden = true;
    pause.disabled = restart.disabled = false;
    state = fresh ? 'playing' : resumeState;
    canvas.focus({ preventScroll: true });
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function suspend() {
    if (state === 'playing' || state === 'ending') {
      resumeState = state;
      showCard('paused');
    }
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
    if (state === 'playing' && event.pointerType === 'touch') target = surface;
  });
  canvas.addEventListener('pointercancel', () => {
    if (state === 'playing') target = surface;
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
