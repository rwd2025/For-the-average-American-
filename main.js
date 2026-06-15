import { initRouter, route } from './core/router.js';
import { bindDynamic } from './screens/index.js';

window.ForgeLine = { route };
window.addEventListener('hashchange', () => route(location.hash.replace('#','') || 'dashboard'));

if('serviceWorker' in navigator){
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}

bindDynamic();
initRouter();
