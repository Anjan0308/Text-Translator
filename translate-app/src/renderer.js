const LANGUAGES = [
  { name: "English", code: "en" },
  { name: "Spanish", code: "es" },
  { name: "French", code: "fr" },
  { name: "German", code: "de" },
  { name: "Italian", code: "it" },
  { name: "Portuguese", code: "pt" },
  { name: "Dutch", code: "nl" },
  { name: "Russian", code: "ru" },
  { name: "Mandarin Chinese", code: "zh" },
  { name: "Japanese", code: "ja" },
  { name: "Korean", code: "ko" },
  { name: "Arabic", code: "ar" },
  { name: "Hindi", code: "hi" },
  { name: "Gujarati", code: "gu" },
  { name: "Bengali", code: "bn" },
  { name: "Urdu", code: "ur" },
  { name: "Punjabi", code: "pa" },
  { name: "Turkish", code: "tr" },
  { name: "Vietnamese", code: "vi" },
  { name: "Thai", code: "th" },
  { name: "Indonesian", code: "id" },
  { name: "Polish", code: "pl" },
  { name: "Swedish", code: "sv" },
  { name: "Greek", code: "el" },
  { name: "Hebrew", code: "he" },
  { name: "Ukrainian", code: "uk" }
];

const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const charCount = document.getElementById('charCount');
const translateBtn = document.getElementById('translateBtn');
const statusEl = document.getElementById('status');
const swapBtn = document.getElementById('swapBtn');
const clearBtn = document.getElementById('clearBtn');
const copyBtn = document.getElementById('copyBtn');
const modeDot = document.getElementById('modeDot');
const modeLabel = document.getElementById('modeLabel');

const sourcePick = document.getElementById('sourcePick');
const targetPick = document.getElementById('targetPick');
const sourceLabel = document.getElementById('sourceLabel');
const targetLabel = document.getElementById('targetLabel');

const settingsBtn = document.getElementById('settingsBtn');
const settingsOverlay = document.getElementById('settingsOverlay');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const modeFreeRadio = document.getElementById('modeFree');
const modeApiRadio = document.getElementById('modeApi');
const apiKeySection = document.getElementById('apiKeySection');
const apiKeyInput = document.getElementById('apiKeyInput');
const keyStatus = document.getElementById('keyStatus');

const langOverlay = document.getElementById('langOverlay');
const langModalTitle = document.getElementById('langModalTitle');
const closeLangBtn = document.getElementById('closeLangBtn');
const langSearch = document.getElementById('langSearch');
const langList = document.getElementById('langList');

let currentMode = 'free';
let sourceLang = 'auto';
let targetLang = 'Spanish';
let pickerTarget = null; // 'source' | 'target'

function langCodeFor(name) {
  const lang = LANGUAGES.find(l => l.name === name);
  return lang ? lang.code : 'en';
}

function updateModeIndicator() {
  modeLabel.textContent = currentMode === 'api' ? 'Claude API' : 'Free';
  modeDot.classList.toggle('active', currentMode === 'api');
}

function renderLangLabels() {
  sourceLabel.textContent = sourceLang === 'auto' ? 'Detect language' : sourceLang;
  targetLabel.textContent = targetLang;
}

async function loadPrefs() {
  const prefs = await window.desktopAPI.getPrefs();
  sourceLang = prefs.sourceLang || 'auto';
  targetLang = prefs.targetLang || 'Spanish';
  renderLangLabels();

  currentMode = await window.desktopAPI.getMode();
  updateModeIndicator();

  const hasKey = await window.desktopAPI.hasApiKey();
  if (hasKey) {
    keyStatus.textContent = 'A key is saved on this device.';
  }
}

async function savePrefs() {
  await window.desktopAPI.savePrefs({ sourceLang, targetLang });
}

inputText.addEventListener('input', () => {
  charCount.textContent = `${inputText.value.length}`;
});

clearBtn.addEventListener('click', () => {
  inputText.value = '';
  charCount.textContent = '0';
  inputText.focus();
});

copyBtn.addEventListener('click', () => {
  const text = outputText.textContent;
  if (!text || outputText.classList.contains('placeholder')) return;
  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = 'Copied';
    setTimeout(() => copyBtn.textContent = 'Copy', 1200);
  });
});

swapBtn.addEventListener('click', () => {
  if (sourceLang === 'auto') return;
  const tmp = sourceLang;
  sourceLang = targetLang;
  targetLang = tmp;
  renderLangLabels();
  savePrefs();
  if (!outputText.classList.contains('placeholder')) {
    inputText.value = outputText.textContent;
    charCount.textContent = `${inputText.value.length}`;
  }
});

// --- Language picker modal ---

function openLangPicker(which) {
  pickerTarget = which;
  langModalTitle.textContent = which === 'source' ? 'Translate from' : 'Translate to';
  langSearch.value = '';
  renderLangList('');
  langOverlay.classList.add('open');
  setTimeout(() => langSearch.focus(), 50);
}

