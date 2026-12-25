// The pond is painted on an integer grid. Each letter in a sprite is one pixel.
function createPondArt(canvas) {
  const screen = canvas.getContext('2d');
  const landscape = document.createElement('canvas');
  const scenery = landscape.getContext('2d');
  const ink = '#102548';
  const palette = {
    k: ink, w: '#fffbe5', l: '#b6f6ff', s: '#78c7e8', t: '#1be2d3',
    b: '#2486ee', d: '#2145a8', a: '#31c8ff', n: '#313568',
    y: '#ffe04e', o: '#ff9639', r: '#ef532a', m: '#af2940', p: '#ff91c9',
    v: '#9657e0', u: '#e0acff', h: '#9b4944', f: '#ffbd70'
  };
  const bodies = [
    // Veiltail goldfish
    [
      '.......kkkkk',
      '......kfyook',
      '.....kyyook',
      '...kkkyyyokkk',
      '..kwwyyyyyooork',
      '.kfyyoyofyooorok',
      'kywkoyooooorrrok',
      'kokkooooyorrrrok',
      'kfooooofyorrrrk',
      '.kwwffffooorok',
      '..kkwwwfoorkk',
      '....kkkroook',
      '.......kkkrok',
      '..........kkk'
    ],
    // Banded butterflyfish
    [
      '.........kkk',
      '.......kkyyk',
      '.....kkyyykykk',
      '....kywkkwwkkyk',
      '...kwwkkwwwkkwyk',
      '..kwkkkwwwkkwwwk',
      '.kwkkwwwwwkkwwsk',
      'kywkkwwllkkwllskk',
      '.kykkwllkkwllssk',
      '..kllkllkkllssyk',
      '...kllkkkllssyk',
      '....kskksssyyk',
      '.....kyyyykkyk',
      '......kkkyk.kk',
      '.........kk'
    ],
    // Copperband with a pointed snout and dorsal eyespot
    [
      '..........kkkkk',
      '........kkoyyyok',
      '......kkwrowkwok',
      '.....krowrowkkwok',
      '....kwrowrowwwrok',
      '...kwlrowrowwlrok',
      '..klkkrowrolllrok',
      'kkllkwrollrolsrok',
      'koolllrollrolsrok',
      '.kkksslrollrossk',
      '....ksslrolrosok',
      '.....ksslrossok',
      '......kssssoyk',
      '.......kkoykk',
      '.........kk'
    ],
    // Powder blue tang
    [
      '......kkkkkkkk',
      '....kkyyyyyyyyk',
      '...kkyyyaaaaakk',
      '..knkaaaabbbbdk',
      '.knnkaaabbbbbbdk',
      'knwknkabbbbbbdykk',
      'knkknkbbabbbbdykk',
      'knnnklabbabbddyk',
      '.knkwllbbdddddk',
      '..kklllttttttk',
      '....kkttttttk',
      '......kkkkkk'
    ],
    // Clownfish: a rounded dorsal fin and three dark-edged white bands.
    [
      '.......kkkkk',
      '......koooorkk',
      '....kkkrrrkrrok',
      '..kkofwwkoowwkoork',
      '.kffoowwkoookwworwk',
      'kfooookwwkoookwwokwk',
      'koooookwwkoookwwokwk',
      'kroookwwkoookwworkwk',
      '.krookllkrooklorkkk',
      '..kkrrkkrrrklrkk',
      '....kkkkorrkkk',
      '........kkk'
    ]
  ];
  const tails = [
    ['....kkk','..kkyfk','.kyork','kfork','kork','kfork','.kyork','..kkyfk','....kkk'],
    ['...kk','..kyk','.kywk','kysk','kywk','.kywk','..kyk','...kk'],
    ['..kk','.kwk','kosk','kosk','.klk','..kk'],
    ['...kk','..kwk','.klk','kwsk','kwsk','.klk','..kwk','...kk'],
    ['..kkk','.koook','kfoork','koorrk','krrrmk','.krrk','..kk']
  ];
  const head = [
    '.....kkkkkkk','...kkaaaaaakk','..kalllllaaaak',
    '.kalwwwlaaaaabk','.klwwlaaaaabbbk','kalwlaaaaaabbbdk',
    'kallaaaaaabbbbdk','kaaaaaaabbbbbbdk','kaaaabbbbbbbbbdk',
    'kbbbbbbbbbbbdddk','.kbbbbbbbbddddk','.kdbbbbbdddddsk',
    '..kdddddddsssk','...kkddddsskk','.....kkkkkk'
  ];
  const jacket = [
    '...kkkkkkkk','..kllaaabbk','.klaaaabbbbk',
    '.kaaaabbbbdk','kaabbbbbbbdk','kbbbbbbbdddk',
    'kbbbbbdddddk','kdddddddddkk','kksssssskkk','..kkkkkk'
  ];
  const shell = [
    '...kk....kk','..kwkk..kwkk','..kkkk..kkkk',
    '.kkorryyrrrkk','kroooooforrmmk','krroooooorrmmk',
    '.krrrffffrrmk','..kmmmmmmmmk','...kkkkkkkk'
  ];
  const jelly = [
    '.....kkkkkk','...kkuwwuuukk','..kuwwuupppuuk',
    '.kuwuupppuuvvvk','.kuuupppuuuvvvk','kuuuuuuuuvvvvvvk',
    'kuuvvuuvvuuvvuuk','kvvkkvvkkvvkkvvk','.kk..kk..kk..kk'
  ];
  const boot = [
    '.kkkkkkkk','.kmmmmmmk','.kffooohk','..khhoohk',
    '..khyhohk','..koyhohk','..khyhohkkk','..koyhoofffkk',
    '..khoohoooohhk','..khhhhhhhhhhk','..kkkkkkkkkkkk',
    '..knnnkknnnnnk','..kkkk..kkkkk'
  ];
  let ctx = screen;
  let width, height, water, hookX, bank;

  function box(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function sprite(rows, x, y, shift = 0) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== '.') box(x + i, y + j + Math.round(shift * i / row.length), 1, 1, palette[row[i]]);
      }
    });
  }

  function line(x, y, endX, endY, color, thickness = 1) {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(endX - x), Math.abs(endY - y))));
    for (let i = 0; i <= steps; i++) {
      box(x + (endX - x) * i / steps, y + (endY - y) * i / steps, thickness, thickness, color);
    }
  }

  function oval(x, y, rx, ry, color) {
    for (let j = -ry; j <= ry; j++) {
      const span = Math.round(rx * Math.sqrt(1 - (j / (ry + .25)) ** 2));
      box(x - span, y + j, 2 * span + 1, 1, color);
    }
  }

  function paintLandscape() {
    ctx = scenery;
    let seed = 137;
    const roll = n => {
      seed = seed * 16807 % 2147483647;
      return Math.floor(seed * n / 2147483647);
    };
    const sky = ['#298ce4','#37a7f4','#50bdf9','#6bd5ff','#95eaff','#bcf7ff','#defaff'];
    const sea = ['#67f1e3','#37e4d6','#21d6d2','#13cacf','#0cbecb','#08b1c8','#0aa5c6',
      '#0b9ac3','#0c90bf','#1087bb','#107db6','#1074ae','#106ba4'];
    function bands(colors, top, size) {
      colors.forEach((color, i) => {
        const y = top + Math.floor(size * i / colors.length);
        box(0, y, width, Math.ceil(size / colors.length) + 1, color);
        if (i) for (let x = 0; x < width; x += 3) {
          box(x, y - roll(3), 1 + roll(3), 2, color);
        }
      });
    }
    bands(sky, 0, water);
    const sun = Math.floor(width * .79);
    oval(sun, 17, 13, 13, '#fff6b5');
    oval(sun, 17, 10, 10, '#ffffdf');
    for (let x = 5; x < width; x += 65 + roll(30)) {
      const y = 10 + roll(Math.max(8, water - 35));
      for (const [dx,dy,r] of [[0,0,8],[11,-4,10],[22,-1,7],[30,1,5]]) {
        oval(x + dx, y + dy, r + 2, r - 2, '#c0edff');
        oval(x + dx, y + dy - 2, r, r - 3, '#fffef1');
      }
      box(x - 9, y + 2, 49, 2, '#f6ffff');
    }
    for (let x = 0; x < width; x++) {
      const far = water - 16 + Math.round(5 * Math.sin(x / 20) + 3 * Math.cos(x / 12));
      box(x, far, 1, 26, '#4699a5');
      box(x, far, 1, 4, '#72c4ab');
      const hill = water - 9 + Math.round(6 * Math.sin(x / 26) - 2 * Math.cos(x / 14));
      box(x, hill, 1, 20, '#269779');
      box(x, hill, 1, 6, '#69cd52');
      box(x, hill, 1, 2, '#c1ec59');
      // Advance the original scenery seed so the rays and plants stay in place.
      if (roll(11) === 0) roll(5);
    }
    bands(sea, water, height - water);
    // Stepped shafts of sunlight and scattered surface reflections.
    for (let x = 10; x < width + 80; x += 32 + roll(46)) {
      const span = roll(13) + 4;
      for (let j = 0; j < height - water; j++) {
        const left = x - Math.floor(j * .42);
        ctx.globalAlpha = .18 * Math.max(0, 1 - 1.3 * j / (height - water));
        box(left, water + j, span + j * .08, 1, '#c6ffff');
        box(left + span + 5 + j * .08, water + j, 2, 1, '#c6ffff');
      }
    }
    ctx.globalAlpha = 1;
    box(0, water, width, 2, '#e0ffff');
    for (let i = 0; i < width; i++) {
      const dy = roll(14);
      box(roll(width), water + dy, 1 + roll(9), 1, dy < 5 ? '#affff0' : '#62ebe3');
    }

    // Stone shelf, turf and flowers.
    for (let y = 0; y < 46; y++) {
      const edge = bank - Math.floor(y / 5) * 3 - Math.floor(y * y / 65);
      box(0, water - 8 + y, edge, 1, y < 8 ? '#854e40' : '#125d77');
      for (let x = 0; x < edge - 3; x += 5) {
        if (roll(4) === 0) box(x, water - 8 + y, 3, 1, y < 8 ? '#bc774b' : '#19748a');
      }
    }
    box(0, water - 10, bank + 2, 5, '#286e3b');
    for (let x = 0; x <= bank; x++) {
      box(x, water - 10, 1, 3 + roll(4), '#64bd30');
      box(x, water - 10 - roll(3), 1, 3, '#bff043');
      if (x < bank - 17 && roll(7) === 0) {
        const y = water - 15 - roll(4);
        box(x, y, 1, water - y - 10, '#27794b');
        box(x - 1, y, 3, 1, '#fff');
        box(x, y - 1, 1, 3, '#ffe06b');
      }
    }
    // Clumps of stone break up the submerged edge of the bank.
    for (let x = 1; x < bank - 14; x += 9) {
      const y = water + 4 + roll(6);
      oval(x, y, 7, 5, '#0e526c');
      oval(x, y - 1, 6, 4, '#23788a');
      box(x - 2, y - 4, 5, 1, '#46a69f');
    }

    // Layered reef silhouettes, sea fans and ribbons of kelp.
    for (let x = 0; x < width; x++) {
      const rise = Math.max(0, 30 - Math.min(x, width - x) * .42);
      const reef = height - 6 - Math.floor(rise + 3 * Math.sin(x / 7));
      box(x, reef - roll(4), 1, 50, '#096389');
      box(x, reef + 3 + roll(3), 1, 50, '#07517c');
    }
    for (const side of [0, 1]) {
      for (let x = 2; x < 70; x += 4) {
        const base = height - Math.max(1, 20 - Math.floor(x / 3));
        const size = 6 + roll(18) + Math.max(0, 25 - x);
        for (let j = 0; j < size; j++) {
          const pos = (side ? width - x : x) + Math.round(2 * Math.sin(x + j / 5));
          const leaf = j % 9 < 5 ? -1 : 1;
          box(pos, base - j, 2, 2, '#056482');
          if (j % 5 === 2) {
            line(pos, base - j, pos + leaf * 3, base - j - 5, '#10889a', 2);
            box(pos + leaf * 3, base - j - 5, 2, 1, '#39c9bb');
          }
        }
      }
      for (let i = 0; i < 29; i++) {
        const dist = roll(79);
        const x = side ? width - dist : dist;
        const y = height - Math.max(1, 22 - Math.floor(dist / 3));
        const len = 4 + roll(Math.max(4, 38 - Math.floor(dist * .55)));
        const colors = [
          ['#065f60', '#24deae'],
          ['#187d49', '#a4ed42'],
          ['#056b79', '#56f2d7'],
          ['#128052', '#58da64']
        ][i % 4];
        for (let j = 0; j < len; j++) {
          const stem = x + Math.round(2 * Math.sin((j + i) / 4));
          box(stem, y - j, 3, 2, colors[0]);
          box(stem, y - j, 1, 1, colors[1]);
          if (j % 6 === 3) {
            const dir = j % 12 === 3 ? 1 : -1;
            line(stem, y - j, stem + dir * 4, y - j - 4, colors[0], 2);
            line(stem, y - j - 1, stem + dir * 4, y - j - 5, colors[1]);
            if (i % 2) {
              oval(stem + dir * 4, y - j - 5, 2, 2, colors[1]);
              box(stem + dir * 4, y - j - 6, 1, 1, i % 6 === 1 ? '#ffbd73' : '#c5ffdb');
            }
          }
        }
      }
    }
    for (let x = 0; x < width; x += 3 + roll(8)) {
      const y = height - roll(5);
      oval(x, y, 3 + roll(5), 2 + roll(4), '#0a628e');
      box(x - 2, y - 2, 4, 1, '#25a7bd');
    }
    ctx = screen;
  }

  function angler(t, pulling, depth, protectedHook, hasFish) {
    const lift = pulling ? 3 : 0;
    const bob = Math.round(Math.sin(t * 2.5));
    const seat = water - 11;
    const x = bank - 7;
    const hand = x + 11;
    const grip = seat - 7 - lift + bob;
    const tip = water - 28 + bob - lift + (hasFish ? 4 : 0);
    // Swing the dangling feet and lean back while reeling.
    for (const dx of [4, 0]) {
      const kick = Math.round(2 * Math.sin(t * 2 + dx));
      line(x + 2, seat - 2, x + 10 + dx, seat - 1, ink, 5);
      line(x + 10 + dx, seat - 1, x + 11 + dx + kick, seat + 7, ink, 5);
      line(x + 10 + dx + kick, seat + 7, x + 14 + dx + kick, seat + 7, ink, 5);
      line(x + 4, seat - 1, x + 11 + dx, seat, palette.b, 3);
      line(x + 11 + dx, seat, x + 12 + dx + kick, seat + 8, palette.d, 3);
      box(x + 12 + dx + kick, seat + 8, 5, 2, palette.a);
    }
    sprite(jacket, x - 6, seat - 10);
    sprite(head, x - 8 - lift, seat - 25 + bob);
    for (let i = hand; i <= hookX; i++) {
      const p = (i - hand) / (hookX - hand);
      const y = grip + (tip - grip) * p - 4 * p * (1 - p) * (hasFish ? 10 : 13);
      box(i, y, 1, 2, ink);
      if (i % 13 === 0) box(i, y, 1, 1, '#ffbe62');
    }
    line(x, seat - 7, hand, grip, ink, 5);
    line(x + 1, seat - 6, hand + 1, grip + 1, palette.a, 3);
    oval(hand + 3, grip + 4, 3, 3, ink);
    oval(hand + 3, grip + 4, 2, 2, palette.y);
    box(hand + 3 + Math.cos(t * 9), grip + 4 + Math.sin(t * 9), 2, 2, palette.h);
    box(hookX, tip, 1, depth - tip, '#143556');
    sprite(['.kkk.','krrrk','krrrk','kwwwk','kwwwk','.kkk.'], hookX - 2, water - 3);
    if (!hasFish) {
      sprite(['k..kk','k.kok','kwkwk','.kkk.'], hookX, depth - 1);
      box(hookX + 3, depth - 2, 3, 3, ink);
      box(hookX + 3, depth - 2, 2, 2, protectedHook ? '#fff' : '#ffad28');
    }
  }

  function swimmer(f, t, caught, depth) {
    const { kind } = f;
    const beat = Math.sin(t * (caught ? 11 : 6.5) + f.phase);
    ctx.save();
    if (caught) {
      ctx.translate(hookX, depth - 1);
      ctx.rotate(Math.PI / 2);
    } else {
      ctx.translate(Math.round(f.x * width / 900), Math.round(f.y * height / 600));
      if (f.speed > 0) ctx.scale(-1, 1);
      ctx.translate(-11, 0);
    }
    const tail = tails[kind];
    sprite(tail, [15,16,16,16,19][kind], -Math.floor(tail.length / 2), beat * 2);
    sprite(bodies[kind], 0, -Math.floor(bodies[kind].length / 2));
    const eye = [2, 2, 4, 1, 2][kind];
    box(eye, -2, 3, 3, ink);
    box(eye, -2, 1, 1, palette.w);
    if (kind === 4) {
      sprite(['.kkk', 'koook', '.krk'], 8, Math.round(beat));
    } else if (kind !== 0) {
      line(8, 1, 11, 1 + Math.round(beat * 2), palette.s, 2);
      box(8, 1, 2, 1, palette.w);
    }
    ctx.restore();
  }

  function obstacle(h, t) {
    const x = Math.round(h.x * width / 900);
    const y = Math.round(h.y * height / 600);
    if (h.kind === 0) {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 9 + i % 2 * 3; j++) {
          const px = x - 6 + i * 4 + Math.round(1.5 * Math.sin(t * 4 + i + j * .6));
          box(px, y + j - 1, 2, 2, palette.n);
          box(px, y + j - 1, 1, 1, palette.p);
        }
      }
      sprite(jelly, x - 8, y - 9 + Math.round(Math.sin(t * 4)));
    } else if (h.kind === 1) {
      for (const dir of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const foot = x + (8 - i * 2) * dir + Math.round(Math.sin(t * 12 + i * 3));
          line(x + dir * 4, y, foot, y + 4 + i, ink, 2);
          box(foot, y + 4 + i, 2, 1, palette.r);
        }
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(dir, 1);
        line(4, 1, 8, -2, ink, 3);
        line(5, 1, 9, -3, palette.r, 2);
        sprite(['.kk..k','kork.k','krrkkk','.krrk.','..kk..'], 6, -7 + Math.round(Math.sin(t * 5 + dir)));
        ctx.restore();
      }
      sprite(shell, x - 7, y - 4);
    } else {
      sprite(boot, x - 7, y - 6, Math.sin(t * 3) * 2);
    }
  }

  function resize() {
    const ratio = canvas.clientWidth / canvas.clientHeight;
    if (!Number.isFinite(ratio) || ratio <= 0) return;
    // A wider pond shows more scenery. World-space collision math stays fixed.
    width = canvas.width = landscape.width = Math.max(200, Math.round(200 * ratio));
    height = canvas.height = landscape.height = Math.max(200, Math.round(200 / ratio));
    water = Math.round(190 * height / 600);
    hookX = Math.round(458 * width / 900);
    bank = Math.round(width * .23);
    screen.imageSmoothingEnabled = false;
    paintLandscape();
  }

  function paint({ time, fish, hazards, depth, target, hooked, protection, bubbles, splash }) {
    if (!width) return;
    screen.drawImage(landscape, 0, 0);
    for (const b of bubbles) {
      const x = b.x * width / 900 + 2 * Math.sin(time + b.y);
      const y = height - ((b.y + b.speed * time) % 400) * height / 600;
      box(x, y, 1, 1, '#c8ffff');
      if (b.r > 3) {
        box(x + 1, y - 1, 2, 1, '#7fe3f4');
        box(x + 3, y, 1, 2, '#8dd6ef');
        box(x + 1, y + 2, 2, 1, '#64c6e5');
      }
    }
    for (let i = bank + 5; i < width; i += 22) {
      box(i + Math.sin(time * 2 + i) * 3, water + 2 + (i % 5), 6, 1, '#fff');
    }
    for (const f of fish) swimmer(f, time, false);
    for (const h of hazards) obstacle(h, time);
    const y = Math.round(depth * height / 600);
    angler(time, target < depth - 3, y, time < protection, hooked);
    if (hooked) swimmer(hooked, time, true, y);
    if (splash >= 0 && splash < .5) {
      for (let i = -4; i <= 4; i++) {
        const rise = (1 - Math.abs(i) * .12) * splash * (.5 - splash) * 270;
        box(hookX + i * 11 * splash, water - rise, 2, 2, i % 2 ? '#fff' : '#aaffff');
      }
    }
  }
  return { resize, paint };
}
