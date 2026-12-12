import { lessons } from './lessons.js';
import { labs } from './labs.js';
import { getLanguage, setLanguage, t } from './i18n.js';

const trail = document.querySelector('#trail');
const lesson = document.querySelector('#lesson');
const challenge = document.querySelector('#challenge');
const guide = document.querySelector('#guide');
const guideContent = document.querySelector('#guide-content');
const start = document.querySelector('#start');
const storageKey = 'computer-workshop:completed';
const languageKey = 'computer-workshop:language';
const done = readProgress();
const drafts = new Map();
const staticText = [...document.querySelectorAll('[data-text]')].map(node => [node, node.textContent]);
const chapterMembers = groupChapters();
const speakers = { Lumi: 'Lumi the firefly', Tico: 'Tico the turtle', Nori: 'Nori the otter' };
let active;
let cleanup;

function groupChapters() {
  const groups = new Map();
  for (const item of lessons) {
    if (!groups.has(item.chapter)) groups.set(item.chapter, []);
    groups.get(item.chapter).push(item);
  }
  return groups;
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return new Set(lessons.filter(item => saved.includes(item.id)).map(item => item.id));
  } catch {
    // Lessons still work when browser storage is blocked.
  }
  return new Set();
}

function applyLanguage(value, updateURL = false) {
  setLanguage(value);
  const language = getLanguage();
  document.documentElement.lang = language;
  document.title = t('Computer Workshop');
  document.querySelector('meta[name="description"]').content =
    t('Help Lumi, Tico, and Nori fix a dark station. Start with a battery and finish with a program that draws the way home.');
  for (const [node, key] of staticText) node.textContent = t(key);
  for (const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label', t(node.dataset.label));
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  if (updateURL) {
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
    try { localStorage.setItem(languageKey, language); } catch { /* Preference stays active for this visit. */ }
  }
}

function renderTrail() {
  const chapters = [...chapterMembers.entries()].map(([chapter, members]) => {
    const step = lessons.indexOf(members[0]);
    const label = members[0].localize(getLanguage()).chapterName;
    return `<details class="trail-chapter"${chapter === active.chapter ? ' open' : ''}>
      <summary>${label}</summary>
      <ol>${members.map((item, index) => `
        <li><a href="#${item.id}"${item.id === active.id ? ' aria-current="page"' : ''}>
          <span class="${done.has(item.id) ? 'done' : ''}" aria-hidden="true">${done.has(item.id) ? '✓' : step + index + 1}</span>
          ${item.localize(getLanguage()).name}${done.has(item.id) ? `<span class="sr-only">, ${t('complete')}</span>` : ''}</a></li>`
      ).join('')}</ol></details>`;
  }).join('');
  trail.innerHTML = `
    <h2>${t('Your lesson trail')}</h2>
    <div class="progress-track" aria-hidden="true"><span style="width:${100 * done.size / lessons.length}%"></span></div>
    <small class="progress-text">${t('{done} of {total} lessons complete', { done: done.size, total: lessons.length })}</small>
    ${chapters}`;
}

function renderGuide() {
  const item = active.localize(getLanguage());
  guideContent.innerHTML = `
    <h3>${item.title}</h3>
    <dl>
      <dt>${t('Before you start')}</dt><dd>${item.prep}</dd>
      <dt>${t('What to explain')}</dt><dd>${item.teach}</dd>
      <dt>${t('Check for understanding')}</dt><dd>${item.check}</dd>
    </dl>
    <p><a href="${item.source[1]}" target="_blank" rel="noopener noreferrer">${item.source[0]} ↗</a></p>
    <details><summary>${t('How to teach the course')}</summary>
      <p>${t('Try 20–30 minutes for ages 8–11. For younger learners, try shorter visits and help with typing. Let children point, draw, act out the steps, or explain aloud.')}</p>
      <p>${t('Start with the story problem. Ask the child to predict what happens, try a case, and explain the result in their own words. Open the circuit view together once they can describe the rule.')}</p>
      <p><a href="https://doi.org/10.1080/08993408.2019.1608781" target="_blank" rel="noopener noreferrer">${t('Research on predicting and tracing code')} ↗</a></p>
    </details>`;
}

function renderLesson(entry) {
  const editor = lesson.querySelector('#program[data-edited]');
  if (active && editor) drafts.set(active.id, editor.value);
  if (cleanup) cleanup();
  active = entry;
  const item = entry.localize(getLanguage());
  const index = lessons.indexOf(entry);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  renderTrail();
  const controls = '<div class="lab-footer"><div class="controls"></div><p class="live" role="status" aria-atomic="true"></p></div>';
  const lab = labs[item.id];
  lesson.innerHTML = `
    <p class="eyebrow">${t('Lesson {now} / {total}', { now: String(index + 1).padStart(2, '0'), total: lessons.length })}</p>
    <h2 id="lesson-title">${item.title}</h2>
    <div class="mission">
      <svg viewBox="0 0 80 80" aria-hidden="true"><use href="./assets/crew.svg#${item.character.toLowerCase()}"/></svg>
      <div><span class="mission-speaker">${t(speakers[item.character])}</span>
      <p class="mission-quote">“${item.quote}”</p></div>
    </div>
    <p class="lesson-intro">${item.intro}</p>
    <section class="lab${lab.controlsFirst ? ' controls-first' : ''}" aria-labelledby="lab-title">
      <div class="lab-head"><span class="dot" aria-hidden="true"></span><h3 id="lab-title">${t(lab.title)}</h3></div>
      ${lab.controlsFirst ? controls : ''}
      <div class="stage"></div>
      ${lab.controlsFirst ? '' : controls}
    </section>
    <nav class="lesson-nav" aria-label="${t('Adjacent lessons')}">
      <button type="button" class="text-button" id="mark-complete"></button>
      <div>${previous ? `<a class="button" href="#${previous.id}">← ${t('Previous')}</a>` : ''}
      ${next ? `<a class="button" href="#${next.id}">${t('Next lesson')} →</a>` : ''}</div>
    </nav>`;
  challenge.innerHTML = `
    <div class="challenge-icon" aria-hidden="true">✦</div>
    <h2>${t('Try this')}</h2>
    <p>${item.challenge}</p>
    <details><summary>${t('Show a hint')}</summary><p>${item.hint}</p></details>`;
  cleanup = lab.mount(lesson.querySelector('.lab'), drafts.get(item.id));
  const mark = lesson.querySelector('#mark-complete');
  const updateMark = () => {
    mark.textContent = done.has(item.id) ? '✓ ' + t('Lesson complete') : t('Mark complete');
    mark.setAttribute('aria-pressed', String(done.has(item.id)));
  };
  updateMark();
  mark.addEventListener('click', () => {
    if (done.has(item.id)) done.delete(item.id);
    else done.add(item.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...done])); } catch { /* Keep progress for this visit. */ }
    renderTrail();
    updateMark();
  });
  if (guide.open) renderGuide();
}