function renderLangList(filter) {
  langList.innerHTML = '';
  const q = filter.trim().toLowerCase();

  const items = [];
  if (pickerTarget === 'source') {
    items.push({ name: 'auto', display: 'Detect language' });
  }
  LANGUAGES.forEach(l => items.push({ name: l.name, display: l.name }));

  const filtered = items.filter(it => it.display.toLowerCase().includes(q));
  const currentVal = pickerTarget === 'source' ? sourceLang : targetLang;

  filtered.forEach(it => {
    const row = document.createElement('div');
    row.className = 'lang-item' + (it.name === currentVal ? ' selected' : '');
    row.innerHTML = `<span>${it.display}</span>` + (it.name === currentVal ? '<span class="check">✓</span>' : '');
    row.addEventListener('click', () => {
      if (pickerTarget === 'source') {
        sourceLang = it.name;
      } else {
        targetLang = it.name;
      }
      renderLangLabels();
      savePrefs();
      langOverlay.classList.remove('open');
    });
    langList.appendChild(row);
  });

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.style.padding = '14px 12px';
    empty.style.fontSize = '13px';
    empty.style.color = 'var(--ink-faint)';
    empty.textContent = 'No matches.';
    langList.appendChild(empty);
  }
}

sourcePick.addEventListener('click', () => openLangPicker('source'));
targetPick.addEventListener('click', () => openLangPicker('target'));
closeLangBtn.addEventListener('click', () => langOverlay.classList.remove('open'));
langOverlay.addEventListener('click', (e) => {
  if (e.target === langOverlay) langOverlay.classList.remove('open');
});
langSearch.addEventListener('input', () => renderLangList(langSearch.value));

// --- Settings modal ---

settingsBtn.addEventListener('click', async () => {
  if (currentMode === 'api') {
    modeApiRadio.checked = true;
    apiKeySection.style.display = 'block';
  } else {
    modeFreeRadio.checked = true;
    apiKeySection.style.display = 'none';
  }
  const existingKey = await window.desktopAPI.getApiKey();
  if (existingKey) {
    apiKeyInput.placeholder = 'Key saved — enter a new value to replace it';
  }
  settingsOverlay.classList.add('open');
});

closeSettingsBtn.addEventListener('click', () => {
  settingsOverlay.classList.remove('open');
});

settingsOverlay.addEventListener('click', (e) => {
  if (e.target === settingsOverlay) settingsOverlay.classList.remove('open');
});

[modeFreeRadio, modeApiRadio].forEach(radio => {
  radio.addEventListener('change', () => {
    apiKeySection.style.display = modeApiRadio.checked ? 'block' : 'none';
  });
});

saveSettingsBtn.addEventListener('click', async () => {
  const selectedMode = modeApiRadio.checked ? 'api' : 'free';
  await window.desktopAPI.saveMode(selectedMode);
  currentMode = selectedMode;
  updateModeIndicator();

  const newKey = apiKeyInput.value.trim();
  if (newKey) {
    await window.desktopAPI.saveApiKey(newKey);
    keyStatus.textContent = 'Key saved securely.';
    apiKeyInput.value = '';
  }

  settingsOverlay.classList.remove('open');
});

// --- Translation backends ---

async function translateFree(text, source, target) {
  const sourceCode = source === 'auto' ? 'auto' : langCodeFor(source);
  const targetCode = langCodeFor(target);
  const langpair = `${sourceCode}|${targetCode}`;

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langpair)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  const data = await response.json();

  if (!data.responseData || typeof data.responseData.translatedText !== 'string') {
    throw new Error('No translation returned');
  }
  return data.responseData.translatedText;
}

async function translateWithApi(text, source, target) {
  const apiKey = await window.desktopAPI.getApiKey();
  if (!apiKey) {
    throw new Error('NO_API_KEY');
  }

  const systemPrompt = source === 'auto'
    ? `You are a translation engine. Detect the source language automatically and translate the user's text into ${target}. Respond with ONLY the translated text and nothing else: no explanations, no quotation marks, no language labels, no preamble.`
    : `You are a translation engine. Translate the user's text from ${source} to ${target}. Respond with ONLY the translated text and nothing else: no explanations, no quotation marks, no language labels, no preamble.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        { role: "user", content: text }
      ]
    })
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    throw new Error(`API request failed (${response.status}): ${errBody.slice(0, 200)}`);
  }

  const data = await response.json();
  return data.content
    .filter(block => block.type === 'text')
    .map(block => block.text)
    .join('')
    .trim();
}

async function translate() {
  const text = inputText.value.trim();
  if (!text) {
    statusEl.textContent = 'Enter some text first';
    statusEl.className = 'status error';
    return;
  }

  translateBtn.disabled = true;
  statusEl.innerHTML = '<span class="spinner"></span>Translating…';
  statusEl.className = 'status';

  try {
    let translated;
    if (currentMode === 'api') {
      try {
        translated = await translateWithApi(text, sourceLang, targetLang);
      } catch (err) {
        if (err.message === 'NO_API_KEY') {
          statusEl.textContent = 'No API key set. Open settings to add one.';
          statusEl.className = 'status error';
          translateBtn.disabled = false;
          return;
        }
        throw err;
      }
    } else {
      translated = await translateFree(text, sourceLang, targetLang);
    }

    outputText.textContent = translated;
    outputText.classList.remove('placeholder');
    statusEl.textContent = '';
  } catch (err) {
    console.error(err);
    statusEl.textContent = 'Translation failed. Check your connection or settings.';
    statusEl.className = 'status error';
  } finally {
    translateBtn.disabled = false;
  }
}

translateBtn.addEventListener('click', translate);

inputText.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    translate();
  }
});

loadPrefs();
