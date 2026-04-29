import { constructElement } from '../js/modules/constructElement.js';
import { notify } from '../js/modules/notify.js';

const TYPES = ['js-module', 'js-class', 'css-theme', 'css-component', 'php-helper', 'database-helper', 'ui-component', 'template'];
const STATUSES = ['active', 'draft', 'deprecated', 'experimental'];
const state = { components: [], filtered: [], selectedId: '', query: '', filters: { type: '', status: '', tag: '', owner: '' } };

const $ = (id) => document.getElementById(id);
const els = {
  catalogue: $('catalogue'), detail: $('detail'), summary: $('summary'), resultCount: $('resultCount'), jsonOutput: $('jsonOutput'),
  search: $('search'), typeFilter: $('typeFilter'), statusFilter: $('statusFilter'), tagFilter: $('tagFilter'), ownerFilter: $('ownerFilter'),
  activeFilterSummary: $('activeFilterSummary'),
  dialog: $('componentDialog'), form: $('componentForm'), dialogTitle: $('dialogTitle'), closeDialog: $('closeDialog'), cancelDialog: $('cancelDialog')
};

function normaliseComponent(component = {}) {
  const legacyType = component.type === 'css' ? 'css-component' : component.type === 'php-database-helper' ? 'database-helper' : component.type;
  return {
    id: component.id || slug(component.name || 'component'),
    name: component.name || '',
    type: legacyType || 'js-module',
    status: component.status || 'draft',
    path: component.path || '',
    description: component.description || '',
    usage: component.usage || '',
    example: component.example || '',
    owner: component.owner || 'platform',
    version: component.version || '0.1.0',
    createdAt: component.createdAt || component.date || '',
    updatedAt: component.updatedAt || component.date || '',
    tags: arrayValue(component.tags),
    dependencies: arrayValue(component.dependencies),
    notes: component.notes || '',
    replacementId: component.replacementId || '',
    deprecationReason: component.deprecationReason || ''
  };
}

async function init() {
  setupStaticSelects();
  bindEvents();
  try {
    const response = await fetch('./components.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const data = await response.json();
    state.components = Array.isArray(data) ? data.map(normaliseComponent) : [];
  } catch (error) {
    showEmpty(`components.json could not be loaded: ${error.message}. Add the first component with the form, then download and commit the generated JSON.`);
  }
  if (!state.components.length) showEmpty('No registered components yet. Add a reusable asset definition to create the first generated components.json entry.');
  refreshAll();
}

function setupStaticSelects() {
  populateSelect(els.form.elements.type, TYPES, '', false);
  populateSelect(els.form.elements.status, STATUSES, '', false);
  populateSelect(els.typeFilter, TYPES, 'All types');
  populateSelect(els.statusFilter, STATUSES, 'All statuses');
}

function bindEvents() {
  els.search.addEventListener('input', () => { state.query = els.search.value.trim().toLowerCase(); refreshAll(); });
  ['typeFilter', 'statusFilter', 'tagFilter', 'ownerFilter'].forEach((key) => els[key].addEventListener('change', () => {
    state.filters[key.replace('Filter', '')] = els[key].value; refreshAll();
  }));
  $('addComponent').addEventListener('click', () => openForm());
  $('downloadJson').addEventListener('click', downloadJson);
  $('copyAllJson').addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); copyText(jsonString(), 'Full generated JSON copied'); });
  els.closeDialog.addEventListener('click', () => els.dialog.close('cancel'));
  els.cancelDialog.addEventListener('click', () => els.dialog.close('cancel'));
  els.dialog.addEventListener('click', (event) => { if (event.target === els.dialog) els.dialog.close('cancel'); });
  els.form.addEventListener('submit', handleFormSubmit);
}

function refreshAll() {
  applyFilters();
  populateDynamicFilters();
  renderSummary();
  renderCards();
  renderDetail();
  renderJson();
}

function applyFilters() {
  state.filtered = state.components.filter((component) => {
    const haystack = [component.name, component.description, component.path, component.type, component.owner, component.status, ...component.tags].join(' ').toLowerCase();
    return (!state.query || haystack.includes(state.query))
      && (!state.filters.type || component.type === state.filters.type)
      && (!state.filters.status || component.status === state.filters.status)
      && (!state.filters.tag || component.tags.includes(state.filters.tag))
      && (!state.filters.owner || component.owner === state.filters.owner);
  });
  if (state.selectedId && !state.components.some((component) => component.id === state.selectedId)) state.selectedId = '';
}

