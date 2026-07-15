import { store } from './utils/store.js';

class Router {
  constructor() {
    this.routes = {};
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  addRoute(path, renderFunction) {
    this.routes[path] = renderFunction;
  }

  handleRoute() {
    let path = window.location.hash.slice(1) || '/';
    // Remove query params if any
    path = path.split('?')[0];

    const appDiv = document.getElementById('app-content');
    if (!appDiv) return;

    if (this.routes[path]) {
      this.routes[path](appDiv);
    } else {
      appDiv.innerHTML = '<div class="container" style="padding-top:100px; text-align:center;"><h2>404 - Sayfa Bulunamadı</h2></div>';
    }
  }

  init() {
    this.handleRoute();
  }
}

export const router = new Router();
