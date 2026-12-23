(function (root) {
  'use strict';

  const STORAGE_KEY = 'kitchensafe-data-v1';
  const DEFAULT_DATA = Object.freeze({
    temperatures: [],
    incidents: [],
    equipment: [],
    tasks: [
      { id: 1, name: 'Clean and sanitise food preparation benches', done: false, date: '' },
      { id: 2, name: 'Clean and sanitise sinks and taps', done: false, date: '' },
      { id: 3, name: 'Check floors and remove waste', done: false, date: '' },
      { id: 4, name: 'Clean handles and high-touch surfaces', done: false, date: '' }
    ]
  });

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function normalizeData(value) {
    const defaults = cloneDefaults();
    if (!value || typeof value !== 'object' || Array.isArray(value)) return defaults;
    for (const key of ['temperatures', 'incidents', 'equipment', 'tasks']) {
      if (Array.isArray(value[key])) defaults[key] = value[key];
    }
    return defaults;
  }

  function loadData(storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      return raw ? normalizeData(JSON.parse(raw)) : cloneDefaults();
    } catch {
      return cloneDefaults();
    }
  }

  function saveData(storage, value) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function localDate(date) {
    const d = date || new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function csvCell(value) {
    let text = String(value ?? '');
    // Prevent spreadsheet formula execution when a CSV is opened in Excel/Sheets.
    if (/^[\s\u0000-\u001f]*[=+@-]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function createId() {
    if (root.crypto && typeof root.crypto.randomUUID === 'function') return root.crypto.randomUUID();
    return `ks-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  const api = { STORAGE_KEY, DEFAULT_DATA, cloneDefaults, normalizeData, loadData, saveData, localDate, escapeHtml, csvCell, createId };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.KitchenSafeCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
