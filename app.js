/* =============================================
   EARLYBIRD — app.js
   ============================================= */

// ==============================
// DATA
// ==============================
const JOBS = [
  {
    id: 1, emoji: '💻', bg: '#e8e3ff',
    title: 'Desarrollador Junior', company: 'Kushki', location: 'Quito',
    type: 'Tiempo completo', salary: '$600–800',
    tags: ['React', 'Node.js', 'Sin exp.'],
    careers: ['Ing. en Sistemas', 'Computación', 'Software'],
    desc: 'Únete a nuestro equipo de desarrollo. Trabajarás con tecnologías modernas como React y Node.js. Ofrecemos mentoría y plan de crecimiento desde el primer día.',
    schedule: 'Lunes a viernes, 9am–6pm',
    msg: '¡Hola! Vimos tu perfil y nos pareció muy interesante para la posición de Desarrollador Junior. ¿Te gustaría agendar una llamada esta semana? 😊'
  },
  {
    id: 2, emoji: '📣', bg: '#fde8ff',
    title: 'Asistente de Marketing', company: 'TvT Digital', location: 'Remoto',
    type: 'Medio tiempo', salary: '$350–450',
    tags: ['Social Media', 'Canva', 'Sin exp.'],
    careers: ['Marketing', 'Comunicación', 'Diseño'],
    desc: 'Apoya a nuestro equipo de marketing digital creando contenido, gestionando redes sociales y analizando métricas de campañas.',
    schedule: 'Lunes, miércoles y viernes, 8am–1pm',
    msg: '¡Bienvenida a TvT Digital! Revisamos tu perfil y creemos que encajas perfectamente con nosotros. ¿Hablamos?'
  },
  {
    id: 3, emoji: '📊', bg: '#e8fff0',
    title: 'Analista de Datos Jr.', company: 'Banco Pichincha', location: 'Quito',
    type: 'Tiempo completo', salary: '$700–950',
    tags: ['Excel', 'SQL', 'Python'],
    careers: ['Estadística', 'Matemáticas', 'Economía'],
    desc: 'Apoya en la generación de reportes e insights de negocio. Ideal para recién graduados con curiosidad por los datos y el sector financiero.',
    schedule: 'Lunes a viernes, 8am–5pm',
    msg: 'Gracias por tu interés en Banco Pichincha. Hemos revisado tu perfil y te invitamos a conocer más sobre la vacante. 👋'
  },
  {
    id: 4, emoji: '🎨', bg: '#fff3e0',
    title: 'Diseñador UI/UX Jr.', company: 'Novatek', location: 'Remoto',
    type: 'Tiempo completo', salary: '$550–750',
    tags: ['Figma', 'Prototipos', 'Sin exp.'],
    careers: ['Diseño Gráfico', 'Multimedia', 'Interacción'],
    desc: 'Diseña interfaces intuitivas para nuestros productos digitales. Recibirás entrenamiento en metodologías ágiles y diseño centrado en el usuario.',
    schedule: 'Horario flexible, 40h/semana',
    msg: '¡Hola! En Novatek buscamos talento fresco como el tuyo. ¿Conversamos sobre la posición de Diseñador UI/UX Jr.?'
  },
  {
    id: 5, emoji: '🤝', bg: '#e3f2fd',
    title: 'Asistente de RRHH', company: 'El Rosado', location: 'Guayaquil',
    type: 'Pasantía', salary: '$350',
    tags: ['Office', 'Comunicación', 'Pasantía'],
    careers: ['Psicología', 'Administración', 'RRHH'],
    desc: 'Apoya en procesos de selección, inducción y bienestar laboral. Aprenderás sobre gestión del talento humano en una empresa líder del retail ecuatoriano.',
    schedule: 'Lunes a viernes, 9am–5pm',
    msg: '¡Hola! Nos alegra tu interés en El Rosado. Esta pasantía es ideal para iniciar tu carrera en RRHH. ¿Quieres saber más detalles? 😊'
  }
];

