import { state } from '../core/store.js';
import { fakeAI, saveTruck, addVerifiedFix, buildQuote, toast } from '../core/actions.js';

function truckCard(){
  const t = state.activeTruck;
  return `<div class="truck-grid">
    ${['unit','vin','year','make','model','engine','esn','cpl'].map(k=>`<div class="mini"><small>${k}</small><b>${t[k]||'—'}</b></div>`).join('')}
  </div>`;
}
function moduleCard(icon,title,sub,route){ return `<button class="module" data-route-card="${route}"><span class="ico">${icon}</span><b>${title}</b><small>${sub}</small></button>`; }

function dashboard(){ return `<section class="hero"><div class="card"><h1 class="title">ForgeLine <span class="accent">AI</span></h1><p class="sub">A new Rolling Wrench Diesel command system built clean, modular, mobile-first, and ready to expand without crashing.</p><div class="searchbar"><input id="quickAsk" placeholder="Ask diesel question, VIN, part number, fault code, symptom..."/><button class="btn" id="quickAskBtn">Run AI</button></div><div id="quickOut" class="output">Ready. Enter a VIN, part number, fault code, symptom, or repair question.</div></div><div class="card"><div class="screen-head"><h2>Active Truck</h2><button class="btn secondary" data-route-card="vin">Change</button></div>${truckCard()}</div></section><section class="grid" style="margin-top:14px">${moduleCard('🧠','Ask ForgeLine','Chat-style diesel repair brain','ask')}${moduleCard('📸','Vision Scan','Camera/photo repair analysis','vision')}${moduleCard('🚛','VIN / Truck ID','Decode and save active unit','vin')}${moduleCard('⚙️','Parts Grid','OEM/cross reference workflow','parts')}${moduleCard('⚡','Fault Doctor','SPN/FMI/code diagnostic trees','faults')}${moduleCard('🧰','Procedure Genius','Step-by-step repair process','procedure')}${moduleCard('✅','Verified Fixes','Save what actually worked','verified')}${moduleCard('💵','Quotes / Invoices','Build money paperwork','quote')}</section>`; }

function ask(){ return `<div class="card"><div class="screen-head"><h1>Ask ForgeLine</h1><button class="btn secondary" data-route="dashboard">Home</button></div><textarea id="askInput" rows="5" placeholder="Example: 2014 ISX soot out exhaust no power derate, DOC/DPF off..."></textarea><div class="searchbar"><button class="btn" id="askBtn">Answer</button><button class="btn secondary" id="clearAsk">Clear</button></div><div id="askOut" class="output">Ready for diesel diagnostics, parts, procedures, quotes, and shop workflow.</div></div>`; }

function vision(){ return `<div class="split"><div class="card"><h1>Vision Scan</h1><p class="sub">Photo/camera workflow placeholder wired and ready for Supabase Edge Function.</p><input id="visionFile" type="file" accept="image/*" capture="environment"/><textarea id="visionQuestion" rows="4" placeholder="What do you want checked in this picture?"></textarea><button class="btn" id="visionBtn">Analyze Image</button></div><div class="card"><h2>Vision Output</h2><div id="visionPreview" class="output">No image selected.</div><div id="visionOut" class="output" style="margin-top:10px">Ready.</div></div></div>`; }
function vin(){ return `<div class="card"><h1>VIN / Truck ID</h1><form id="truckForm" class="split"><div><input name="unit" placeholder="Unit #"><input name="vin" placeholder="VIN"><input name="year" placeholder="Year"><input name="make" placeholder="Make"></div><div><input name="model" placeholder="Model"><input name="engine" placeholder="Engine"><input name="esn" placeholder="ESN"><input name="cpl" placeholder="CPL"></div><button class="btn" style="grid-column:1/-1">Save Active Truck</button></form></div>`; }
function parts(){ return `<div class="card"><h1>Parts Grid</h1><div class="searchbar"><input id="partsInput" placeholder="Part number, VIN, ESN, axle tag, brake tag..."><button class="btn" id="partsBtn">Lookup</button></div><div id="partsOut" class="output">Use exact tag/VIN/ESN before ordering. This page is wired and ready for supplier/API hooks.</div></div>`; }
function faults(){ return `<div class="card"><h1>Fault Doctor</h1><div class="split"><input id="spn" placeholder="SPN / code"><input id="fmi" placeholder="FMI / description"></div><textarea id="symptom" rows="4" placeholder="Symptoms, engine, active/inactive, tests already done..."></textarea><button class="btn" id="faultBtn">Build Diagnostic Tree</button><div id="faultOut" class="output">Ready.</div></div>`; }
function procedure(){ return `<div class="card"><h1>Procedure Genius</h1><textarea id="procInput" rows="5" placeholder="Example: replace ISX turbo actuator, clutch quote, wheel seal, Red Dot HVAC box..."></textarea><button class="btn" id="procBtn">Generate Procedure</button><div id="procOut" class="output">Ready.</div></div>`; }
function verified(){ return `<div class="split"><div class="card"><h1>Verified Fixes</h1><input id="fixTitle" placeholder="Fix title"><textarea id="fixBody" rows="4" placeholder="Complaint, cause, correction, parts, labor..."></textarea><button class="btn" id="fixBtn">Save Fix</button></div><div class="card"><h2>Saved Fixes</h2><div class="list">${state.fixes.length ? state.fixes.map(f=>`<div class="row"><div><b>${f.title}</b><br><small>${f.body}</small></div><span class="badge">Saved</span></div>`).join('') : '<div class="output">No verified fixes yet.</div>'}</div></div></div>`; }
function repairhud(){ return `<div class="card"><h1>Repair HUD</h1><div class="grid">${['Safety Lockout','Photos','Parts Used','Labor Timer','Customer Notes','Signature','Final Test','Send Invoice'].map(x=>`<button class="module" data-action="toast" data-msg="${x} opened"><span class="ico">▣</span><b>${x}</b><small>Working button</small></button>`).join('')}</div></div>`; }
function quote(){ return `<div class="card"><h1>Quotes / Invoices</h1><div class="split"><input id="qCustomer" placeholder="Customer"><input id="qJob" placeholder="Job description"><input id="qHours" type="number" placeholder="Labor hours"><input id="qParts" type="number" placeholder="Parts"><input id="qSupplies" type="number" placeholder="Supplies"><input id="qService" type="number" placeholder="Service call"></div><button class="btn" id="quoteBtn">Build Quote</button><div id="quoteOut" class="output">Ready.</div></div>`; }
function settings(){ return `<div class="card"><h1>Settings</h1><div class="list"><div class="row"><b>Shop</b><span>${state.shop.name}</span></div><div class="row"><b>Phone</b><span>${state.shop.phone}</span></div><div class="row"><b>Labor Rate</b><span>$${state.shop.laborRate}/hr</span></div><div class="row"><b>Theme</b><span>${state.settings.theme}</span></div></div><button class="btn" data-action="toast" data-msg="Settings framework ready">Test Settings</button></div>`; }

