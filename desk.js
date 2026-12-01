'use strict';

const glyphs = {
  chat: '<path d="M20.5 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4.5 2v-5a7.5 7.5 0 0 1-1-4.5v-1A7.5 7.5 0 0 1 10 3h3a7.5 7.5 0 0 1 7.5 7.5z"/><path d="M7.5 9.5h8m-8 4h5"/>',
  tree: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="9" width="6" height="5" rx="1"/><rect x="15" y="17" width="6" height="5" rx="1"/><path d="M6 9v8a2 2 0 0 0 2 2h7m-9-7h9"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M10 3h4l.6 2.1 1.7.9 2.1-.6 2 3.5-1.5 1.5v2.2l1.5 1.5-2 3.5-2.1-.6-1.7.9L14 20h-4l-.6-2.1-1.7-.9-2.1.6-2-3.5 1.5-1.5v-2.2L3.6 9l2-3.5 2.1.6 1.7-.9z"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.9 1c0 2-3 2.5-3 4m0 3h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m14 6-6 6 6 6"/>',
  external: '<path d="M13 4h7v7m0-7-9 9m7 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  moon: '<path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  edit: '<path d="m14 5 5 5M5 19l4-.8L20 7l-4-4L5 14z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10zm0 0v7h7M8 14h8m-8 3h6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2"/>',
  tag: '<path d="M3 4v7l9 9 9-9-8-8H4a1 1 0 0 0-1 1z"/><circle cx="7.5" cy="7.5" r="1"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8m-3 3 3 3m-1-5 2 2"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 16 5-4 4 3 3-5 5 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name] || glyphs.chat}</svg>`;
}