const ALL_RESULTS = [
  ...JOBS,
  { id: 6, emoji: '📱', bg: '#fce4ec', title: 'Community Manager', company: 'Agencia Pixul', location: 'Remoto', type: 'Medio tiempo', salary: '$300–400', tags: ['Instagram', 'TikTok', 'Sin exp.'] },
  { id: 7, emoji: '🔬', bg: '#e8f5e9', title: 'Asistente de Investigación', company: 'FLACSO Ecuador', location: 'Quito', type: 'Pasantía', salary: '$250', tags: ['Word', 'Excel', 'Investigación'] },
  { id: 8, emoji: '🎯', bg: '#fff9c4', title: 'Vendedor Junior', company: 'Seguros Equinoccial', location: 'Guayaquil', type: 'Tiempo completo', salary: '$500+com.', tags: ['Ventas', 'CRM', 'Sin exp.'] }
];

// ==============================
// STATE
// ==============================
let chats = [];
let currentChatId = null;
let isAnimating = false;
let pullDeltaX = 0;
let activeFilter = 'todos';
let cardsRendered = false;

let profile = {
  name: 'Camila Torres',
  career: 'Ingeniería en Sistemas',
  bio: '',
  skills: [],
  cvName: '',
  photoSrc: ''
};

// ==============================
// NAVIGATION
// ==============================
function showPage(pageId, navBtn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  if (navBtn) navBtn.classList.add('active');

  if (pageId === 'swipe')   initSwipePage();
  if (pageId === 'chats')   renderChats();
  if (pageId === 'search')  renderResults();
  if (pageId === 'profile') renderProfileView();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => showPage(btn.dataset.page, btn));
});

// ==============================
// SWIPE PAGE
// ==============================
function initSwipePage() {
  if (cardsRendered) return;
  cardsRendered = true;
  const area = document.getElementById('cards-area');

  const toShow = JOBS.filter(j => !chats.find(c => c.jobId === j.id));
  if (!toShow.length) {
    document.getElementById('empty-msg').style.display = 'block';
    updateCount();
    return;
  }

  toShow.slice().reverse().forEach(job => {
    const card = buildCard(job);
    area.insertBefore(card, area.firstChild);
  });

  setupDragListeners();
  updateCount();
}

function buildCard(job) {
  const el = document.createElement('article');
  el.className = 'swipe-card';
  el.dataset.id = job.id;
  el.innerHTML = `
    <div class="card-inner" id="inner-${job.id}">
      <div class="card-front">
        <div class="choice-label nope">NOPE</div>
        <div class="choice-label like">LIKE</div>
        <div class="card-img" style="background:linear-gradient(135deg,${job.bg} 0%,#c8c0ff 100%);">
          <span style="font-size:68px;">${job.emoji}</span>
        </div>
        <div class="card-body">
          <div class="card-company">
            <div class="comp-logo">${job.emoji}</div>
            ${job.company} · ${job.location}
          </div>
          <div class="card-title">${job.title}</div>
          <div class="card-tags">
            ${job.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
            <span class="card-tag">${job.type}</span>
            <span class="card-tag">${job.salary}</span>
          </div>
          <div class="tap-hint">Toca para ver más detalles 👆</div>
        </div>
      </div>
      <div class="card-back">
        <div class="card-back-content">
          <button class="flip-back-btn" data-flip="${job.id}">← Volver</button>
          <div class="back-header">
            <div class="back-logo" style="background:${job.bg};">${job.emoji}</div>
            <div>
              <h3>${job.title}</h3>
              <p>${job.company} · ${job.location}</p>
            </div>
          </div>
          <div class="back-section"><h5>Descripción</h5><p>${job.desc}</p></div>
          <div class="back-section"><h5>Horario</h5><p>${job.schedule}</p></div>
          <div class="back-section"><h5>Salario</h5><p>${job.salary} / mes</p></div>
          <div class="back-section"><h5>Modalidad</h5><p>${job.type}</p></div>
          <div class="back-section"><h5>Carreras afines</h5>
            <div class="pill-row">${job.careers.map(c => `<span class="back-pill">${c}</span>`).join('')}</div>
          </div>
          <div class="back-section"><h5>Skills</h5>
            <div class="pill-row">${job.tags.map(t => `<span class="back-pill">${t}</span>`).join('')}</div>
          </div>
        </div>
      </div>
    </div>`;

  // flip-back button
  el.querySelector('[data-flip]').addEventListener('click', e => {
    e.stopPropagation();
    const inner = document.getElementById('inner-' + job.id);
    if (inner) inner.classList.remove('flipped');
  });

  return el;
}

