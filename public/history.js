// Reports and the unsent draft live in localStorage, in this browser only.
const KEY = 'briefready.history.v1';
const DRAFT = 'briefready.draft.v1';
const LIMIT = 50;

export function list() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(data) ? data.filter((r) => r && r.id && Array.isArray(r.items) && typeof r.request === 'string') : [];
  } catch {
    return [];
  }
}

function write(reports) {
  try {
    localStorage.setItem(KEY, JSON.stringify(reports));
    return true;
  } catch {
    return false;
  }
}

// Returns false when the browser refused to store it (full or blocked).
export function save(report) {
  return write([report, ...list().filter((r) => r.id !== report.id)]
    .sort((a, b) => b.createdAt - a.createdAt).slice(0, LIMIT));
}
export const remove = (id) => write(list().filter((r) => r.id !== id));
export const clear = () => write([]);

export function loadDraft() {
  try { return localStorage.getItem(DRAFT) || ''; } catch { return ''; }
}
export function saveDraft(text) {
  try { localStorage.setItem(DRAFT, text); } catch { /* typing still works */ }
}
