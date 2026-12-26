'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nz-rental-bond.language';
const stateKey = 'nz-rental-bond.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

function todayISO() {
  const now = new Date();
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const ANCHOR_TODAY = todayISO();

function createDefaultState() {
  return normalizeConfig({ mode: 'bond', weeklyRent: 650, hasPetBond: false }, ANCHOR_TODAY);
}

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return createDefaultState();
    return normalizeConfig(parsed, ANCHOR_TODAY);
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNZD(amount) {
  const rounded = Math.round(amount * 100) / 100;
  const hasCents = Math.abs(rounded - Math.round(rounded)) > 0.004;
  return '$' + rounded.toLocaleString('en-NZ', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  });
}

function formatPlainNum(amount) {
  const rounded = Math.round(amount * 100) / 100;
  const hasCents = Math.abs(rounded - Math.round(rounded)) > 0.004;
  return rounded.toLocaleString('en-NZ', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  });
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatHumanDate(iso, withWeekday = false) {
  if (!isValidISODate(iso)) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const core = `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`;
  return withWeekday ? `${WEEKDAYS[dt.getUTCDay()]}, ${core}` : core;
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-rental-bond', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function renderBond(t, bondRes) {
  el('maxTotalValue').textContent = formatNZD(bondRes.maxTotalUpfront);
  el('bondHeroSub').textContent = state.hasPetBond ? t.bondHeroSubPet : t.bondHeroSubBase;
  el('maxGeneralBondVal').textContent = formatNZD(bondRes.maxGeneralBond);
  el('maxPetBondVal').textContent = formatNZD(bondRes.maxPetBond);
  el('petBondCell').hidden = !state.hasPetBond;
  el('maxAdvanceVal').textContent = formatNZD(bondRes.maxAdvance);

  const pill = el('bondStatusPill');
  const banner = el('bondAuditBanner');
  pill.dataset.status = bondRes.compliant ? 'safe' : 'over';
  banner.dataset.status = bondRes.compliant ? 'safe' : 'over';
  pill.textContent = bondRes.compliant ? t.statusCompliant : t.statusOverCap;

  if (bondRes.compliant) {
    el('bondAuditMsg').textContent = t.auditCompliant.replace('{total}', formatPlainNum(bondRes.totalAsked));
  } else if (bondRes.bondOver && bondRes.advanceOver) {
    el('bondAuditMsg').textContent = t.auditOverBoth
      .replace('{bond}', formatPlainNum(bondRes.bondExcess))
      .replace('{bw}', bondRes.bondWeeksEq.toFixed(1))
      .replace('{adv}', formatPlainNum(bondRes.advanceExcess))
      .replace('{aw}', bondRes.advanceWeeksEq.toFixed(1));
  } else if (bondRes.bondOver) {
    const tpl = state.hasPetBond ? t.auditOverBondPet : t.auditOverBond;
    el('bondAuditMsg').textContent = tpl
      .replace('{bond}', formatPlainNum(bondRes.bondExcess))
      .replace('{bw}', bondRes.bondWeeksEq.toFixed(1));
  } else {
    el('bondAuditMsg').textContent = t.auditOverAdvance
      .replace('{adv}', formatPlainNum(bondRes.advanceExcess))
      .replace('{aw}', bondRes.advanceWeeksEq.toFixed(1));
  }

  for (const btn of document.querySelectorAll('[data-pet]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.pet === '1') === state.hasPetBond));
  }

  if (document.activeElement !== el('weeklyRent')) el('weeklyRent').value = String(state.weeklyRent);
  if (document.activeElement !== el('askedBond')) el('askedBond').value = String(state.askedBond);
  if (document.activeElement !== el('askedAdvance')) el('askedAdvance').value = String(state.askedAdvance);

  el('askedBondWeeks').textContent = t.weeksEq.replace('{w}', bondRes.bondWeeksEq.toFixed(1));
  el('askedAdvWeeks').textContent = t.weeksEq.replace('{w}', bondRes.advanceWeeksEq.toFixed(1));
}

function renderIncrease(t, incRes) {
  el('earliestDateValue').textContent = formatHumanDate(incRes.earliestLegalDate, true);
  if (incRes.limitingRule === '12month') {
    el('incDrivenBy').textContent = t.incDriven12Month;
  } else if (incRes.limitingRule === 'notice') {
    el('incDrivenBy').textContent = t.incDrivenNotice.replace('{days}', String(incRes.noticeDays));
  } else {
    el('incDrivenBy').textContent = t.incDrivenBoth.replace('{days}', String(incRes.noticeDays));
  }

  el('noticeRuleLabel').textContent = t.noticeRuleLabel.replace('{days}', String(incRes.noticeDays));
  el('servedDateVal').textContent = formatHumanDate(incRes.servedDate);
  el('noticeEarliestVal').textContent = formatHumanDate(incRes.noticeEarliestDate);
  el('twelveMonthVal').textContent = formatHumanDate(incRes.twelveMonthEarliestDate);
  el('bondTopUpVal').textContent = (incRes.maxTotalTopUp > 0 ? '+' : '') + formatNZD(incRes.maxTotalTopUp);

  const pill = el('incStatusPill');
  const banner = el('incAuditBanner');
  pill.dataset.status = incRes.proposedValid ? 'safe' : 'over';
  banner.dataset.status = incRes.proposedValid ? 'safe' : 'over';
  pill.textContent = incRes.proposedValid ? t.statusValid : t.statusTooEarly;

  if (incRes.proposedDiffDays > 0) {
    el('incAuditMsg').textContent = t.proposedCheckValid
      .replace('{date}', formatHumanDate(incRes.proposedDate))
      .replace('{days}', String(incRes.proposedDiffDays));
  } else if (incRes.proposedDiffDays === 0) {
    el('incAuditMsg').textContent = t.proposedCheckExact
      .replace('{date}', formatHumanDate(incRes.proposedDate));
  } else {
    el('incAuditMsg').textContent = t.proposedCheckEarly
      .replace('{days}', String(Math.abs(incRes.proposedDiffDays)))
      .replace('{earliest}', formatHumanDate(incRes.earliestLegalDate));
  }

  for (const btn of document.querySelectorAll('[data-service]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.service === state.serviceMethod));
  }
  for (const btn of document.querySelectorAll('[data-tenancy]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.tenancy === state.tenancyType));
  }

  if (document.activeElement !== el('lastIncreaseDate')) el('lastIncreaseDate').value = state.lastIncreaseDate;
  if (document.activeElement !== el('noticeSentDate')) el('noticeSentDate').value = state.noticeSentDate;
  if (document.activeElement !== el('proposedDate')) el('proposedDate').value = state.proposedDate;
  if (document.activeElement !== el('newWeeklyRent')) el('newWeeklyRent').value = String(state.newWeeklyRent);

  if (incRes.rentDelta > 0) {
    el('rentDeltaText').textContent = t.rentDeltaRise
      .replace('{delta}', formatPlainNum(incRes.rentDelta))
      .replace('{pct}', incRes.increasePct.toFixed(1))
      .replace('{topup}', formatPlainNum(incRes.maxTotalTopUp));
  } else if (incRes.rentDelta === 0) {
    el('rentDeltaText').textContent = t.rentDeltaSame;
  } else {
    el('rentDeltaText').textContent = t.rentDeltaDrop.replace('{delta}', formatPlainNum(Math.abs(incRes.rentDelta)));
  }
}

function render() {
  const t = messages[currentLang()];
  const isBond = state.mode === 'bond';
  el('tabBond').setAttribute('aria-selected', String(isBond));
  el('tabIncrease').setAttribute('aria-selected', String(!isBond));
  el('bondPanel').hidden = !isBond;
  el('increasePanel').hidden = isBond;

  const bondRes = evaluateMoveIn(state, ANCHOR_TODAY);
  const incRes = evaluateRentIncrease(state, ANCHOR_TODAY);
  state = incRes.config;
  renderBond(t, bondRes);
  renderIncrease(t, incRes);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch }, ANCHOR_TODAY);
  saveState();
  render();
}

// Mode switch
el('tabBond').onclick = () => updateState({ mode: 'bond' });
el('tabIncrease').onclick = () => updateState({ mode: 'increase' });

// Weekly rent & Move-in bond controls
el('rentDown').onclick = () => updateState({ weeklyRent: Math.max(50, state.weeklyRent - 25) });
el('rentUp').onclick = () => updateState({ weeklyRent: Math.min(20000, state.weeklyRent + 25) });
el('weeklyRent').oninput = () => {
  const v = Number(el('weeklyRent').value);
  if (Number.isFinite(v) && v >= 50) updateState({ weeklyRent: v });
};
el('weeklyRent').onblur = () => { el('weeklyRent').value = String(state.weeklyRent); };

for (const btn of document.querySelectorAll('[data-pet]')) {
  btn.onclick = () => updateState({ hasPetBond: btn.dataset.pet === '1' });
}

el('matchMaxBtn').onclick = () => {
  const res = evaluateMoveIn(state, ANCHOR_TODAY);
  updateState({ askedBond: res.maxTotalBond, askedAdvance: res.maxAdvance });
};

el('bondDown').onclick = () => updateState({ askedBond: Math.max(0, state.askedBond - 100) });
el('bondUp').onclick = () => updateState({ askedBond: Math.min(100000, state.askedBond + 100) });
el('askedBond').oninput = () => {
  const v = Number(el('askedBond').value);
  if (Number.isFinite(v) && v >= 0) updateState({ askedBond: v });
};
el('askedBond').onblur = () => { el('askedBond').value = String(state.askedBond); };

el('advDown').onclick = () => updateState({ askedAdvance: Math.max(0, state.askedAdvance - 100) });
el('advUp').onclick = () => updateState({ askedAdvance: Math.min(100000, state.askedAdvance + 100) });
el('askedAdvance').oninput = () => {
  const v = Number(el('askedAdvance').value);
  if (Number.isFinite(v) && v >= 0) updateState({ askedAdvance: v });
};
el('askedAdvance').onblur = () => { el('askedAdvance').value = String(state.askedAdvance); };

// Rent increase controls
el('lastIncreaseDate').onchange = () => {
  if (isValidISODate(el('lastIncreaseDate').value)) {
    updateState({ lastIncreaseDate: el('lastIncreaseDate').value });
  }
};
el('noticeSentDate').onchange = () => {
  if (isValidISODate(el('noticeSentDate').value)) {
    updateState({ noticeSentDate: el('noticeSentDate').value });
  }
};
el('proposedDate').onchange = () => {
  if (isValidISODate(el('proposedDate').value)) {
    updateState({ proposedDate: el('proposedDate').value });
  }
};

for (const btn of document.querySelectorAll('[data-service]')) {
  btn.onclick = () => updateState({ serviceMethod: btn.dataset.service });
}
for (const btn of document.querySelectorAll('[data-tenancy]')) {
  btn.onclick = () => updateState({ tenancyType: btn.dataset.tenancy });
}

el('newRentDown').onclick = () => updateState({ newWeeklyRent: Math.max(50, state.newWeeklyRent - 10) });
el('newRentUp').onclick = () => updateState({ newWeeklyRent: Math.min(20000, state.newWeeklyRent + 10) });
el('newWeeklyRent').oninput = () => {
  const v = Number(el('newWeeklyRent').value);
  if (Number.isFinite(v) && v >= 50) updateState({ newWeeklyRent: v });
};
el('newWeeklyRent').onblur = () => { el('newWeeklyRent').value = String(state.newWeeklyRent); };

// Copy summary & Reset with Undo
el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  let text = '';
  if (state.mode === 'bond') {
    const r = evaluateMoveIn(state, ANCHOR_TODAY);
    text = t.summaryBondTemplate
      .replace('{rent}', formatPlainNum(state.weeklyRent))
      .replace('{pet}', state.hasPetBond ? t.petBondYes : t.petBondNo)
      .replace('{maxBond}', formatPlainNum(r.maxTotalBond))
      .replace('{maxAdv}', formatPlainNum(r.maxAdvance))
      .replace('{maxTotal}', formatPlainNum(r.maxTotalUpfront))
      .replace('{askedBond}', formatPlainNum(r.askedBond))
      .replace('{askedAdv}', formatPlainNum(r.askedAdvance))
      .replace('{askedTotal}', formatPlainNum(r.totalAsked))
      .replace('{status}', r.compliant ? t.statusCompliant : t.statusOverCap);
  } else {
    const r = evaluateRentIncrease(state, ANCHOR_TODAY);
    const svcBtn = document.querySelector(`[data-service="${state.serviceMethod}"]`);
    text = t.summaryIncreaseTemplate
      .replace('{tenancy}', state.tenancyType === 'boarding' ? t.tenancyBoarding : t.tenancyStandard)
      .replace('{service}', svcBtn ? svcBtn.textContent.trim() : state.serviceMethod)
      .replace('{lastDate}', state.lastIncreaseDate)
      .replace('{m12Date}', r.twelveMonthEarliestDate)
      .replace('{sentDate}', state.noticeSentDate)
      .replace('{servedDate}', r.servedDate)
      .replace('{days}', String(r.noticeDays))
      .replace('{noticeDate}', r.noticeEarliestDate)
      .replace('{earliest}', r.earliestLegalDate)
      .replace('{proposed}', r.proposedDate)
      .replace('{status}', r.proposedValid ? t.statusValid : t.statusTooEarly)
      .replace('{oldRent}', formatPlainNum(state.weeklyRent))
      .replace('{newRent}', formatPlainNum(state.newWeeklyRent))
      .replace('{topup}', formatPlainNum(r.maxTotalTopUp));
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = createDefaultState();
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot, ANCHOR_TODAY);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