function html(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

const sections = {
  percakapan: { title: 'Percakapan', icon: 'chat' },
  alur: { title: 'Peta alur', icon: 'tree' },
  template: { title: 'Balasan cepat', icon: 'bolt' },
  paket: { title: 'Paket & harga', icon: 'layers' },
  pengaturan: { title: 'Pengaturan', icon: 'settings' },
};
const categories = {
  packages: { title: 'Paket & langganan', subtitle: 'Harga, trial, dan kapasitas', icon: 'layers' },
  billing: { title: 'Pembayaran', subtitle: 'Transfer, aktivasi, dan refund', icon: 'card' },
  help: { title: 'Bantuan produk', subtitle: 'Galeri, Select, dan akun', icon: 'help' },
  follow: { title: 'Tindak lanjut', subtitle: 'Follow-up dan masukan', icon: 'clock' },
};
const state = {
  route: '',
  category: 'packages',
  current: 'packages',
  plan: '',
  draft: '',
  draftSource: '',
  currentEntry: null,
  history: [],
  undo: [],
  duration: 1,
  filter: 'Semua',
  query: '',
  mapCategory: 'packages',
};
const main = document.querySelector('#main');
const toast = document.querySelector('#toast');
const confirmReset = document.querySelector('#confirm-reset');
let toastTimer;

function nextTheme() {
  return themeCycle[(themeCycle.indexOf(preferences.theme) + 1) % themeCycle.length];
}
function setTheme(animate = false) {
  applyResolvedTheme();
  const choice = themeOptions[preferences.theme];
  const label = `Tema ${choice.label.toLowerCase()}. Klik untuk ${themeOptions[nextTheme()].action}.`;
  const button = document.querySelector('#theme');
  button.innerHTML = `<span class="theme-glyph${animate ? ' theme-glyph-enter' : ''}">${icon(choice.icon)}</span>`;
  button.setAttribute('aria-label', label);
  button.title = label;
  const select = document.querySelector('#theme-choice');
  if (select) select.value = preferences.theme;
}
function saveSettings() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
    return true;
  } catch {
    return false;
  }
}
function notify(message, kind = 'check') {
  clearTimeout(toastTimer);
  toast.innerHTML = icon(kind) + '<span>' + html(message) + '</span>';
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2700);
}
function button(label, action, symbol, style = '') {
  return `<button type="button" class="button ${style}" data-action="${action}">${symbol ? icon(symbol) : ''}<span>${label}</span></button>`;
}
function external(label, url, style = '') {
  return `<a class="${style}" href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('external', 14)}</a>`;
}
function heading(title, subtitle, actions = '') {
  return `<header class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${actions}</header>`;
}
function getNode(id) {
  const node = deskContent.choices[id] || deskContent.nodes[id];
  return typeof node === 'function' ? node(state) : node;
}
function clearConversation() {
  Object.assign(state, {
    current: 'packages', category: 'packages', plan: '', draft: '', draftSource: '', currentEntry: null, history: [], undo: [],
  });
  if (state.route === 'percakapan') render(true);
  else openRoute('percakapan');
}
function changeCategory(key) {
  if (!Object.hasOwn(categories, key)) return;
  if (state.category === key && state.current === key) return;
  remember();
  state.category = key;
  state.current = key;
  state.plan = '';
  render(true);
  focusHeading('scenario-title');
}
function remember() {
  state.undo.push({
    current: state.current, category: state.category, plan: state.plan, draft: state.draft,
    draftSource: state.draftSource, currentEntry: state.currentEntry, history: state.history.slice(),
  });
}
function undo() {
  if (!state.undo.length) return;
  const prior = state.undo.pop();
  Object.assign(state, prior);
  render(true);
  focusHeading('scenario-title');
}
function withSignature(text) {
  return preferences.signature && preferences.adminName ? text + '\n\n' + preferences.adminName : text;
}
function writeDraft(title, reply) {
  const text = withSignature(reply);
  const entry = { title, text };
  state.history = [...state.history, entry];
  state.currentEntry = entry;
  state.draft = text;
  state.draftSource = title;
}
function applyChoice(index) {
  const item = getNode(state.current)?.items[index];
  if (!item) return;
  remember();
  if (item.plan) state.plan = item.plan;
  if (item.reply) {
    writeDraft(item.label, item.reply());
  } else {
    state.currentEntry = null;
    state.draft = '';
    state.draftSource = '';
  }
  state.current = item.next;
  render(true);
  focusHeading('scenario-title');
}
function applyTemplate(index) {
  const template = deskContent.templates[index];
  if (!template) return;
  remember();
  writeDraft(template.title, template.reply());
  openRoute('percakapan');
  requestAnimationFrame(() => document.querySelector('#draft')?.focus());
}
function preparePayment(title, reply, plan = '') {
  if (!reply) return;
  remember();
  state.category = 'billing';
  state.current = 'paymentCheck';
  state.plan = plan;
  writeDraft(title, reply);
  openRoute('percakapan');
  requestAnimationFrame(() => document.querySelector('#draft')?.focus());
}
function focusHeading(id) {
  document.getElementById(id)?.focus({ preventScroll: true });
}
async function copyText(text, message = 'Balasan disalin.') {
  if (!text.trim()) return;
  if (text.includes(deskContent.activationPlaceholder)) {
    notify('Ganti [TEMPEL KODE] dengan kode PickFrame sebelum menyalin.', 'alert');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.className = 'copy-helper';
    document.body.append(helper);
    const focused = document.activeElement;
    helper.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* offer manual copy */ }
    helper.remove();
    focused?.focus();
    if (!copied) {
      notify('Clipboard tidak bisa diakses. Salin teks dari draf.', 'alert');
      return;
    }
  }
  notify(message);
}
function historyRow(entry, index) {
  return `<article class="history-row">
    <div class="message-label">${icon('chat', 15)}<strong>${html(entry.title)}</strong></div>
    <p data-history-text="${index}">${html(entry.text)}</p>
    <button type="button" data-history="${index}" class="text-action">${icon('copy', 14)} Salin balasan</button>
  </article>`;
}
function conversation() {
  const node = getNode(state.current);
  const hasDraft = Boolean(state.draft.trim());
  const missingCode = state.draft.includes(deskContent.activationPlaceholder);
  const count = state.history.length;
  return `${heading('Percakapan pelanggan', 'Pilih situasinya, sesuaikan balasan, lalu salin ke WhatsApp.', '<a href="#alur" class="button">' + icon('tree') + 'Lihat peta alur</a>')}
    <div class="workbench">
      <div class="work-main">
        <section class="hero" aria-labelledby="desk-title">
          <div class="hero-content">
            <div class="hero-label">${icon('card', 17)} Langganan PickFrame</div>
            <h2 id="desk-title">Transfer Mandiri sementara.</h2>
            <p>Pilih paket dan durasi untuk menyiapkan satu balasan pembayaran.</p>
            <button class="hero-action" type="button" data-category="billing">Siapkan balasan pembayaran ${icon('chevron', 15)}</button>
          </div>
          <div class="hero-motif" aria-hidden="true"><i></i><i></i><i></i><span class="focus-box"></span></div>
        </section>
        <div class="category-grid" aria-label="Topik percakapan">
          ${Object.entries(categories).map(([key, item]) => `<button class="category ${state.category === key ? 'selected' : ''}" type="button" data-category="${key}" aria-pressed="${state.category === key}">
            <span class="category-icon">${icon(item.icon, 20)}</span><strong>${item.title}</strong><small>${item.subtitle}</small>
          </button>`).join('')}
        </div>
        <section class="panel scenario-panel section-enter" aria-labelledby="scenario-title">
          <header class="panel-header">
            <div><span class="section-label">${categories[state.category].title}</span><h2 id="scenario-title" tabindex="-1">${node.title}</h2></div>
            <div class="scenario-actions">
              ${hasDraft ? button('Ke draf', 'focus-draft', 'edit', 'small jump-draft') : ''}
              ${state.undo.length ? button('Kembali', 'undo', 'back', 'small') : ''}
            </div>
          </header>
          ${node.description ? '<p class="panel-description">' + node.description + '</p>' : ''}
          ${node.items.length ? `<div class="scenario-list">${node.items.map((item, index) => `<button type="button" class="scenario" data-choice="${index}">
            <span class="scenario-icon">${icon(item.icon || categories[state.category].icon, 17)}</span>
            <span class="scenario-label"><strong>${item.label}</strong><small>${item.hint}</small></span>
            <span class="scenario-arrow">${icon('chevron', 17)}</span>
          </button>`).join('')}</div>` : `<div class="flow-end">${icon('check', 20)}<span>Balasan terakhir masih bisa disalin atau diedit.</span>${button('Mulai percakapan baru', 'reset', 'plus', 'small')}</div>`}
        </section>
      </div>
      <div class="work-rail">
        <section class="panel compose section-enter" aria-labelledby="draft-title">
          <header class="panel-header"><div class="panel-title"><span class="panel-icon">${icon('edit', 18)}</span><h2 id="draft-title">Draf balasan</h2></div><span class="channel">WhatsApp</span></header>
          ${state.draftSource ? '<p class="draft-source">' + html(state.draftSource) + '</p>' : ''}
          <div class="draft-box">
            <textarea id="draft" aria-labelledby="draft-title" spellcheck="true" placeholder="Pilih situasi pelanggan atau tulis balasan di sini.">${html(state.draft)}</textarea>
            <div class="draft-meta"><span>Dapat diedit</span><output id="counter">${product.number(state.draft.length)} karakter</output></div>
          </div>
          <button class="button primary copy-main" id="copy-draft" data-action="copy-draft" type="button" ${hasDraft && !missingCode ? '' : 'disabled'}>${icon('copy')} Salin balasan</button>
          <p class="compose-note" id="draft-code-note" ${missingCode ? '' : 'hidden'}>${icon('key', 15)} Ganti [TEMPEL KODE] dengan kode asli sebelum menyalin.</p>
        </section>
        <section class="panel history section-enter" aria-labelledby="history-title">
          <header class="panel-header"><div class="panel-title"><span class="panel-icon">${icon('clock', 18)}</span><h2 id="history-title">Riwayat sesi</h2></div><span class="history-count">${count} balasan</span></header>
          ${count ? `<div class="history-list">${state.history.map(historyRow).reverse().join('')}</div><footer class="panel-foot">${button('Salin semua', 'copy-all', 'copy', 'small')}</footer>`
            : '<div class="history-empty"><span class="empty-icon">' + icon('chat', 21) + '</span><p>Belum ada balasan.</p><small>Balasan dari alur dan template akan muncul di sini.</small></div>'}
        </section>
      </div>
    </div>`;
}
function mapView() {
  const category = categories[state.mapCategory];
  const group = deskContent.choices[state.mapCategory];
  return `${heading('Peta alur', 'Lihat pilihan dan langkah lanjutannya sebelum menyiapkan balasan.')}
    <div class="map-layout">
      <section class="panel map-root section-enter"><h2>Pilih topik</h2>
        <div class="map-topics">${Object.entries(categories).map(([key, item]) => `<button type="button" class="map-topic ${key === state.mapCategory ? 'selected' : ''}" data-map="${key}" aria-pressed="${key === state.mapCategory}">${icon(item.icon)}<span>${item.title}</span>${icon('chevron', 15)}</button>`).join('')}</div>
      </section>
      <section class="panel map-detail section-enter">
        <header class="panel-header"><div class="panel-title"><span class="panel-icon">${icon(category.icon)}</span><h2>${category.title}</h2></div>${button('Buka di percakapan', 'map-open', 'chat', 'small')}</header>
        <ul class="map-list">${group.items.map((item) => `<li><details><summary><strong>${item.label}</strong><span>${icon('chevron', 15)} ${getNode(item.next).title}</span></summary>
        ${getNode(item.next).items.length ? '<ul>' + getNode(item.next).items.map((next) => '<li>' + next.label + '</li>').join('') + '</ul>' : '<p>Balasan siap ditinjau dan disalin.</p>'}</details></li>`).join('')}</ul>
      </section>
    </div>`;
}
function matches(template) {
  const searchable = [template.title, template.hint, template.category, template.reply()].join(' ').toLowerCase();
  return (state.filter === 'Semua' || template.category === state.filter)
    && state.query.toLowerCase().trim().split(/\s+/).every((word) => searchable.includes(word));
}
function templateList() {
  const results = deskContent.templates.map((template, index) => ({ ...template, index })).filter(matches);
  return results.length ? results.map((template) => `<article class="panel template-card">
    <div class="template-top"><span class="panel-icon">${icon(template.icon, 19)}</span><span class="section-label">${template.category}</span></div>
    <h2>${template.title}</h2><p>${template.hint}</p>
    <details><summary>Lihat isi</summary><div class="template-preview">${html(template.reply())}</div></details>
    <div class="template-actions"><button class="button small" type="button" data-template-copy="${template.index}">${icon('copy', 16)} Salin</button><button class="button small primary" type="button" data-template-use="${template.index}">${icon('edit', 16)} Pakai draf</button></div>
  </article>`).join('') : '<div class="panel no-results">' + icon('search', 24) + '<h2>Balasan tidak ditemukan</h2><p>Coba kata lain atau pilih Semua.</p></div>';
}
function templatesView() {
  const filters = ['Semua', ...new Set(deskContent.templates.map((template) => template.category))];
  return `${heading('Balasan cepat', 'Cari jawaban yang sering dipakai. Salin langsung atau buka sebagai draf.')}
    <div class="template-toolbar section-enter">
      <div class="filter-row" aria-label="Kategori balasan">${filters.map((filter) => `<button type="button" data-filter="${filter}" class="filter ${state.filter === filter ? 'selected' : ''}" aria-pressed="${state.filter === filter}">${filter}</button>`).join('')}</div>
      <label class="search-field">${icon('search')}<input id="template-search" type="search" placeholder="Cari balasan…" aria-label="Cari balasan" value="${html(state.query)}"></label>
    </div><div class="template-grid" id="template-grid">${templateList()}</div>`;
}
function planView() {
  const { plans, durations, number, rupiah, links, quota, agencySeats, trialDays, legacy } = product;
  const headers = ['Proyek / bulan', 'Galeri / bulan', 'Dokumen terbit / bulan', 'Foto / galeri', 'Orang, termasuk pemilik'];
  return `${heading('Paket & harga', 'Harga standar sesuai durasi. Jatah dihitung per bulan.', external('Halaman harga resmi', links.pricing, 'button'))}
    <div class="plan-toolbar"><div class="filter-row" aria-label="Durasi langganan">${durations.map((duration) => `<button type="button" class="filter ${state.duration === duration ? 'selected' : ''}" data-duration="${duration}" aria-pressed="${state.duration === duration}">${duration} bulan</button>`).join('')}</div><div class="toolbar-actions">${button('Kuota tambahan', 'scroll-quota', 'plus', 'small')}${button('Salin katalog', 'copy-catalog', 'copy', 'small')}</div></div>
    <div class="plan-grid">${Object.entries(plans).map(([name, plan]) => `<article class="panel plan-card ${name === 'Pro' ? 'plan-pro' : ''}">
      <h2>${name}</h2><p>${plan.description}</p>
      <div class="plan-price"><strong>${plan.prices ? rupiah(plan.prices[state.duration]) : 'Gratis'}</strong><span>${plan.prices ? 'Total untuk ' + state.duration + ' bulan' : 'Tanpa biaya langganan'}</span></div>
      <dl>${plan.limits.map((limit, index) => `<div><dt>${name === 'Free' && index === 2 ? 'Invoice / bulan' : headers[index]}</dt><dd>${number(limit)}</dd></div>`).join('')}</dl>
      <div class="plan-highlight">${plan.features.map((feature) => '<p>' + html(feature) + '</p>').join('')}${name === 'Agensi' ? `<p>Bisa ditambah hingga ${agencySeats.max} orang. Tambahan per orang untuk ${state.duration} bulan ${rupiah(agencySeats.prices[state.duration])}. Konfirmasi aktivasi sebelum transfer.</p>` : ''}</div>
      ${name === 'Free' ? external('Buka workspace', links.workspace, 'button') : `<button class="button" type="button" data-pay-plan="${name}">${icon('card', 15)} Buat draf transfer</button>`}
    </article>`).join('')}</div>
    <section class="panel quota-panel section-enter" id="kuota-tambahan" aria-labelledby="quota-title">
      <div>
        <div class="panel-title"><span class="panel-icon">${icon('plus')}</span><h2 id="quota-title" tabindex="-1">Kuota tambahan</h2></div>
        <p>Bisa dibeli di semua paket, termasuk Free. Berlaku ${quota.days} hari sejak kode ditebus dan dipakai setelah jatah bulanan habis.</p>
        <div class="toolbar-actions">${external('Buka Paket Anda', links.quota, 'button small primary')}${button('Salin cara beli', 'copy-quota', 'copy', 'small')}</div>
      </div>
      <div class="quota-options">${Object.entries(quota.packages).map(([size, amount]) => `<article>
        <h3>+${size} proyek</h3><strong>${rupiah(amount)}</strong><span>+${size} galeri · +${number(size * quota.documents)} dokumen</span>
        <button class="button small" type="button" data-pay-quota="${size}">${icon('card', 15)} Buat draf +${size}</button>
      </article>`).join('')}</div>
    </section>
    <div class="plan-notes">
      <section class="panel note-card"><span class="panel-icon">${icon('clock')}</span><h2>Uji coba Pro ${trialDays} hari</h2><p>Satu kali per studio yang memenuhi syarat. Mulai dari Paket Anda, lalu kembali ke Free setelah habis tanpa tagihan otomatis.</p></section>
      <section class="panel note-card"><span class="panel-icon">${icon('tag')}</span><h2>Harga pelanggan lama</h2><p>Untuk akun yang berlangganan sebelum ${legacy.eligibleBefore} dan memperpanjang paket yang sama hingga ${legacy.until}. Cek kelayakan akun sebelum mengirim nominal transfer.</p></section>
    </div>`;
}
function settingsView() {
  return `${heading('Pengaturan', 'Atur tampilan dan nama penutup yang dipakai Desk.')}
    <form class="panel settings-panel section-enter" id="settings-form">
      <header class="panel-header"><div class="panel-title"><span class="panel-icon">${icon('settings')}</span><h2>Preferensi Desk</h2></div></header>
      <div class="settings-fields">
        <label for="admin-name">Nama pengirim</label>
        <input name="adminName" id="admin-name" maxlength="60" value="${html(preferences.adminName)}">
        <label class="setting-check"><input type="checkbox" name="signature" ${preferences.signature ? 'checked' : ''}>Tambahkan nama di akhir balasan baru</label>
        <label for="theme-choice">Tema</label>
        <select name="theme" id="theme-choice">${Object.entries(themeOptions).map(([key, option]) => `<option value="${key}" ${preferences.theme === key ? 'selected' : ''}>${option.label}</option>`).join('')}</select>
        <p class="compose-note">${icon('monitor', 16)} Preferensi tersimpan di browser ini.</p>
      </div>
      <footer class="panel-foot settings-actions"><button type="submit" class="button primary">${icon('check')} Simpan pengaturan</button></footer>
    </form>`;
}
const pages = { percakapan: conversation, alur: mapView, template: templatesView, paket: planView, pengaturan: settingsView };

