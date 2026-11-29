
import { api, auth } from '@appdeploy/client';

const projects = [
  ['XURVYNA','Entertainment','A cinematic streaming experience for movies, series and live entertainment.','https://zxh-official-movies-hub.vercel.app/'],
  ['ZXH Official Tools','Productivity','A growing collection of practical web utilities.','https://zxh-official-tools.pages.dev/'],
  ['ZXH Scam Checker','Security','A security-focused experience for checking suspicious links.','https://zxh-scam-checker.vercel.app/'],
  ['ZXH Music Player','Media','A focused music listening experience.','https://zxh-music-player.pages.dev/'],
  ['ZXH Official Mods','Downloads','A curated destination for the ZXH mods collection.','https://zxh-official-mods.pages.dev/']
];
const tools = [
  ['All Media Downloader','Media','Explore supported media download workflows.','https://zxh-official-tools.pages.dev/'],
  ['Scam Checker','Security','Review suspicious links before opening them.','https://zxh-scam-checker.vercel.app/'],
  ['Music Player','Audio','Open the ZXH music listening experience.','https://zxh-music-player.pages.dev/'],
  ['Toolkit Generator','Developer','Explore developer utilities.','https://zxh-official-tools.pages.dev/'],
  ['Islamic Portal','Community','Access Quran and Islamic resources.','https://zxh-official-tools.pages.dev/']
];
let owner = null;
const $ = (selector) => document.querySelector(selector);
const safe = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

function cards(items, kind) {
  return items.map((item, index) => `
    <article class="${kind} reveal">
      <small>${safe(item[1])} / 0${index + 1}</small>
      <div class="monogram">${safe(item[0].slice(0,2).toUpperCase())}</div>
      <h3>${safe(item[0])}</h3>
      <p>${safe(item[2])}</p>
      <a href="${safe(item[3])}" target="_blank" rel="noopener noreferrer">Explore ↗</a>
    </article>`).join('');
}

