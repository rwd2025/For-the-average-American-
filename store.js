const defaults = {
  shop: { name: 'Rolling Wrench Diesel', phone: '260-502-6222', laborRate: 135, serviceCall: 250, taxRate: 0 },
  activeTruck: { unit: 'NONE', vin: 'NONE', year: '—', make: '—', model: '—', engine: '—', esn: '—', cpl: '—' },
  fixes: [],
  jobs: [],
  settings: { voice: false, autoRead: false, theme: 'ForgeLine Lime' }
};

const KEY = 'forgeline-ai-state-v1';

export function loadState(){
  try { return structuredClone({ ...defaults, ...(JSON.parse(localStorage.getItem(KEY) || '{}')) }); }
  catch { return structuredClone(defaults); }
}
export function saveState(state){ localStorage.setItem(KEY, JSON.stringify(state)); }
export const state = loadState();
export function update(mutator){ mutator(state); saveState(state); return state; }