function render(animate = false) {
  document.querySelector('#crumb').textContent = sections[state.route].title;
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.dataset.route === state.route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  main.innerHTML = pages[state.route]();
  if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof main.animate === 'function') {
    main.animate([{ opacity: 0.72, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 190, easing: 'ease-out' });
  }
}
function syncRoute() {
  const candidate = location.hash.slice(1);
  const route = Object.hasOwn(sections, candidate) ? candidate : 'percakapan';
  if (state.route === route) return;
  const hadRoute = Boolean(state.route);
  state.route = route;
  render(true);
  if (hadRoute) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
function openRoute(route) {
  if (location.hash !== '#' + route) location.hash = route;
  if (state.route === route) render(true);
  else syncRoute();
}
function askReset() {
  if (state.draft.trim() || state.history.length) {
    confirmReset.returnValue = 'cancel';
    confirmReset.showModal();
  } else clearConversation();
}

document.querySelector('#nav').innerHTML = Object.entries(sections).map(([key, item]) =>
  `<a href="#${key}" data-route="${key}">${icon(item.icon)}<span>${item.title}</span></a>`).join('');
document.querySelector('#quick-links').innerHTML = external('Buka PickFrame', product.links.workspace)
  + external('Panduan resmi', product.links.guide);
document.querySelector('#new-chat').innerHTML = icon('plus') + '<span>Percakapan baru</span>';
document.querySelector('#new-chat').addEventListener('click', askReset);
document.querySelector('#theme').addEventListener('click', () => {
  preferences.theme = nextTheme();
  setTheme(true);
  const saved = saveSettings();
  notify(`Tema ${themeOptions[preferences.theme].label.toLowerCase()}${saved ? '.' : ' untuk sesi ini.'}`, saved ? 'check' : 'alert');
});
confirmReset.addEventListener('close', () => {
  if (confirmReset.returnValue === 'reset') clearConversation();
});
systemTheme?.addEventListener?.('change', () => {
  if (preferences.theme === 'system') applyResolvedTheme();
});
window.addEventListener('storage', (event) => {
  if (event.key === storageKey || event.key === null) {
    preferences = loadSettings();
    setTheme();
  }
});

const actions = {
  undo,
  reset: askReset,
  'focus-draft': () => document.querySelector('#draft')?.focus(),
  'copy-draft': () => copyText(state.draft),
  'copy-all': () => copyText(state.history.map((entry) => entry === state.currentEntry ? state.draft : entry.text).filter((reply) => reply.trim()).join('\n\n────────\n\n'), 'Semua balasan disalin.'),
  'map-open': () => { changeCategory(state.mapCategory); openRoute('percakapan'); },
  'copy-catalog': () => copyText(withSignature(deskContent.shortCatalog()), 'Katalog ringkas disalin.'),
  'copy-quota': () => copyText(withSignature(deskContent.quotaText()), 'Cara beli kuota disalin.'),
  'scroll-quota': () => {
    document.querySelector('#kuota-tambahan')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    focusHeading('quota-title');
  },
};
main.addEventListener('click', (event) => {
  const control = event.target.closest('button');
  if (!control) return;
  const data = control.dataset;
  if (data.action) actions[data.action]?.();
  else if (data.category) changeCategory(data.category);
  else if (data.choice !== undefined) applyChoice(Number(data.choice));
  else if (data.payPlan) preparePayment(data.payPlan + ' · ' + state.duration + ' bulan', deskContent.planPayment(data.payPlan, state.duration), data.payPlan);
  else if (data.payQuota) preparePayment('Kuota +' + data.payQuota, deskContent.quotaPayment(data.payQuota));
  else if (data.map) {
    state.mapCategory = data.map;
    render(true);
    main.querySelector(`[data-map="${data.map}"]`)?.focus({ preventScroll: true });
  } else if (data.filter) {
    state.filter = data.filter;
    render();
    main.querySelector(`[data-filter="${data.filter}"]`)?.focus({ preventScroll: true });
  } else if (data.duration) {
    state.duration = Number(data.duration);
    render(true);
    main.querySelector(`[data-duration="${data.duration}"]`)?.focus({ preventScroll: true });
  } else if (data.templateUse !== undefined) applyTemplate(Number(data.templateUse));
  else if (data.templateCopy !== undefined) copyText(withSignature(deskContent.templates[Number(data.templateCopy)].reply()));
  else if (data.history !== undefined) {
    const entry = state.history[Number(data.history)];
    if (entry) copyText(entry === state.currentEntry ? state.draft : entry.text);
  }
});
main.addEventListener('input', (event) => {
  if (event.target.id === 'draft') {
    state.draft = event.target.value;
    if (state.currentEntry) {
      const index = state.history.indexOf(state.currentEntry);
      const revised = { ...state.currentEntry, text: state.draft };
      state.history = state.history.map((entry) => entry === state.currentEntry ? revised : entry);
      state.currentEntry = revised;
      const preview = main.querySelector(`[data-history-text="${index}"]`);
      if (preview) preview.textContent = state.draft;
    }
    document.querySelector('#counter').textContent = product.number(state.draft.length) + ' karakter';
    const missingCode = state.draft.includes(deskContent.activationPlaceholder);
    document.querySelector('#draft-code-note').hidden = !missingCode;
    document.querySelector('#copy-draft').disabled = !state.draft.trim() || missingCode;
  } else if (event.target.id === 'template-search') {
    state.query = event.target.value;
    document.querySelector('#template-grid').innerHTML = templateList();
  }
});
main.addEventListener('submit', (event) => {
  if (event.target.id !== 'settings-form') return;
  event.preventDefault();
  const values = new FormData(event.target);
  const theme = values.get('theme');
  const themeChanged = themeCycle.includes(theme) && theme !== preferences.theme;
  preferences = { adminName: values.get('adminName').trim() || defaults.adminName, theme: themeChanged ? theme : preferences.theme, signature: values.has('signature') };
  setTheme(themeChanged);
  const saved = saveSettings();
  notify(saved ? 'Pengaturan disimpan.' : 'Pengaturan berlaku untuk sesi ini.', saved ? 'check' : 'alert');
});
main.addEventListener('keydown', (event) => {
  if (event.target.id === 'draft' && event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    copyText(state.draft);
  }
});
window.addEventListener('hashchange', syncRoute);
setTheme();
syncRoute();