function render() {
  $('#app').innerHTML = `
    <header class="top">
      <a class="brand" href="#home"><b>Z<span>X</span>H</b><small>OFFICIAL<em>BRAND ALWAYS ZXH-OFFICIAL</em></small></a>
      <button class="menu" id="menu" aria-label="Open menu">☰</button>
      <nav id="nav">
        <a href="#home">Home</a><a href="#about">About</a><a href="#work">Projects</a>
        <a href="#tools">Tools</a><a href="#contact">Contact</a>
      </nav>
      <div class="actions"><button id="chatOpen">✦ Ask ZXH AI</button><button class="gold" id="adminOpen">Admin ↗</button></div>
    </header>
    <main>
      <section class="hero wrap" id="home">
        <div class="copy">
          <small class="eyebrow">● INDEPENDENT DIGITAL STUDIO · EST. ZXH</small>
          <label>DESIGN. DEVELOP. DELIVER.</label>
          <h1>Ideas into<br><span>digital impact.</span></h1>
          <p>We build useful digital experiences, powerful tools and products with purpose. Welcome to the official world of ZXH.</p>
          <a class="gold btn" href="#work">Explore our work ↗</a>
          <a class="btn" href="#contact">Start a project ↗</a>
          <div class="proof">BUILT WITH CURIOSITY. DRIVEN BY EXECUTION.</div>
        </div>
        <div class="visual" aria-label="Animated three-dimensional ZXH artwork">
          <div class="halo"></div><div class="rings"></div>
          <div class="cube">ZXH<small>OFFICIAL</small></div>
          <i class="float f1">✦ CREATIVE ENGINEERING</i><i class="float f2">01 / DIGITAL CRAFT</i>
        </div>
      </section>
      <div class="ticker">BUILD WITH PURPOSE　✳　THINK BEYOND LIMITS　✳　MAKE IT USEFUL　✳　BRAND ALWAYS ZXH-OFFICIAL　✳</div>
      <section class="wrap section" id="about">
        <div class="heading"><div><small>THE ZXH MINDSET / 01</small><h2>Not just another<br><span>digital name.</span></h2></div>
          <p>ZXH OFFICIAL is a growing independent digital brand focused on building accessible tools, creative products and meaningful online experiences.</p>
        </div>
        <div class="values">
          <article><b>01</b><h3>Purpose first.</h3><p>Every product starts with a real use case. Less noise, more value.</p></article>
          <article><b>02</b><h3>Built to work.</h3><p>Thoughtful details and practical engineering at every layer.</p></article>
          <article><b>03</b><h3>Made to grow.</h3><p>Flexible foundations for ideas that keep moving forward.</p></article>
        </div>
      </section>
      <section class="section dark" id="work"><div class="wrap">
        <div class="heading"><div><small>SELECTED WORK / 02</small><h2>Made real.<br><span>Made by ZXH.</span></h2></div><p>A selection of digital products and experiments from the ZXH ecosystem.</p></div>
        <div class="toolbar"><div id="projectFilters" class="filters"></div><input id="projectSearch" placeholder="⌕ Find a project" aria-label="Find a project"></div>
        <div class="cards" id="projectCards"></div>
      </div></section>
      <section class="wrap section" id="tools">
        <div class="heading"><div><small>THE TOOLBOX / 03</small><h2>Useful things.<br><span>One place.</span></h2></div><p>Explore practical tools from the ZXH ecosystem. Search by name or filter by category.</p></div>
        <div class="toolbar"><div id="toolFilters" class="filters"></div><input id="toolSearch" placeholder="⌕ Search tools" aria-label="Search tools"></div>
        <div class="cards" id="toolCards"></div>
      </section>
      <section class="manifesto"><div class="wrap"><small>THE STANDARD / 04</small><h2>Make it clear.<br>Make it <span>useful.</span><br>Make it <b>ZXH.</b></h2><a href="#contact">Have an idea? Let's build it ↗</a></div></section>
      <section class="wrap section" id="contact">
        <div class="heading"><div><small>OPEN A CONVERSATION / 05</small><h2>Have something<br><span>in mind?</span></h2></div><p>Tell us what you're working on. Share a project idea, collaboration request or just say hello.</p></div>
        <div class="contact">
          <aside><b>Z<span>X</span>H</b><h3>Let's make<br>something matter.</h3><p>Independent ideas. Real execution.</p><a href="https://t.me/zxhofficial" target="_blank" rel="noopener noreferrer">Telegram / Personal contact ↗</a></aside>
          <form id="contactForm">
            <div class="two"><label>Your name<input name="name" required maxlength="80" autocomplete="name"></label><label>Email<input name="email" type="email" required maxlength="160" autocomplete="email"></label></div>
            <label>Subject<input name="subject" required maxlength="120"></label>
            <label>Your message<textarea name="message" required minlength="10" maxlength="4000" rows="5"></textarea></label>
            <div class="end"><span id="status">Your message goes directly to the ZXH inbox.</span><button class="gold btn">Send message ↗</button></div>
          </form>
        </div>
      </section>
    </main>
    <footer class="wrap"><b>ZXH OFFICIAL</b><span>Built by ZULQARNAIN X HAIDER · © ${new Date().getFullYear()}</span>
      <a href="https://youtube.com/@zxh-official">YouTube</a><a href="https://t.me/zxhofficial">Telegram</a></footer>
    <div class="chat" id="chat"><header>✦ ZXH AI ASSISTANT <button id="chatClose">✕</button></header>
      <div id="log"><p>Hey! Ask me about ZXH projects, tools or collaboration.</p></div>
      <form id="chatForm"><input id="chatInput" placeholder="Ask anything..." required maxlength="1200"><button>➤</button></form>
    </div>
    <div class="modal" id="admin"><div class="shade" id="adminClose"></div><section><header>ZXH CONTROL ROOM <button id="adminX">✕</button></header><div id="adminBody"></div></section></div>
    <div id="toast" role="status"></div>`;
  fill('project', projects); fill('tool', tools); bind(); loadPublic();
}

function fill(kind, items) {
  const filter = $('#' + kind + 'Filters');
  const query = ($('#' + kind + 'Search')?.value || '').toLowerCase();
  const active = filter?.dataset.active || 'All';
  const categories = ['All', ...new Set(items.map(item => item[1]))];
  if (filter) filter.innerHTML = categories.map(category =>
    `<button data-cat="${safe(category)}" class="chip ${category === active ? 'active' : ''}">${safe(category)}</button>`
  ).join('');
  const selected = items.filter(item =>
    (active === 'All' || item[1] === active) && item.join(' ').toLowerCase().includes(query)
  );
  $('#' + kind + 'Cards').innerHTML = selected.length ? cards(selected, kind) : '<p class="empty">No matching items found.</p>';
  observe();
}

