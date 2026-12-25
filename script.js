const projects = [
  {
    id: 'mollecul',
    title: 'Mollecul',
    icon: 'market',
    summary: 'Machine learning · Real estate',
    heading: 'Mollecul — AI-Powered Real Estate Market Analyzer',
    context: 'UT Dallas Senior Capstone',
    dates: 'January–May 2026',
    description: 'During my final semester at UT Dallas, my team and I developed Mollecul to help homebuyers make more informed decisions about real estate. The platform uses machine learning to estimate property values, forecast market trends and assess risks based on property, socioeconomic and environmental data.',
    overview: [
      ['My role · Frontend Developer', 'I helped design and develop the frontend using Streamlit and React Bits, making complex real estate data and machine learning predictions easier to explore through an interactive map and property search interface.']
    ],
    technologies: ['Python', 'Streamlit', 'React Bits', 'Folium', 'XGBoost', 'Pandas', 'NumPy', 'SciPy'],
    details: [
      ['Property search', 'Our map covers over 100 Dallas–Fort Worth ZIP codes. Enter an address and the map zooms in to show nearby listings, median prices and local market statistics.'],
      ['Valuation and forecasting', 'We used two XGBoost models. One estimates a home’s current value. The other uses macroeconomic indicators and local market data to forecast its value six months ahead.'],
      ['Understanding the estimate', 'We grouped the model’s inputs so buyers could see how each group influenced the estimate.'],
      ['Data sources', 'ATTOM, Yahoo Finance, NOAA and BLS']
    ],
    images: [
      ['home.png', 'Application homepage'],
      ['property-map.png', 'Interactive DFW property map and market statistics']
    ]
  },
  {
    id: 'fluid',
    title: 'Embedded Fluid Simulation System',
    icon: 'fluid',
    summary: 'Raspberry Pi · Hardware',
    context: 'Sponsored by Solventum',
    dates: 'October 2024–November 2025',
    description: 'How does sweat affect the way medical tape sticks to skin? As part of SWE-MATCH at UT Dallas, my team and I worked on a project sponsored by Solventum to answer that question. We developed a benchtop system that simulates perspiration, allowing researchers to test medical adhesives under controlled conditions.',
    overview: [
      ['My role', 'I built the pump controls, wrote Python scripts to collect and visualize sensor readings, and trained models to predict how much force it takes to peel off an adhesive.'],
      ['What we found', 'The relationship between bench and clinical results varied by adhesive. Adhesive A showed the strongest correlation (r = 0.988), while Adhesive D showed a weak negative correlation (r = −0.201).']
    ],
    technologies: ['Python', 'Flask', 'Raspberry Pi', 'pySerial', 'pandas', 'NumPy', 'scikit-learn', 'CatBoost', 'XGBoost'],
    details: [
      ['Remote pump control', 'I designed a Flask interface so researchers on the same network could adjust the flow rate. A Raspberry Pi relayed commands to the syringe pump over a serial connection.'],
      ['Sensor data', 'I cleaned and plotted sensor readings in Python and worked with the electrical and biomedical engineering teams to align the models with the hardware.'],
      ['Modeling adhesive wear', 'I compared decision trees, CatBoost and XGBoost for peel force prediction. We also examined how wear time, sebum and saline exposure affected how long different tapes stayed attached.']
    ],
    images: [
      ['architecture.png', 'Raspberry Pi, sensors and syringe pump connections'],
      ['adhesive-correlations.jpg', 'Correlation and consistency across six adhesives'],
      ['model-comparison.png', 'Training and test scores with random forest predictions'],
      ['residuals.png', 'Predictions and residuals for four regression models']
    ],
    deck: 'Final presentation'
  },
  {
    id: 'opensearch',
    title: 'OpenSearch Diagnostic Chatbot',
    icon: 'cloud',
    summary: 'AWS · AI',
    context: 'AWS internship capstone',
    dates: 'August 2025',
    description: 'When an OpenSearch cluster turns yellow or red, where do you start? During my AWS internship, I built a chatbot that used live cluster metrics to walk users through the next steps.',
    overview: [
      ['My role', 'I connected the chatbot to OpenSearch and CloudWatch and wrote separate troubleshooting flows for yellow and red clusters. When the checks didn’t point to a clear cause, the bot could call Claude through Amazon Bedrock.'],
      ['The demo', 'Users could check metrics and follow recovery steps in the same chat. The live demo went offline when AWS retired the internship resources.']
    ],
    technologies: ['Amazon Lex', 'AWS Lambda', 'Amazon OpenSearch Service', 'Amazon CloudWatch', 'Amazon Bedrock', 'AWS IAM'],
    details: [
      ['From chat to metrics', 'I used Lex to send requests to Lambda. The function checked cluster health, nodes and shard allocation in OpenSearch and pulled metrics from CloudWatch. IAM controlled access.'],
      ['Yellow cluster', 'The bot checked storage, replica availability and node health to narrow down why replicas were unassigned.'],
      ['Red cluster', 'For red clusters, the bot looked for dropped nodes, low disk space and configuration problems.']
    ],
    images: [
      ['architecture.png', 'Chatbot architecture and AWS service connections'],
      ['yellow-cluster.png', 'Yellow cluster troubleshooting flowchart'],
      ['red-cluster.jpg', 'Red cluster recovery flowchart']
    ],
    note: 'I recreated these flows from what I learned during my internship. They contain no internal AWS documentation.',
    deck: 'Capstone demo',
    repo: 'https://github.com/PriSurisetty/OpenSearch-Diagnostic-Chatbot'
  }
];