function populateDynamicFilters() {
  populateSelect(els.tagFilter, unique(state.components.flatMap((c) => c.tags)), 'All tags', true, state.filters.tag);
  populateSelect(els.ownerFilter, unique(state.components.map((c) => c.owner).filter(Boolean)), 'All owners', true, state.filters.owner);
}

function renderSummary() {
  const active = state.components.filter((c) => c.status === 'active').length;
  const deprecated = state.components.filter((c) => c.status === 'deprecated').length;
  els.summary.replaceChildren(
    stat('Registered', state.components.length), stat('Active', active), stat('Types', unique(state.components.map((c) => c.type)).length), stat('Deprecated', deprecated)
  );
  els.resultCount.textContent = `${state.filtered.length} shown`;
  const activeFilters = [state.query ? `search: ${state.query}` : '', ...Object.entries(state.filters).map(([key, value]) => value ? `${key}: ${value}` : '')].filter(Boolean);
  els.activeFilterSummary.textContent = activeFilters.length ? activeFilters.join(' · ') : 'All components';
}

function renderCards() {
  if (!state.components.length) return;
  if (!state.filtered.length) {
    els.catalogue.replaceChildren(emptyState('No matching components', 'Try a wider search or reset one of the filters. Deprecated and draft components remain searchable.'));
    return;
  }
  els.catalogue.replaceChildren(...state.filtered.map((component) => {
    const card = constructElement('article', {
      className: ['component-card', component.id === state.selectedId ? 'selected' : '', component.status === 'deprecated' ? 'is-deprecated' : ''].filter(Boolean),
      attrs: { tabindex: '0', role: 'button', 'aria-label': `Select ${component.name}` }
    });
    card.append(
      constructElement('div', { className: 'type-icon', text: typeIcon(component.type), attrs: { title: component.type } }),
      constructElement('div', { className: 'card-main', children: [
        constructElement('div', { className: 'meta-line', children: [
          constructElement('h3', { text: component.name }),
          badge(component.status, `status-${component.status}`),
          constructElement('span', { className: 'card-badge-cluster', children: [badge(component.type), badge(component.owner), badge(`v${component.version}`)] })
        ] }),
        constructElement('p', { text: component.description })
      ]})
    );
    card.addEventListener('click', () => selectComponent(component.id));
    card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectComponent(component.id); } });
    return card;
  }));
}

function renderDetail() {
  const component = state.components.find((item) => item.id === state.selectedId) || state.filtered[0];
  if (!component) {
    els.detail.replaceChildren(constructElement('p', { className: 'placeholder', text: 'Select a component to inspect usage, examples, dependencies and JSON.' }));
    return;
  }
  state.selectedId = component.id;
  const deprecation = component.status === 'deprecated' || component.deprecationReason || component.replacementId
    ? constructElement('div', { className: 'deprecation-box', children: [constructElement('strong', { text: 'Deprecation' }), constructElement('p', { text: component.deprecationReason || 'Deprecated component.' }), component.replacementId ? constructElement('p', { text: `Replacement: ${component.replacementId}` }) : null] })
    : null;
  els.detail.replaceChildren(...[
    constructElement('div', { className: 'detail-section', children: [constructElement('p', { className: 'eyebrow', text: component.type }), constructElement('h2', { text: component.name }), constructElement('p', { text: component.description })] }),
    deprecation,
    detailBlock('Canonical path', component.path, true),
    detailBlock('Usage / import / include', component.usage || 'No usage snippet supplied.', true),
    detailBlock('Example', component.example || 'No example supplied.', true),
    detailBlock('Dependencies', component.dependencies.length ? component.dependencies.join(', ') : 'None'),
    detailBlock('Notes', component.notes || 'No notes supplied.'),
    detailBlock('Version and timestamps', `v${component.version} · created ${component.createdAt || 'unknown'} · updated ${component.updatedAt || 'unknown'}`),
    constructElement('div', { className: 'meta-line', children: component.tags.map(tagEl) }),
    constructElement('div', { className: 'copy-row', children: [
      button('Copy path', 'secondary-button', () => copyText(component.path, 'Path copied')),
      button('Copy usage', 'secondary-button', () => copyText(component.usage, 'Usage copied')),
      button('Copy example', 'secondary-button', () => copyText(component.example, 'Example copied')),
      button('Copy JSON', 'secondary-button', () => copyText(JSON.stringify(component, null, 2), 'Component JSON copied')),
      button('Edit', 'primary-button', () => openForm(component))
    ]})
  ].filter(Boolean));
}