function notify(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function bind() {
  $('#menu').onclick = () => $('#nav').classList.toggle('open');
  $('#nav').onclick = event => { if (event.target.tagName === 'A') $('#nav').classList.remove('open'); };
  ['project','tool'].forEach(kind => {
    $('#' + kind + 'Filters').onclick = event => {
      if (event.target.dataset.cat) { $('#' + kind + 'Filters').dataset.active = event.target.dataset.cat; fill(kind, kind === 'project' ? projects : tools); }
    };
    $('#' + kind + 'Search').oninput = () => fill(kind, kind === 'project' ? projects : tools);
  });
  $('#contactForm').onsubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget, button = form.querySelector('button'), data = new FormData(form);
    button.disabled = true; button.textContent = 'Sending…';
    try {
      await api.post('/api/contact', Object.fromEntries(data));
      form.reset(); $('#status').textContent = 'Message received. Thank you!'; notify('Message received.');
    } catch { $('#status').textContent = 'Could not send. Please try again.'; notify('Message failed.'); }
    finally { button.disabled = false; button.textContent = 'Send message ↗'; }
  };
  $('#chatOpen').onclick = () => $('#chat').classList.add('open');
  $('#chatClose').onclick = () => $('#chat').classList.remove('open');
  $('#chatForm').onsubmit = async event => {
    event.preventDefault();
    const input = $('#chatInput'), message = input.value.trim(); if (!message) return; input.value = '';
    const userMessage = document.createElement('p'); userMessage.className = 'user'; userMessage.textContent = message; $('#log').append(userMessage);
    const answer = document.createElement('p'); answer.textContent = 'Thinking…'; $('#log').append(answer);
    try { answer.textContent = (await api.post('/api/assistant', {message})).data.reply; }
    catch { answer.textContent = 'Assistant unavailable. Please retry.'; }
  };
  $('#adminOpen').onclick = () => { $('#admin').classList.add('open'); adminView(); };
  $('#adminClose').onclick = $('#adminX').onclick = () => $('#admin').classList.remove('open');
}

async function adminView() {
  const host = $('#adminBody');
  host.innerHTML = '<div class="login"><h2>Owner access</h2><p>Sign in with the AppDeploy account that owns this website. Only the verified owner can access administration.</p><button id="signin" class="gold btn">Sign in securely ↗</button><small>No shared password. Backend verifies the owner role.</small></div>';
  try { owner = await auth.getUser(); } catch {}
  if (!owner) { $('#signin').onclick = () => auth.signInWithRedirect().catch(() => notify('Sign-in failed.')); return; }
  if (owner.role !== 'owner') { host.innerHTML = '<p class="login">Owner role required for ' + safe(owner.email) + '</p>'; return; }
  host.innerHTML = '<p class="verified">● OWNER VERIFIED · ' + safe(owner.email) + '</p><div class="tabs"><button data-tab="projects">Projects</button><button data-tab="tools">Tools</button><button data-tab="messages">Messages</button></div><div id="adminTab"></div><button id="signout">Sign out</button>';
  host.querySelectorAll('[data-tab]').forEach(button => button.onclick = () => adminTab(button.dataset.tab));
  $('#signout').onclick = async () => { await auth.signOut(); owner = null; adminView(); };
  adminTab('projects');
}

function adminTab(tab) {
  const host = $('#adminTab');
  if (tab === 'messages') {
    host.textContent = 'Loading…';
    api.get('/api/admin/messages').then(response => {
      const messages = response.data;
      host.innerHTML = messages.length ? messages.map(message =>
        `<article class="message"><b>${safe(message.name)}</b><small>${safe(message.email)} · ${safe(message.subject)}</small><p>${safe(message.message)}</p></article>`
      ).join('') : '<p>No messages yet.</p>';
    }).catch(() => host.textContent = 'Could not load messages.');
    return;
  }
  host.innerHTML = `<form id="add"><h3>Add ${tab.slice(0,-1)}</h3><input name="title" placeholder="Name" required><input name="category" placeholder="Category" required><input name="url" type="url" placeholder="https://" required><textarea name="description" placeholder="Description" required></textarea><button class="gold btn">Publish +</button></form>`;
  $('#add').onsubmit = async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try { await api.post('/api/admin/' + tab, data); notify('Published. Refresh the directory to view it.'); }
    catch { notify('Could not publish. Check owner access.'); }
  };
}

async function loadPublic() {
  try {
    const data = (await api.get('/api/public/content')).data;
    for (const item of data.projects || []) if (!projects.some(project => project[0] === item.title)) projects.push([item.title,item.category,item.description,item.url]);
    for (const item of data.tools || []) if (!tools.some(tool => tool[0] === item.name)) tools.push([item.name,item.category,item.description,item.url]);
    fill('project', projects); fill('tool', tools);
  } catch (error) { console.warn('Directory refresh unavailable', error); }
}

function observe() {
  if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold:.08});
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
}
render();
