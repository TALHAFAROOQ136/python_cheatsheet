// All topic data
const ALL_TOPICS = [STRING_DATA, LIST_DATA, TUPLE_DATA, DICT_DATA, SET_DATA, IFELSE_DATA, FUNC_DATA, ARRAY_DATA, SCOPE_DATA, DECO_DATA, EXCEPT_DATA, OOP_DATA, VARS_DATA];

let currentTopic = 0;
let currentCat = 0;
let searchTerm = '';

// Token-based syntax highlighting (safe, no nested-span corruption)
function highlightCode(code) {
  const KW = new Set(['def','class','return','import','from','if','elif','else','for','while','in','not','and','or','is','try','except','finally','with','as','lambda','yield','raise','pass','break','continue','del','global','nonlocal','assert','match','case']);
  const BI = new Set(['True','False','None']);
  const FN = new Set(['print','len','range','type','isinstance','int','float','str','bool','list','tuple','dict','set','sorted','reversed','enumerate','zip','map','filter','sum','min','max','abs','round','pow','input','any','all','frozenset','bin','hex','oct','copy','deepcopy','namedtuple','Counter','defaultdict']);

  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  // Tokenize with a single regex pass
  const tokenRe = /("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"\n]*"|'[^'\n]*'|#[^\n]*|\b\d+\.?\d*\b|\b[a-zA-Z_]\w*\b|[^\s]|\s+)/g;
  let result = '';
  let m;
  const tokens = code.match(tokenRe) || [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.startsWith('#')) {
      result += `<span class="cm">${esc(t)}</span>`;
    } else if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"')) ||
               (t.startsWith("'''") && t.endsWith("'''")) || (t.startsWith('"""') && t.endsWith('"""'))) {
      result += `<span class="st">${esc(t)}</span>`;
    } else if (/^\d/.test(t)) {
      result += `<span class="nb">${esc(t)}</span>`;
    } else if (KW.has(t)) {
      result += `<span class="kw">${esc(t)}</span>`;
    } else if (BI.has(t)) {
      result += `<span class="bl">${esc(t)}</span>`;
    } else if (FN.has(t)) {
      result += `<span class="fn">${esc(t)}</span>`;
    } else {
      result += esc(t);
    }
  }
  return result;
}

function renderTopicTabs() {
  const container = document.getElementById('topicTabs');
  container.innerHTML = ALL_TOPICS.map((t, i) =>
    `<button class="topic-tab ${i === currentTopic ? 'active' : ''}" onclick="switchTopic(${i})" id="topic-tab-${t.id}">
      <span class="tab-emoji">${t.emoji}</span>${t.label}
    </button>`
  ).join('');
}

function renderContent() {
  const container = document.getElementById('contentArea');
  container.innerHTML = ALL_TOPICS.map((topic, ti) => {
    const catTabs = topic.categories.map((cat, ci) =>
      `<button class="cat-tab ${ci === (ti === currentTopic ? currentCat : 0) ? 'active' : ''}" 
        onclick="switchCat(${ti}, ${ci})" id="cat-${topic.id}-${ci}">${cat.name}</button>`
    ).join('');

    const activeCatIdx = ti === currentTopic ? currentCat : 0;
    const cards = getFilteredCards(topic, activeCatIdx);

    return `<div class="topic-panel ${ti === currentTopic ? 'active' : ''}" id="panel-${topic.id}">
      <div class="topic-info">${topic.info}</div>
      <div class="cat-tabs">${catTabs}</div>
      <div class="cards-grid" id="grid-${topic.id}">${cards}</div>
    </div>`;
  }).join('');
}

function getFilteredCards(topic, catIdx) {
  const cat = topic.categories[catIdx];
  if (!cat) return '<div class="no-results"><div class="no-results-icon">🔍</div><div class="no-results-text">Koi result nahi mila</div></div>';

  let cards = cat.cards;
  if (searchTerm) {
    cards = cards.filter(c =>
      c.method.toLowerCase().includes(searchTerm) ||
      c.desc.toLowerCase().includes(searchTerm) ||
      c.code.toLowerCase().includes(searchTerm)
    );
  }

  if (cards.length === 0) {
    return '<div class="no-results"><div class="no-results-icon">🔍</div><div class="no-results-text">Koi result nahi mila — try another search</div></div>';
  }

  return cards.map((card, i) =>
    `<div class="card" onclick="toggleCard(this)" id="card-${topic.id}-${catIdx}-${i}">
      <div class="card-header">
        <div class="card-title-area">
          <div class="card-method">${card.method}</div>
          <div class="card-desc">${card.desc}</div>
        </div>
        <div class="card-toggle">+</div>
      </div>
      <div class="card-code">
        <div class="code-inner">
          <pre>${highlightCode(card.code)}</pre>
        </div>
      </div>
    </div>`
  ).join('');
}

function switchTopic(idx) {
  currentTopic = idx;
  currentCat = 0;
  renderTopicTabs();
  renderContent();
  updateSearchCount();
}

function switchCat(topicIdx, catIdx) {
  if (topicIdx !== currentTopic) {
    currentTopic = topicIdx;
    renderTopicTabs();
  }
  currentCat = catIdx;
  renderContent();
  updateSearchCount();
}

function toggleCard(el) {
  el.classList.toggle('open');
}

function updateSearchCount() {
  const topic = ALL_TOPICS[currentTopic];
  const cat = topic.categories[currentCat];
  if (!cat) return;
  
  let total = cat.cards.length;
  let shown = cat.cards.length;
  
  if (searchTerm) {
    shown = cat.cards.filter(c =>
      c.method.toLowerCase().includes(searchTerm) ||
      c.desc.toLowerCase().includes(searchTerm) ||
      c.code.toLowerCase().includes(searchTerm)
    ).length;
  }

  const countEl = document.getElementById('searchCount');
  if (searchTerm) {
    countEl.textContent = `${shown}/${total}`;
  } else {
    countEl.textContent = '';
  }
}

// Search with cross-category matching
function handleSearch(value) {
  searchTerm = value.toLowerCase().trim();

  if (searchTerm) {
    // Find best matching category
    const topic = ALL_TOPICS[currentTopic];
    let bestCat = currentCat;
    let bestCount = 0;

    topic.categories.forEach((cat, ci) => {
      const count = cat.cards.filter(c =>
        c.method.toLowerCase().includes(searchTerm) ||
        c.desc.toLowerCase().includes(searchTerm) ||
        c.code.toLowerCase().includes(searchTerm)
      ).length;
      if (count > bestCount) {
        bestCount = count;
        bestCat = ci;
      }
    });

    // Also check other topics if nothing found
    if (bestCount === 0) {
      ALL_TOPICS.forEach((t, ti) => {
        t.categories.forEach((cat, ci) => {
          const count = cat.cards.filter(c =>
            c.method.toLowerCase().includes(searchTerm) ||
            c.desc.toLowerCase().includes(searchTerm) ||
            c.code.toLowerCase().includes(searchTerm)
          ).length;
          if (count > bestCount) {
            bestCount = count;
            bestCat = ci;
            currentTopic = ti;
            renderTopicTabs();
          }
        });
      });
    }

    currentCat = bestCat;
  }

  renderContent();
  updateSearchCount();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderTopicTabs();
  renderContent();

  const searchBar = document.getElementById('searchBar');
  let debounceTimer;
  searchBar.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => handleSearch(e.target.value), 200);
  });

  // Keyboard shortcut: / to focus search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchBar) {
      e.preventDefault();
      searchBar.focus();
    }
    if (e.key === 'Escape') {
      searchBar.value = '';
      handleSearch('');
      searchBar.blur();
    }
  });
});