export const screens = { dashboard, ask, vision, vin, parts, faults, procedure, verified, repairhud, quote, settings };

export function bindDynamic(){
  document.addEventListener('click', e=>{
    if(e.target.id==='quickAskBtn') document.getElementById('quickOut').textContent = fakeAI(document.getElementById('quickAsk').value);
    if(e.target.id==='askBtn') document.getElementById('askOut').textContent = fakeAI(document.getElementById('askInput').value);
    if(e.target.id==='clearAsk'){ document.getElementById('askInput').value=''; document.getElementById('askOut').textContent='Cleared.'; }
    if(e.target.id==='visionBtn') document.getElementById('visionOut').textContent = 'Vision scan frontend is working. Connect Supabase function rolling-wrench-vision-ai for live image analysis.';
    if(e.target.id==='partsBtn') document.getElementById('partsOut').textContent = fakeAI('part '+document.getElementById('partsInput').value);
    if(e.target.id==='faultBtn') document.getElementById('faultOut').textContent = fakeAI('fault '+document.getElementById('spn').value+' '+document.getElementById('fmi').value+' '+document.getElementById('symptom').value);
    if(e.target.id==='procBtn') document.getElementById('procOut').textContent = 'Procedure draft:\n1. Confirm complaint and unit info.\n2. Lockout/tagout and make safe.\n3. Inspect related components.\n4. Remove/repair with photos.\n5. Replace seals/gaskets/fluids as needed.\n6. Test, document, quote/invoice.';
    if(e.target.id==='fixBtn'){ addVerifiedFix({title:document.getElementById('fixTitle').value||'Untitled Fix', body:document.getElementById('fixBody').value||'No notes'}); window.dispatchEvent(new HashChangeEvent('hashchange')); }
    if(e.target.id==='quoteBtn'){
      const data={hours:qHours.value,parts:qParts.value,supplies:qSupplies.value,serviceCall:qService.value}; const q=buildQuote(data);
      quoteOut.textContent = `Customer: ${qCustomer.value||'Customer'}\nJob: ${qJob.value||'Repair'}\nLabor: $${q.labor.toFixed(2)}\nService Call: $${q.service.toFixed(2)}\nParts: $${q.parts.toFixed(2)}\nSupplies: $${q.supplies.toFixed(2)}\nSubtotal: $${q.subtotal.toFixed(2)}\nTax: $${q.tax.toFixed(2)}\nTOTAL: $${q.total.toFixed(2)}\n\nSignature required. Price may vary if additional damage/parts are found.`;
    }
  });
  document.addEventListener('change', e=>{
    if(e.target.id==='visionFile'){
      const file=e.target.files?.[0]; const prev=document.getElementById('visionPreview'); if(!file||!prev)return; prev.textContent=`Selected: ${file.name}\nReady to analyze.`;
    }
  });
  document.addEventListener('submit', e=>{
    if(e.target.id==='truckForm'){ e.preventDefault(); saveTruck(e.target); location.hash='dashboard'; location.reload(); }
  });
}