const desktop = document.querySelector('.desktop');
const tasks = document.querySelector('#tasks');
const menu = document.querySelector('#desktop-menu');
const toggle = document.querySelector('#menu-toggle');
const windows = new Map();
const phoneLayout = matchMedia(document.querySelector('#phone-layout').getAttribute('media'));
let layer = 2;

function addSections(container, sections = []) {
  for (const [heading, text] of sections) {
    const title = document.createElement('h3');
    const paragraph = document.createElement('p');
    title.textContent = heading;
    paragraph.textContent = text;
    container.append(title, paragraph);
  }
}

function addProjectContent(panel, project) {
  addSections(panel.querySelector('.overview'), project.overview);
  addSections(panel.querySelector('.technical'), project.details);
  const links = panel.querySelector('.project-links');
  panel.querySelector('.overview').append(links);
  const base = 'assets/projects/' + project.id + '/';
  if (project.deck) {
    const deck = document.createElement('a');
    deck.textContent = project.deck + ' (PDF) ↗';
    deck.href = base + 'presentation.pdf';
    links.append(deck);
  }
  if (project.repo) {
    const repo = document.createElement('a');
    repo.href = project.repo;
    repo.textContent = 'GitHub ↗';
    links.append(repo);
  }
  if (!project.images) return;

  const gallery = panel.querySelector('.gallery');
  for (const [file, caption] of project.images) {
    const figure = document.createElement('figure');
    const link = document.createElement('a');
    const image = document.createElement('img');
    image.loading = 'lazy';
    image.src = link.href = base + file;
    image.alt = caption;
    const label = document.createElement('figcaption');
    label.textContent = caption + ' ↗';
    link.append(image);
    figure.append(link, label);
    gallery.append(figure);
  }
  if (project.note) gallery.insertAdjacentText('afterbegin', project.note);
  for (const link of panel.querySelectorAll('a')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
}

function enableTabs(panel) {
  const tabs = [...panel.querySelectorAll('[role="tab"]')];
  const pages = panel.querySelectorAll('[role="tabpanel"]');
  function select(index) {
    tabs.forEach((tab, i) => {
      const selected = index === i;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      pages[i].hidden = !selected;
    });
    panel.querySelector('.window-content').scrollTop = 0;
  }
  tabs.forEach((tab, i) => {
    tab.id = panel.id + '-tab-' + i;
    pages[i].id = panel.id + '-page-' + i;
    pages[i].tabIndex = 0;
    tab.setAttribute('aria-controls', pages[i].id);
    pages[i].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });
  if (tabs.length) select(0);
}

// Preserve the top-left corner as the centered window changes size.
function enableResize(panel) {
  const grip = panel.querySelector('.resize-grip');
  let start;
  function resize(rect, dx, dy) {
    const bottom = document.querySelector('.taskbar').getBoundingClientRect().top;
    const width = Math.min(innerWidth - rect.left, Math.max(300, rect.width + dx));
    const height = Math.min(bottom - rect.top, Math.max(245, rect.height + dy));
    panel.style.setProperty('--panel-width', width + 'px');
    panel.style.setProperty('--panel-height', height + 'px');
    panel.style.translate = '';
    const centered = panel.getBoundingClientRect();
    panel.style.translate = (rect.left - centered.left) + 'px ' + (rect.top - centered.top) + 'px';
  }
  grip.addEventListener('pointerdown', event => {
    if (event.button) return;
    start = { rect: panel.getBoundingClientRect(), x: event.clientX, y: event.clientY };
    grip.setPointerCapture(event.pointerId);
  });
  grip.addEventListener('pointermove', event => {
    if (start) resize(start.rect, event.clientX - start.x, event.clientY - start.y);
  });
  grip.addEventListener('lostpointercapture', () => { start = null; });
  grip.addEventListener('keydown', event => {
    const delta = { ArrowUp: [0, -20], ArrowDown: [0, 20], ArrowLeft: [-20, 0], ArrowRight: [20, 0] }[event.key];
    if (!delta) return;
    event.preventDefault();
    resize(panel.getBoundingClientRect(), ...delta);
  });
}

// Both lists open the same persistent instance of each project.
for (const project of projects) {
  const panel = document.querySelector('#project-detail').content.firstElementChild.cloneNode(true);
  panel.id = project.id + '-window';
  panel.dataset.title = project.title;
  panel.querySelector('.project-context').textContent = project.context;
  panel.querySelector('h2').textContent = project.heading ?? project.title;
  panel.querySelector('.project-date').textContent = project.dates;
  panel.querySelector('.intro-copy').textContent = project.description;
  for (const technology of project.technologies) {
    const item = document.createElement('li');
    item.textContent = technology;
    panel.querySelector('ul').append(item);
  }

  const row = document.createElement('button');
  row.className = 'project-item';
  row.dataset.action = project.id;
  row.innerHTML = `<span class="project-symbol ${project.icon}" aria-hidden="true"><i></i></span>
    <span><strong>${project.title}</strong><small>${project.summary}</small></span>
    <span class="open-arrow" aria-hidden="true">↗</span>`;
  if (project.icon === 'market') row.firstElementChild.innerHTML = '<i></i><i></i><i></i>';
  addProjectContent(panel, project);
  desktop.append(panel);
  document.querySelector('.quick-body').append(row);
  const file = row.cloneNode(true);
  file.querySelector('small').textContent = project.dates;
  document.querySelector('#project-files').append(file);
}

function bringForward(panel) {
  panel.style.zIndex = ++layer;
  for (const [item, tab] of windows) {
    item.classList.toggle('is-active', item === panel);
    tab.classList.toggle('active', item === panel);
  }
}

// Animate scale separately from the drag offset and Selected work transform.
const windowMotion = new WeakMap();

function animateWindow(panel, action, complete) {
  const previous = windowMotion.get(panel);
  previous?.cancel();
  windowMotion.delete(panel);
  if (!panel.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    complete?.();
    return;
  }

  const opening = action === 'open';
  const minimizing = action === 'minimize';
  const visible = { opacity: 1, scale: 1 };
  const faded = { opacity: 0, scale: minimizing ? .82 : .96 };
  const frames = opening ? [faded, visible] : [visible, faded];
  if (minimizing) {
    for (const frame of frames) frame.transformOrigin = '50% 100%';
  }
  const animation = panel.animate(frames, {
    duration: opening ? 170 : 125,
    easing: opening ? 'ease-out' : 'ease-in'
  });
  windowMotion.set(panel, animation);
  animation.onfinish = () => {
    if (windowMotion.get(panel) !== animation) return;
    windowMotion.delete(panel);
    complete?.();
  };
}

function openWindow(panel) {
  const entering = panel.hidden || windowMotion.has(panel);
  const tab = windows.get(panel);
  panel.hidden = tab.hidden = false;
  if (entering) animateWindow(panel, 'open');
  bringForward(panel);
  panel.focus({ preventScroll: true });
  if (phoneLayout.matches || panel.matches('.floating, .maximized')) {
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  } else if (matchMedia('(max-width: 850px)').matches) {
    panel.scrollIntoView({ block: 'start' });
  }
}

function maximize(panel, expanded) {
  panel.classList.toggle('maximized', expanded);
  const button = panel.querySelector('[data-window="maximize"]');
  button.textContent = expanded ? '❐' : '□';
  button.ariaLabel = (expanded ? 'Restore ' : 'Maximize ') + panel.dataset.title;
}

function hideWindow(panel, close) {
  animateWindow(panel, close ? 'close' : 'minimize', () => finishHiding(panel, close));
}

function finishHiding(panel, close) {
  panel.hidden = true;
  const tab = windows.get(panel);
  tab.hidden = close;
  const wasActive = tab.classList.contains('active');
  tab.classList.remove('active');
  panel.classList.remove('is-active');
  if (close) {
    maximize(panel, false);
    panel.style.translate = '';
    panel.lastElementChild.scrollTop = 0;
    const firstTab = panel.querySelector('[role="tab"]');
    if (firstTab) firstTab.click();
  }
  if (!wasActive) return;
  const next = [...windows.keys()].filter(item => !item.hidden)
    .sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
  if (next) {
    bringForward(next);
    if (phoneLayout.matches) windows.get(next).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  (next || toggle).focus({ preventScroll: true });
}

function enableDrag(panel, bar) {
  let drag;
  bar.addEventListener('pointerdown', event => {
    if (event.button || event.target.closest('button') || panel.matches('.maximized') ||
        !matchMedia('(min-width: 851px) and (pointer: fine)').matches) return;
    const rect = panel.getBoundingClientRect();
    const [x, y] = panel.style.translate.split(' ').map(parseFloat);
    drag = { rect, x: x || 0, y: y || 0, startX: event.clientX, startY: event.clientY };
    bar.setPointerCapture(event.pointerId);
  });
  bar.addEventListener('pointermove', event => {
    if (!drag) return;
    const { rect, x, y, startX, startY } = drag;
    const dx = Math.max(-rect.left, Math.min(innerWidth - rect.right, event.clientX - startX));
    const dy = Math.max(-rect.top, Math.min(desktop.clientHeight - rect.bottom, event.clientY - startY));
    panel.style.translate = `${x + dx}px ${y + dy}px`;
  });
  bar.addEventListener('lostpointercapture', () => { drag = null; });
  window.addEventListener('resize', () => { panel.style.translate = ''; });
}

for (const panel of document.querySelectorAll('.glass-window')) {
  const title = panel.dataset.title;
  const bar = document.querySelector('#window-header').content.firstElementChild.cloneNode(true);
  bar.querySelector('.window-title span:last-child').textContent = title;
  if (panel.id !== 'home-window') bar.querySelector('.tiny-orb').classList.add('green');
  panel.prepend(bar);
  panel.tabIndex = -1;
  panel.setAttribute('aria-label', title);
  const tab = document.createElement('button');
  tab.className = 'task-tab';
  tab.title = tab.ariaLabel = title;
  tab.hidden = panel.hidden;
  tab.innerHTML = '<span class="tiny-orb"></span><span></span>';
  tab.lastElementChild.textContent = title;
  tab.addEventListener('click', () => openWindow(panel));
  tasks.append(tab);
  tab.setAttribute('aria-controls', panel.id);
  windows.set(panel, tab);

  panel.addEventListener('pointerdown', () => {
    // Stop scaling before drag or resize reads the window bounds.
    windowMotion.get(panel)?.cancel();
    windowMotion.delete(panel);
    bringForward(panel);
  }, { capture: true });
  panel.addEventListener('focusin', () => {
    if (!tab.classList.contains('active')) bringForward(panel);
  });
  for (const button of bar.querySelectorAll('button')) {
    const action = button.dataset.window;
    button.ariaLabel = action[0].toUpperCase() + action.slice(1) + ' ' + title;
    button.addEventListener('click', () => {
      if (action === 'maximize') maximize(panel, !panel.classList.contains('maximized'));
      else hideWindow(panel, action === 'close');
    });
  }
  enableTabs(panel);
  if (panel.querySelector('.resize-grip')) enableResize(panel);
  enableDrag(panel, bar);
}
bringForward(document.querySelector('#home-window'));

// Rotation can narrow the task strip while a game or project stays open.
window.addEventListener('resize', () => {
  if (phoneLayout.matches) {
    tasks.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
});

function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (toggle.contains(event.target)) return;
  setMenu(false);
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  if (action === 'contact') location.href = 'mailto:prisurisetty@gmail.com';
  else openWindow(document.getElementById(action + '-window'));
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!menu.hidden) {
    setMenu(false);
    toggle.focus();
    return;
  }
  const active = [...windows].find(([, tab]) => tab.classList.contains('active'))?.[0];
  if (active?.matches('.maximized')) maximize(active, false);
  else if (active?.matches('.floating')) hideWindow(active, true);
});

const clock = document.querySelector('#clock');
function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
updateClock();
setInterval(updateClock, 1000);
