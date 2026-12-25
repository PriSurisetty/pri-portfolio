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
  // A curved back, swept dorsal fin, pale belly and upturned beak.
  const dolphin = [
    '.......................kkkkk',
    '.....................kkassk',
    '...................kkabbsk',
    '..................kabbddsk',
    '............kkkkkkabbbbdskkk',
    '.........kkklllllaaabbbbbbsskkk',
    '.......kkalllaaaaabbbbbbbbbbssskk',
    '......kalwaaaaabbbbbbbbbbbbbbbssskk',
    '.....kalaaaaaabbbbbbbbbbbbbbbbbbbssk',
    '....kalaaaaaabbbbbbbbbbbbbbbbbbbbbbskk',
    '....kaaaakkaaabbbbbbbbbbbbbbssssssbbbskk',
    '....kaaaakwkaabbbbbbbbbbsssssssssssssbbskk',
    'kkkkksssakkkasssssssssssssssssssslllllssssk',
    'kassssssssssssssssssssssssllllllllkkkkkkkkk',
    '.kkkkkkssskssllllllllllllllllkkkkk',
    '..kwwwwkkkwwwwwwwwwwwwwwkkkkk',
    '...kkkkwwwwwwwwwwwwwkkkk',
    '.......kkkkkkkkkkkkk'
  ];
  const flukes = [
    '........kkk','......kkabk','....kkabdk','...kabbddk',
    '..kabbddk','.kbbdddk','kbbdddk','kssbbbk',
    '.kkssbbk','...kksbbk','.....kksbk','.......kkk'
  ];

  function drawDolphin(x, y, t, direction) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(-direction, 1);
    const beat = Math.sin(t * 7);
    sprite(flukes, 15, -2 + Math.round(beat * 2), beat * 3);
    sprite(dolphin, -25, -11);
    sprite(['kkkkkk', 'kabbddkk', '.kbbdddk', '..kkdddk', '....kkkk'], -8, 3, beat * 2);
    ctx.restore();
  }

  const progress = n => Math.max(0, Math.min(n, 1));

  function splashDown(x, elapsed) {
    if (elapsed < 0) return;
    for (let i = -12; i <= 12; i++) {
      const p = progress(elapsed / (.53 + .16 * Math.cos(i * 3)));
      const rise = (23 + 14 * Math.sin(i * 4)) * 4 * p * (1 - p);
      const dx = i * p * 3.5;
      if (p < 1) {
        box(x + dx, water - rise, 3, 4, palette.l);
        box(x + dx, water - rise, 2, 2, palette.w);
        if (p < .54) line(x + dx, water - rise * .64, x + dx * .68, water, palette.a, 3);
      }
    }
    for (let i = 0; i < 3; i++) {
      const r = progress(elapsed - i * .18) * 36;
      if (!r || r >= 36) continue;
      for (const d of [-1, 1]) {
        box(x + d * r - 4, water + i * 3, 9, 1, palette.w);
        box(x + d * r - 2, water + i * 3 + 1, 5, 1, palette.s);
      }
    }
    for (let i = 0; i < 10; i++) {
      const y = water + 29 + i * 2 - elapsed * 45;
      if (y > water && elapsed > .18) {
        const bx = x + 12 * Math.sin(i * 4 + elapsed * 3);
        oval(bx, y, 2, 2, palette.l);
        oval(bx, y, 1, 1, palette.a);
        box(bx - 1, y - 1, 1, 1, palette.w);
      }
    }
  }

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

  // Offsets from the hips. Each pose has a head, two knees/feet and two
  // elbows/hands. The near hand holds the reel until the last upward tug.
  const divePoses = [
    // time  head       far leg       near leg       far arm         near arm
    [0,    [0,-17],  [14,0,15,9],  [10,0,11,9],  [6,-5,12,-7],   [6,-4,12,-6]],
    [.15,  [1,-17],  [13,1,16,9],  [10,0,11,9],  [7,-7,14,-8],   [8,-5,13,-6]],
    [.32,  [-7,-16], [12,-2,17,6], [9,-1,12,8],  [2,-10,9,-12],  [2,-5,7,-10]],
    [.46,  [-4,-17], [13,0,19,7],  [9,-2,15,6],  [5,-9,12,-10],  [5,-4,10,-8]],
    [.61,  [-8,-15], [11,-3,20,1], [10,0,16,7],  [1,-11,8,-13],  [1,-5,6,-11]],
    [.76,  [-5,-16], [12,1,20,5],  [9,1,15,9],   [4,-9,12,-10],  [4,-4,10,-8]],
    [.87,  [5,-15],  [9,3,13,10],  [4,5,5,13],   [11,-9,18,-9],  [10,-5,16,-7]],
    [1.00, [8,-15],  [2,8,-5,13],  [-7,2,-14,0], [12,-8,20,-10], [11,-5,18,-8]],
    [1.10, [6,-16],  [8,4,13,10],  [-7,5,-13,1], [12,-10,17,-17],[-4,-7,-10,-12]],
    [1.21, [2,-17],  [-7,4,-12,11],[8,2,15,-1],  [9,-5,15,-2],   [-7,-10,-11,-18]],
    [1.32, [7,-15],  [5,6,3,14],   [-7,3,-15,0], [12,-9,19,-13], [-3,-3,-10,-5]],
    [1.43, [3,-17],  [-6,5,-9,12], [7,5,13,12],  [10,-11,13,-19],[-6,-11,-9,-18]],
    [1.52, [1,-17],  [-3,6,-4,13], [5,6,6,13],   [9,-10,13,-15], [-7,-9,-12,-14]]
  ];

  function divePose(e, frames = divePoses) {
    const next = frames.findIndex(p => p[0] > e);
    if (next < 0) return frames.at(-1).slice(1);
    const a = frames[next - 1], b = frames[next];
    const u = (e - a[0]) / (b[0] - a[0]);
    return a.slice(1).map((part, i) =>
      part.map((n, j) => Math.round(n + (b[i + 1][j] - n) * u)));
  }

  function divingAngler(x, y, pose) {
    const [[dx, dy], backLeg, leg, backArm, arm] = pose;
    const shoulder = Math.round(dx * .46);
    function limb(startX, startY, [jointX, jointY, endX, endY], color, foot) {
      for (const size of [5, 3]) {
        const offset = (size - 1) / 2;
        const stroke = size === 5 ? ink : color;
        const segment = (a, b, c, d) =>
          line(a - offset, b - offset, c - offset, d - offset, stroke, size);
        segment(startX, startY, jointX, jointY);
        segment(jointX, jointY, endX, endY);
        if (foot) segment(endX, endY, endX + (endX < 0 ? -3 : 3), endY);
      }
      box(endX - 1, endY - 1, 2, 1, palette.l);
    }
    ctx.save();
    ctx.translate(x, y);
    limb(1, 0, backLeg, palette.d, true);
    limb(shoulder, -7, backArm, palette.b);
    limb(0, 0, leg, palette.b, true);
    // Shift the jacket one row at a time to lean without rotating any pixels.
    jacket.forEach((row, i) => sprite([row], -6 + Math.round(shoulder * (9 - i) / 9), i - 9));
    sprite(head, dx - 8, dy - 8);
    limb(shoulder, -6, arm, palette.a);
    ctx.restore();
  }

  function dolphinDive(hit, e, t, depth) {
    const turn = hit.speed < 0 ? .06 : 0;
    const bite = progress((e - turn) / (.15 - turn));
    const tension = progress((e - .12) / .22);
    const slide = progress((e - .35) / .51);
    const yank = progress((e - .74) / .27);
    const flight = progress((e - .86) / .66);
    const release = progress((e - 1) / .74);
    const impact = e - 1.47;
    const landing = bank + 44;
    const x = Math.round(bank - 7 + 11 * slide * slide + 40 * flight);
    const y = Math.round(water - 11 - 4 * yank - 95 * flight * (1 - flight) + 29 * flight * flight);
    const pose = divePose(e);

    // Turn toward open water, then carry the hook on the tip of the beak.
    const direction = e < turn ? -1 : 1;
    const pull = Math.min(62, width - hookX - 9);
    const mouthX = Math.round(hookX + tension * 10 + slide * 5 + yank * (pull - 15)
      + Math.max(0, e - 1.05) * 52);
    const mouthY = Math.round(depth + tension * Math.sin(e * 15) * 3 + yank * 7);
    const dolphinX = Math.round(hit.x * width / 900 * (1 - bite) + (mouthX - 23) * bite);
    const dolphinY = Math.round(hit.y * height / 600 * (1 - bite) + (mouthY - 3) * bite);

    // The handle follows the near hand until it slips free and dives tip-first.
    if (release < 1) {
      // Once released, the handle follows its own arc instead of the flailing hand.
      const hx = release ? bank + 31 + Math.round(64 * release) : x + pose[4][2];
      const hy = release ? water - 38 + Math.round(97 * release * release) : y + pose[4][3];
      const tx = Math.round(hookX + 9 * tension + 20 * yank + 42 * release);
      const ty = Math.round(water - 28 + 19 * tension + 13 * yank + 66 * release);
      const bow = (13 + 10 * tension + 4 * Math.sin(e * 23) * tension) * (1 - release);
      for (let i = hx; i <= tx; i++) {
        const p = (i - hx) / (tx - hx);
        const ry = hy + (ty - hy) * p - 4 * p * (1 - p) * bow;
        box(i, ry, 1, 2, ink);
        if (i % 13 === 0) box(i, ry, 1, 1, palette.f);
      }
      oval(hx + 2, hy + 3, 3, 3, ink);
      oval(hx + 2, hy + 3, 2, 2, palette.y);
      box(hx + 2 + Math.cos(e * 28), hy + 3 + Math.sin(e * 28), 2, 2, palette.h);
      line(tx, ty, mouthX, mouthY, ink);
      if (ty < water) {
        const floatX = tx + (mouthX - tx) * (water - ty) / (mouthY - ty);
        sprite(['.kkk.','krrrk','krrrk','kwwwk','kwwwk','.kkk.'], floatX - 2, water - 3);
      }
    }
    drawDolphin(dolphinX, dolphinY, t + e, direction);
    if (release < 1) {
      sprite(['k..k','kyyk','.kk.'], mouthX - 1, mouthY - 1);
    }
    if (flight < 1) divingAngler(x, y, pose);
    if (impact > -.06 && impact < .19) {
      const spray = progress((impact + .06) / .25);
      for (let i = -5; i <= 5; i++) {
        const rise = Math.round((9 + (i % 2) * 3) * 4 * spray * (1 - spray));
        box(landing + i * 3, water - rise, 3, rise + 2, i % 2 ? palette.l : palette.w);
      }
    }
    splashDown(landing, impact);
    if (impact > .54) {
      const rise = progress((impact - .54) / .21);
      const peek = Math.round(12 * rise + 2 * Math.sin(impact * 16));
      sprite(head.slice(0, peek), landing - 8, water - peek);
      box(landing - 10, water, 21, 1, palette.l);
      box(landing - 5, water + 1, 10, 1, palette.w);
    }
  }

  // The same joint offsets as the dive, with a different rhythm for each gag.
  const seated = divePoses[0];
  const brace = [0, [-6,-16], [12,-3,17,3], [9,0,14,7], [3,-10,9,-12], [2,-5,7,-10]];
  const reach = [0, [4,-16], [11,1,14,9], [8,2,9,10], [10,-8,16,-7], [9,-3,15,-5]];
  const jolt = [0, [-3,-18], [9,-5,17,-6], [8,-2,15,3], [-9,-10,-15,-16], [6,-11,10,-17]];
  const dazed = [0, [5,-15], [11,1,14,10], [9,1,9,10], [7,-4,12,-3], [3,-1,9,0]];
  const at = (time, pose) => [time, ...pose.slice(1)];
  const bootFrames = [
    seated, at(.34, reach), at(.62, brace), at(.78, reach), at(1.03, brace),
    at(1.17, seated), at(1.38, brace),
    [1.49, [-10,-14], [9,-3,16,-8], [7,-2,14,2], [-9,-6,-16,-9], [1,-12,4,-19]],
    [1.66, [-15,-8], [4,-8,5,-17], [8,-5,15,-10], [-10,-7,-14,-13], [-4,-12,-4,-19]],
    [1.77, [-16,-5], [8,-5,14,-12], [8,-3,17,-4], [-8,-4,-15,-3], [-1,-10,3,-15]],
    [1.87, [-15,-8], [8,-6,16,-8], [8,-3,15,-6], [-8,-7,-13,-10], [0,-8,7,-12]],
    [2.14, [-16,-5], [9,-2,16,0], [8,-1,14,3], [-6,-3,-12,-1], [0,-6,6,-7]]
  ];
  const crabFrames = [
    seated, at(.48, reach), at(.85, seated), at(1.06, brace),
    at(1.17, jolt), at(1.34, jolt), at(1.57, seated), at(1.95, reach), at(2.3, dazed)
  ];
  const shockFrames = [
    seated, at(.51, reach), at(.89, brace), at(1.13, seated),
    at(1.21, jolt), at(1.31, brace), at(1.41, jolt), at(1.51, brace),
    at(1.61, jolt), at(1.82, dazed), at(2.1, seated), at(2.46, dazed)
  ];

  // Use one path for the rod, recoiling line and traveling spark.
  function tackle(x, y, pose, endX, endY, bend, cut = 0) {
    const hand = pose[4];
    const hx = x + hand[2], hy = y + hand[3];
    const kick = Math.sin(progress(cut / .35) * Math.PI);
    const tx = hookX - Math.round(kick * 10);
    const ty = water - 29 + Math.round(bend * 15 - kick * 12);
    const bow = 13 + bend * 10 - kick * 7;
    function rod(p) {
      return [Math.round(hx + (tx - hx) * p),
        Math.round(hy + (ty - hy) * p - 4 * p * (1 - p) * bow)];
    }
    let prev = rod(0);
    for (let i = 1; i <= tx - hx; i++) {
      const point = rod(i / (tx - hx));
      line(...prev, ...point, ink, 2);
      if (i % 13 === 0) box(...point, 1, 1, palette.f);
      prev = point;
    }
    oval(hx + 2, hy + 3, 3, 3, ink);
    oval(hx + 2, hy + 3, 2, 2, palette.y);
    box(hx + 2, hy + 3, 1, 1, palette.h);
    const recoil = 1 - (1 - progress(cut / .48)) ** 2;
    const ex = Math.round(endX + (tx - endX) * recoil + 9 * kick);
    const ey = Math.round(endY + (ty + 9 - endY) * recoil);
    const midX = Math.round((tx + ex) / 2 - 12 * kick);
    const midY = Math.round((ty + ey) / 2);
    line(tx, ty, midX, midY, ink);
    line(midX, midY, ex, ey, ink);
    if (ey > water) {
      const fx = ty < water && water < midY
        ? tx + (midX - tx) * (water - ty) / (midY - ty)
        : midX + (ex - midX) * (water - midY) / (ey - midY);
      sprite(['.kkk.','krrrk','krrrk','kwwwk','kwwwk','.kkk.'], fx - 2, water - 3);
    }
    return p => p < .6
      ? [endX + (tx - endX) * p / .6, endY + (ty - endY) * p / .6]
      : rod((1 - p) / .4);
  }

  function snip(x, y, elapsed) {
    if (elapsed < 0 || elapsed > .25) return;
    const r = 4 + elapsed * 20;
    for (const d of [-1, 1]) {
      line(x + d * r, y, x + d * (r + 4), y, palette.w, 2);
      line(x + d * r, y - 4, x + d * (r + 3), y - 8, palette.y);
    }
  }

  function bootEnding(e, depth) {
    const cut = e - 1.38;
    const fall = progress(cut / .38);
    const sink = progress(cut / 1.22);
    const tug = progress((e - .32) / .27) * (1 - fall);
    const strain = tug * (.75 + .25 * Math.cos((e - .6) * 16));
    const x = bank - 7 - Math.round(10 * fall);
    const y = water - 11 - Math.round(6 * Math.sin(fall * Math.PI));
    const bx = hookX + Math.round(Math.sin(e * 11) * tug * 3 + 8 * sink);
    const by = depth + Math.round(6 * progress(e / .28) - strain * 4 + 32 * sink);
    const pose = divePose(e, bootFrames);
    tackle(x, y, pose, bx, by - 10, strain, cut);
    divingAngler(x, y, pose);
    if (e > 1.74 && e < 2.07) {
      const p = (e - 1.74) / .33;
      for (const d of [-1, 1]) {
        box(x - 12 + d * (11 + p * 6), water - 13 - 6 * Math.sin(p * Math.PI), 3, 2, palette.w);
      }
    }

    // Slide the cuff over the hook, then wind the loose line around the ankle.
    const twist = Math.sin(e * 14) * progress((e - .15) / .2) * (1 - sink);
    sprite(boot, bx - 5, by - 6, twist * 2);
    box(bx - 3, by - 5, 6, 2, ink);
    const hookY = by - Math.round(6 * progress(e / .28));
    line(bx, by - 10, bx, hookY + 1, ink);
    sprite(['k..k','kyyk','.kk.'], bx - 1, hookY);
    for (let i = 0; i < 3; i++) {
      const wrap = progress((e - .25 - i * .18) / .22);
      if (!wrap) continue;
      const left = bx - 4, top = by - 3 + i * 2;
      const from = i % 2 ? left + 8 : left;
      const to = from + (i % 2 ? -8 : 8) * wrap;
      line(from, top, to, top + 2 * wrap, i === 1 ? ink : palette.l);
      box(to, top + 2 * wrap, 1, 1, ink);
    }
    if (cut > 0) {
      line(bx, by - 7, bx + 5 * Math.sin(9 * cut), by - 10, ink);
      for (let i = 0; i < 5; i++) {
        const age = cut - .18 * i;
        if (age < 0 || age > .85) continue;
        const px = bx - 4 + 4 * Math.sin(8 * age + i);
        const py = by - 6 - age * 42;
        if (py < water + 2) continue;
        oval(px, py, 2, 2, palette.l);
        oval(px, py, 1, 1, palette.a);
        box(px - 1, py - 1, 1, 1, palette.w);
      }
    }
    snip(bx, by - 10, cut);
  }

  function crabEnding(e, depth) {
    const cut = e - 1.06;
    const grab = progress(e / .42);
    const reach = progress((e - .43) / .48);
    const flee = progress((cut - .33) / 1.04);
    const hop = Math.sin(progress(cut / .47) * Math.PI);
    const pose = divePose(e, crabFrames);
    const seat = water - 11 - Math.round(6 * hop);
    const x = hookX + Math.round(76 * flee * flee);
    const y = depth + Math.round(2 * Math.sin(e * 30) * flee);
    const pinchY = depth - 20;
    tackle(bank - 7, seat, pose, hookX, pinchY, grab * .56 * (1 - hop), cut);
    divingAngler(bank - 7, seat, pose);
    if (hop > 0) {
      sprite(['kkk','kyk','kyk','kyk','.k.','...','.k.'], bank - 22, seat - 27);
    }

    // The crab keeps the cut end, hook and all.
    const lowerY = y - 20 + Math.round(progress(cut / .3) * 6);
    line(x, lowerY, x, y - 2, ink);
    sprite(['k..k','kyyk','.kk.'], x - 1, y - 3);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const foot = x + (9 - i * 2) * side + Math.round(Math.sin(e * 29 + i * 3 + side));
        line(x + side * 4, y, foot, y + 4 + i, ink, 2);
        box(foot, y + 4 + i, 2, 1, palette.r);
      }
      const holding = side < 0;
      const amount = holding ? grab : reach;
      const retreat = holding ? 0 : progress((cut - .1) / .28);
      const clawX = x + side * Math.round(9 * (1 - amount) + 11 * retreat);
      const clawY = y - Math.round(6 + (holding ? 4 : 14) * amount - retreat * 8);
      const elbow = x + side * (9 + Math.round(2 * Math.sin(e * 13)));
      for (const size of [3, 1]) {
        const c = size === 3 ? ink : palette.r;
        const d = (size - 1) / 2;
        line(x + side * 4 - d, y - d, elbow - d, clawY + 4 - d, c, size);
        line(elbow - d, clawY + 4 - d, clawX - d, clawY + 2 - d, c, size);
      }
      const gap = holding ? 3 * (1 - progress((e - .32) / .13)) :
        4 * (1 - progress((cut + .13) / .13)) + retreat * (2 + Math.sin(19 * e));
      oval(clawX, clawY + 2, 3, 2, ink);
      oval(clawX, clawY + 2, 2, 1, palette.r);
      for (const jaw of [-1, 1]) {
        const tip = clawX + jaw * Math.round(gap);
        line(clawX + jaw * 2 - 1, clawY, tip - 1, clawY - 3, ink, 3);
        line(clawX + jaw * 2, clawY + 1, tip, clawY - 2, palette.o);
      }
    }
    sprite(shell, x - 7, y - 4);
    snip(hookX, pinchY, cut);
  }

  function jellyEnding(e, depth) {
    const wrap = progress(e / .5);
    const shock = e >= 1.14 && e < 1.67;
    const shake = shock ? Math.round(Math.sin(e * 48) * 2) : 0;
    const x = bank - 7 + shake;
    const y = water - 11 - Math.abs(shake);
    const pose = divePose(e, shockFrames);
    const path = tackle(x, y, pose, hookX, depth, wrap * .45, 0);
    divingAngler(x, y, pose);
    const bell = depth - Math.round(7 * wrap + Math.sin(e * 6));
    sprite(['k..k','kyyk','.kk.'], hookX - 1, depth);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 12; j++) {
        const curl = wrap * progress(j / 7);
        const loose = i * 4 - 6 + 1.5 * Math.sin(e * 5 + i + j * .6);
        const px = hookX + (1 - curl) * loose + curl * 3 * Math.sin(i * 2 + j * .85 + e * 3);
        box(px, bell + j - 1, 2, 2, palette.n);
        box(px, bell + j - 1, 1, 1, i % 2 ? palette.p : palette.u);
      }
    }
    sprite(jelly, hookX - 8, bell - 9);
    // Short, staggered pulses follow the actual line and curved rod into the grip.
    for (const start of [.47, .71, .94]) {
      const front = (e - start) / .7;
      if (front < 0 || front > 1.2) continue;
      let last = path(progress(front));
      for (let i = 1; i <= 10; i++) {
        const p = front - i * .02;
        if (p < 0 || p > 1) continue;
        const [px, py] = path(p);
        const d = i % 2 ? 2 : -2;
        const next = p < .6 ? [px + d, py] : [px, py + d];
        line(...last, ...next, palette.b, 2);
        line(...last, ...next, i % 3 ? palette.w : '#fff5a6');
        if (i === 3 || i === 8) {
          line(...next, px + d * 3, py - 2, palette.l);
          line(px + d * 3, py - 2, px + d * 4, py + 1, palette.w);
          box(px + d * 5, py, 2, 2, palette.y);
        }
        last = next;
      }
    }
    if (e > 1.72) {
      for (let i = 0; i < 3; i++) {
        const a = (e - 1.72) * 7 + i * Math.PI * 2 / 3;
        const sx = x + pose[0][0] + 11 * Math.cos(a);
        const sy = y + pose[0][1] - 11 + 3 * Math.sin(a);
        sprite(['..k..','.kyk.','kywyk','.kyk.','..k..'], sx - 2, sy - 2);
      }
    }
  }

  const endings = [jellyEnding, crabEnding, bootEnding];

  function angler(t, pulling, depth, hasFish) {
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
    line(x, seat - 7, hand, grip, ink, 5);
    line(x + 1, seat - 6, hand + 1, grip + 1, palette.a, 3);
    oval(hand + 3, grip + 4, 3, 3, ink);
    oval(hand + 3, grip + 4, 2, 2, palette.y);
    box(hand + 3 + Math.cos(t * 9), grip + 4 + Math.sin(t * 9), 2, 2, palette.h);

    const hx = hand, hy = grip, tx = hookX, ty = tip;
    for (let i = Math.round(hx); i <= tx; i++) {
      const p = (i - hx) / (tx - hx);
      const y = hy + (ty - hy) * p - 4 * p * (1 - p) * (hasFish ? 10 : 13);
      box(i, y, 1, 2, ink);
      if (i % 13 === 0) box(i, y, 1, 1, '#ffbe62');
    }

    line(tx, ty, hookX, depth, '#143556');
    sprite(['.kkk.','krrrk','krrrk','kwwwk','kwwwk','.kkk.'], hookX - 2, water - 3);
    if (!hasFish) {
      sprite(['k..kk','k.kok','kwkwk','.kkk.'], hookX, depth - 1);
      box(hookX + 3, depth - 2, 3, 3, ink);
      box(hookX + 3, depth - 2, 2, 2, '#ffad28');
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
    if (h.kind === 3) {
      drawDolphin(Math.round(h.x * width / 900), Math.round(h.y * height / 600), t, Math.sign(h.speed));
      return;
    }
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
      ctx.save();
      ctx.translate(x, y);
      sprite(boot, -7, -6, Math.sin(t * 3) * 2);
      ctx.restore();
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

  function paint({ time, fish, hazards, depth, target, hooked, ending, bubbles, splash }) {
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
    for (const h of hazards) {
      if (h !== ending?.hit) obstacle(h, time);
    }
    const y = Math.round(depth * height / 600);
    if (ending?.hit.kind === 3) {
      dolphinDive(ending.hit, ending.elapsed, time, y);
      return;
    }
    if (ending) {
      endings[ending.hit.kind](ending.elapsed, y);
      return;
    }
    angler(time, target < depth - 3, y, hooked);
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
