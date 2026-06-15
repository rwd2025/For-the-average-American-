import { screens } from '../screens/index.js';
import { toast } from './actions.js';

let current = 'dashboard';
export function route(name='dashboard'){
  current = screens[name] ? name : 'dashboard';
  const app = document.getElementById('app');
  app.innerHTML = screens[current]();
  app.focus();
  document.querySelectorAll('[data-route]').forEach(b => b.classList.toggle('active', b.dataset.route === current));
  document.getElementById('drawer')?.classList.remove('open');
  bindScreenActions();
}

function bindScreenActions(){
  document.querySelectorAll('[data-action="toast"]').forEach(btn => btn.addEventListener('click', () => toast(btn.dataset.msg || 'Working')));
  document.querySelectorAll('[data-route-card]').forEach(btn => btn.addEventListener('click', () => route(btn.dataset.routeCard)));
}

export function initRouter(){
  document.addEventListener('click', e => {
    const routeBtn = e.target.closest('[data-route]');
    if(routeBtn) route(routeBtn.dataset.route);
    const action = e.target.closest('[data-action]');
    if(action?.dataset.action === 'toggle-menu') document.getElementById('drawer')?.classList.toggle('open');
  });
  route(location.hash?.replace('#','') || 'dashboard');
}