function renderJson() { els.jsonOutput.textContent = jsonString(); }
function showEmpty(message) { els.catalogue.replaceChildren(emptyState('Catalogue is empty', message)); }
function emptyState(title, message) { return constructElement('div', { className: 'empty-state', children: [constructElement('h2', { text: title }), constructElement('p', { text: message }), button('Add first component', 'primary-button', () => openForm())] }); }
function stat(label, value) { return constructElement('div', { className: 'summary-pill', children: [constructElement('strong', { text: String(value) }), constructElement('span', { text: label })] }); }
function badge(text, extra = '') { return constructElement('span', { className: ['badge', extra].filter(Boolean), text }); }
function tagEl(text) { return constructElement('span', { className: 'tag', text: `#${text}` }); }
function typeIcon(type = '') {
  if (type.startsWith('js')) return '⚙️';
  if (type.startsWith('css')) return '🎨';
  if (type.startsWith('php')) return '🐘';
  if (type.includes('database')) return '🗄️';
  if (type.includes('ui')) return '🧩';
  if (type.includes('template')) return '📄';
  return '🔧';
}
function button(text, className, onClick) { const el = constructElement('button', { className, text, attrs: { type: 'button' } }); el.addEventListener('click', onClick); return el; }
function detailBlock(title, value, pre = false) { return constructElement('div', { className: 'detail-section', children: [constructElement('strong', { text: title }), pre ? constructElement('pre', { text: value }) : constructElement('p', { text: value })] }); }

function selectComponent(id) { state.selectedId = id; renderCards(); renderDetail(); }

function openForm(component = null) {
  els.form.reset();
  els.form.elements.mode.value = component ? 'edit' : 'add';
  els.dialogTitle.textContent = component ? `Edit ${component.name}` : 'Add component';
  const source = component || { id: '', name: '', type: 'js-module', status: 'active', path: '', description: '', usage: '', example: '', owner: 'platform', version: '1.0.0', createdAt: today(), updatedAt: today(), tags: [], dependencies: [], notes: '', replacementId: '', deprecationReason: '' };
  for (const [key, value] of Object.entries(source)) if (els.form.elements[key]) els.form.elements[key].value = Array.isArray(value) ? value.join(', ') : value;
  els.dialog.showModal();
}

function handleFormSubmit(event) {
  event.preventDefault();
  const component = normaliseComponent(Object.fromEntries(new FormData(els.form).entries()));
  component.tags = splitList(els.form.elements.tags.value);
  component.dependencies = splitList(els.form.elements.dependencies.value);
  const existingIndex = state.components.findIndex((item) => item.id === component.id);
  if (existingIndex >= 0) state.components[existingIndex] = component; else state.components.push(component);
  state.selectedId = component.id;
  els.dialog.close();
  refreshAll();
  notify(`${component.name} updated in generated JSON`, { type: 'success' });
}

function downloadJson() {
  const blob = new Blob([jsonString()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = constructElement('a', { href: url, attrs: { download: 'components.json' } });
  link.click();
  URL.revokeObjectURL(url);
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text || '');
    notify(message, { type: 'success', timeout: 2200 });
  } catch (error) {
    notify(`Copy failed: ${error.message}`, { type: 'error', timeout: 3000 });
  }
}
function jsonString() { return JSON.stringify(state.components, null, 2); }
function splitList(value = '') { return value.split(',').map((item) => item.trim()).filter(Boolean); }
function arrayValue(value) { return Array.isArray(value) ? value : splitList(String(value || '')); }
function unique(values) { return [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b)); }
function slug(value) { return String(value).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `component-${Date.now()}`; }
function today() { return new Date().toISOString().slice(0, 10); }
function populateSelect(select, values, firstLabel = '', preserve = true, selected = select?.value || '') {
  const options = firstLabel ? [constructElement('option', { text: firstLabel, attrs: { value: '' } })] : [];
  options.push(...values.map((value) => constructElement('option', { text: value, attrs: { value } })));
  select.replaceChildren(...options);
  if (preserve) select.value = selected;
}

init();