function getTopCard() {
  return document.querySelector('#cards-area .swipe-card:first-child');
}

function updateCount() {
  const n = document.querySelectorAll('#cards-area .swipe-card').length;
  document.getElementById('card-count').textContent = n + (n === 1 ? ' oferta' : ' ofertas');
  if (!n) document.getElementById('empty-msg').style.display = 'block';
}

function animateCard(card, dir, callback) {
  card.classList.add(dir === 'right' ? 'go-right' : 'go-left');
  setTimeout(() => {
    card.remove();
    updateCount();
    if (callback) callback();
    isAnimating = false;
  }, 350);
}

function doLike(jobId) {
  const job = JOBS.find(j => j.id === jobId);
  if (!job || chats.find(c => c.jobId === jobId)) return;
  chats.unshift({
    jobId,
    job,
    messages: [{ from: 'recv', text: job.msg, time: timeStr() }]
  });
  showToast('¡Match! 🎉 Tienes un nuevo chat');
}

// Button actions
document.getElementById('btn-like').addEventListener('click', () => {
  const card = getTopCard();
  if (!card || isAnimating) return;
  isAnimating = true;
  animateCard(card, 'right', () => doLike(parseInt(card.dataset.id)));
});

document.getElementById('btn-nope').addEventListener('click', () => {
  const card = getTopCard();
  if (!card || isAnimating) return;
  isAnimating = true;
  animateCard(card, 'left', null);
});

// ==============================
// DRAG LOGIC
// ==============================
function setupDragListeners() {
  const area = document.getElementById('cards-area');
  area.addEventListener('mousedown', onDragStart);
  area.addEventListener('touchstart', onDragStart, { passive: true });
}

function onDragStart(e) {
  if (isAnimating) return;
  const card = e.target.closest('.swipe-card');
  if (!card) return;

  // if back is shown, let scroll work
  const inner = document.getElementById('inner-' + card.dataset.id);
  if (inner && inner.classList.contains('flipped')) return;

  const startX = e.pageX ?? e.touches[0].pageX;
  const startY = e.pageY ?? e.touches[0].pageY;
  let moved = false;

  function onMove(ev) {
    const cx = ev.pageX ?? ev.touches[0].pageX;
    const cy = ev.pageY ?? ev.touches[0].pageY;
    const dx = cx - startX;
    const dy = cy - startY;
    if (!moved && Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
    moved = true;
    isAnimating = true;
    pullDeltaX = dx;
    const deg = pullDeltaX / 14;
    card.style.transform = `translateX(${pullDeltaX}px) rotate(${deg}deg)`;
    const op = Math.min(Math.abs(pullDeltaX) / 90, 1);
    const goR = pullDeltaX > 0;
    card.querySelector('.choice-label.like').style.opacity = goR ? op : 0;
    card.querySelector('.choice-label.nope').style.opacity = goR ? 0 : op;
  }

  function onEnd() {
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onEnd);
    document.removeEventListener('touchmove', onMove);
    document.removeEventListener('touchend', onEnd);

    if (!moved) {
      // tap = flip
      const id = parseInt(card.dataset.id);
      const inner = document.getElementById('inner-' + id);
      if (inner) inner.classList.toggle('flipped');
      isAnimating = false;
      pullDeltaX = 0;
      return;
    }

    const decided = Math.abs(pullDeltaX) >= 80;
    if (decided) {
      const goRight = pullDeltaX > 0;
      animateCard(card, goRight ? 'right' : 'left', goRight ? () => doLike(parseInt(card.dataset.id)) : null);
    } else {
      card.style.transition = 'transform .3s ease';
      card.style.transform = '';
      card.querySelector('.choice-label.like').style.opacity = 0;
      card.querySelector('.choice-label.nope').style.opacity = 0;
      setTimeout(() => { card.style.transition = ''; isAnimating = false; }, 310);
    }
    pullDeltaX = 0;
  }

  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseup', onEnd);
  document.addEventListener('touchmove', onMove, { passive: true });
  document.addEventListener('touchend', onEnd, { passive: true });
}