function scrollToLesson(behavior = 'auto') {
  lesson.focus({ preventScroll: true });
  lesson.scrollIntoView({ block: 'start', behavior });
}

function route(scroll, behavior = 'auto') {
  const id = location.hash.slice(1);
  const item = lessons.find(entry => entry.id === id);
  if ((item && item !== active) || !active) renderLesson(item ?? lessons[0]);
  if (scroll && (item || id === 'lesson')) scrollToLesson(behavior);
}

for (const id of ['#open-guide', '#footer-guide']) {
  document.querySelector(id).addEventListener('click', () => {
    renderGuide();
    guide.showModal();
  });
}

document.querySelector('.languages').addEventListener('click', event => {
  const language = event.target.closest('button[data-language]')?.dataset.language;
  if (language && language !== getLanguage()) {
    applyLanguage(language, true);
    renderLesson(active);
  }
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) {
    event.preventDefault();
    scrollToLesson();
  }
});
start.addEventListener('click', event => {
  if (!location.hash && active.id === 'power') {
    event.preventDefault();
    history.replaceState(null, '', '#power');
    scrollToLesson();
  }
});
window.addEventListener('hashchange', () => route(true));

let preference;
try { preference = localStorage.getItem(languageKey); } catch { /* Use English if no preference is available. */ }
applyLanguage(new URLSearchParams(location.search).get('lang') || preference);
route(Boolean(location.hash), 'instant');
