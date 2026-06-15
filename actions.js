import { state, update } from './store.js';

export function toast(msg){
  const el = document.getElementById('toast');
  if(!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(()=>el.classList.remove('show'), 2200);
}

export function fakeAI(question){
  const q = String(question || '').trim();
  if(!q) return 'Enter a VIN, fault code, symptom, part number, or repair question.';
  const lower = q.toLowerCase();
  if(lower.includes('vin')) return 'VIN workflow ready. Paste or scan the VIN, then verify year/make/model/engine before ordering parts.';
  if(lower.includes('fault') || lower.includes('spn') || lower.includes('fmi')) return 'Fault Doctor ready. Add SPN/FMI, engine, active/inactive status, and symptoms. I will rank likely causes and checks.';
  if(lower.includes('part')) return 'Parts Grid ready. Use VIN/ESN/CPL/tag when possible. I will show exact match, cross refs, confidence, and verify-before-order warnings.';
  return `ForgeLine AI draft answer for: "${q}"\n\n1. Identify system and complaint.\n2. Verify truck/VIN/engine info.\n3. Check power, grounds, fluids, leaks, and active codes.\n4. Build parts list only after tag/VIN/ESN verification.\n5. Add labor, supplies, and notes to quote.`;
}

export function saveTruck(form){
  const truck = Object.fromEntries(new FormData(form).entries());
  update(s=>{ s.activeTruck = { ...s.activeTruck, ...truck }; });
  toast('Active truck saved');
}

export function addVerifiedFix(data){
  update(s=>{ s.fixes.unshift({ id: Date.now(), date: new Date().toLocaleString(), ...data }); });
  toast('Verified fix saved');
}

export function buildQuote(data){
  const labor = Number(data.hours || 0) * Number(state.shop.laborRate || 135);
  const service = Number(data.serviceCall || state.shop.serviceCall || 0);
  const parts = Number(data.parts || 0);
  const supplies = Number(data.supplies || 0);
  const subtotal = labor + service + parts + supplies;
  const tax = parts * Number(state.shop.taxRate || 0);
  const total = subtotal + tax;
  return { labor, service, parts, supplies, subtotal, tax, total };
}