// ==============================
// CHATS
// ==============================
function renderChats() {
  const matchRow = document.getElementById('matches-row');
  const chatList = document.getElementById('chat-list');
  matchRow.innerHTML = '';
  chatList.innerHTML = '';

  if (!chats.length) {
    chatList.innerHTML = '<div style="text-align:center;color:#aaa;font-size:12px;padding:40px 20px;line-height:1.8;">Aún no tienes chats.<br/>¡Desliza y da like a empleos<br/>para hacer match! 💙</div>';
    return;
  }

  chats.forEach(c => {
    // Match avatar
    const av = document.createElement('div');
    av.className = 'match-avatar';
    av.innerHTML = `<div class="match-ring"><div class="match-ring-inner" style="background:${c.job.bg};">${c.job.emoji}</div></div><span>${c.job.company}</span>`;
    av.addEventListener('click', () => openChat(c.jobId));
    matchRow.appendChild(av);

    // Chat list item
    const last = c.messages[c.messages.length - 1];
    const item = document.createElement('div');
    item.className = 'chat-item';
    item.innerHTML = `
      <div class="chat-avatar" style="background:${c.job.bg};">${c.job.emoji}</div>
      <div class="chat-info">
        <h4>${c.job.company}</h4>
        <p>${last.text}</p>
      </div>
      <div class="chat-meta">
        <span class="chat-time">${last.time}</span>
        <div class="unread-dot"></div>
      </div>`;
    item.addEventListener('click', () => openChat(c.jobId));
    chatList.appendChild(item);
  });
}

function openChat(jobId) {
  const chat = chats.find(c => c.jobId === jobId);
  if (!chat) return;
  currentChatId = jobId;
  document.getElementById('cw-logo').textContent = chat.job.emoji;
  document.getElementById('cw-name').textContent = chat.job.company;
  document.getElementById('cw-sub').textContent = chat.job.title + ' · Online';
  renderMessages(chat);
  document.getElementById('chat-window').classList.add('open');
}

document.getElementById('close-chat').addEventListener('click', () => {
  document.getElementById('chat-window').classList.remove('open');
  currentChatId = null;
  renderChats();
});

function renderMessages(chat) {
  const box = document.getElementById('messages');
  box.innerHTML = '';
  chat.messages.forEach(m => {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="msg ${m.from}">${m.text}</div>
      <div class="msg-time ${m.from === 'sent' ? 'right' : ''}">${m.time}</div>`;
    box.appendChild(wrap);
  });
  box.scrollTop = box.scrollHeight;
}

function sendMsg() {
  const inp = document.getElementById('chat-input');
  const text = inp.value.trim();
  if (!text || !currentChatId) return;
  const chat = chats.find(c => c.jobId === currentChatId);
  if (!chat) return;
  chat.messages.push({ from: 'sent', text, time: timeStr() });
  inp.value = '';
  renderMessages(chat);
  setTimeout(() => {
    chat.messages.push({ from: 'recv', text: '¡Gracias por tu mensaje! Nos pondremos en contacto pronto. 😊', time: timeStr() });
    if (currentChatId === chat.jobId) renderMessages(chat);
  }, 1200);
}

document.getElementById('send-btn').addEventListener('click', sendMsg);
document.getElementById('chat-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMsg();
});

// ==============================
// SEARCH
// ==============================
function renderResults() {
  const grid = document.getElementById('results-grid');
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  const filtered = ALL_RESULTS.filter(j => {
    const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.join(' ').toLowerCase().includes(q);
    const matchF = activeFilter === 'todos' || j.type === activeFilter;
    return matchQ && matchF;
  });

  grid.innerHTML = '';
  if (!filtered.length) {
    grid.innerHTML = '<div style="text-align:center;color:#aaa;font-size:12px;padding:40px;">No se encontraron resultados 😕</div>';
    return;
  }
  filtered.forEach(j => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <div class="result-top">
        <div class="result-logo" style="background:${j.bg};">${j.emoji}</div>
        <div>
          <h4>${j.title}</h4>
          <div class="co">${j.company} · ${j.location}</div>
        </div>
      </div>
      <div class="result-bottom">
        ${j.tags.slice(0, 2).map(t => `<span class="r-tag">${t}</span>`).join('')}
        <span class="r-tag">${j.type}</span>
        <span class="r-sal">${j.salary}</span>
      </div>`;
    grid.appendChild(card);
  });
}

document.getElementById('search-input').addEventListener('input', renderResults);

document.querySelectorAll('.filter-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('on'));
    chip.classList.add('on');
    activeFilter = chip.dataset.filter;
    renderResults();
  });
});

// ==============================
// PROFILE
// ==============================
let editMode = false;

function renderProfileView() {
  document.getElementById('view-name').textContent = profile.name || 'Sin nombre';
  document.getElementById('view-career').textContent = profile.career || 'Sin carrera registrada';
  document.getElementById('view-bio').textContent = profile.bio || 'Sin descripción aún.';
  document.getElementById('greeting-name').textContent = '¡Hola, ' + (profile.name.split(' ')[0] || 'tú') + '!';

  // Photo
  const viewPhoto = document.getElementById('view-photo');
  const editPhotoPreview = document.getElementById('edit-photo-preview');
  const homeAvatar = document.getElementById('home-avatar');
  if (profile.photoSrc) {
    viewPhoto.innerHTML = `<img src="${profile.photoSrc}" alt="foto"/>`;
    editPhotoPreview.innerHTML = `<img src="${profile.photoSrc}" alt="foto"/>`;
    homeAvatar.innerHTML = `<img src="${profile.photoSrc}" alt="foto"/>`;
  } else {
    viewPhoto.innerHTML = '👤';
    editPhotoPreview.innerHTML = '👤';
    homeAvatar.innerHTML = '👤';
  }

  // Skills
  const pillsEl = document.getElementById('view-skills');
  if (profile.skills.length) {
    pillsEl.innerHTML = profile.skills.map(s => `<span class="ps-pill">${s}</span>`).join('');
  } else {
    pillsEl.innerHTML = '<span style="font-size:12px;color:#aaa;">Sin habilidades registradas.</span>';
  }

  // CV
  const cvEl = document.getElementById('view-cv');
  if (profile.cvName) {
    cvEl.innerHTML = `<div class="cv-file-row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      ${profile.cvName}
    </div>`;
  } else {
    cvEl.textContent = 'No has subido ningún CV.';
  }

  // Populate edit fields
  document.getElementById('edit-name').value = profile.name;
  document.getElementById('edit-career').value = profile.career;
  document.getElementById('edit-bio').value = profile.bio;
  document.getElementById('edit-skills').value = profile.skills.join(', ');
  if (profile.cvName) document.getElementById('cv-label').textContent = profile.cvName;
}

document.getElementById('edit-toggle-btn').addEventListener('click', () => {
  editMode = !editMode;
  document.getElementById('profile-view').style.display = editMode ? 'none' : 'block';
  document.getElementById('profile-edit').style.display = editMode ? 'block' : 'none';
  document.getElementById('edit-toggle-btn').textContent = editMode ? 'Cancelar' : 'Editar';
  if (editMode) renderProfileView();
});

document.getElementById('save-profile-btn').addEventListener('click', () => {
  profile.name   = document.getElementById('edit-name').value.trim() || profile.name;
  profile.career = document.getElementById('edit-career').value.trim();
  profile.bio    = document.getElementById('edit-bio').value.trim();
  profile.skills = document.getElementById('edit-skills').value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  editMode = false;
  document.getElementById('profile-view').style.display = 'block';
  document.getElementById('profile-edit').style.display = 'none';
  document.getElementById('edit-toggle-btn').textContent = 'Editar';
  renderProfileView();
  showToast('✅ Perfil actualizado');
});

// Photo upload
document.getElementById('photo-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    profile.photoSrc = ev.target.result;
    document.getElementById('edit-photo-preview').innerHTML = `<img src="${profile.photoSrc}" alt="foto"/>`;
  };
  reader.readAsDataURL(file);
});

// CV upload
document.getElementById('cv-input').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  profile.cvName = file.name;
  document.getElementById('cv-label').textContent = file.name;
});

// ==============================
// UTILITIES
// ==============================
function timeStr() {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}

function showToast(msg) {
  const t = document.getElementById('like-toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ==============================
// INIT
// ==============================
renderProfileView();
renderResults();