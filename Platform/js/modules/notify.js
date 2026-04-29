import { constructElement } from './constructElement.js';

export function notify(message, options = {}) {
  const { type = 'info', timeout = 4000, containerId = 'prometheus-notifications' } = options;
  let container = document.getElementById(containerId);
  if (!container) {
    container = constructElement('div', { id: containerId, className: 'prometheus-notifications', attrs: { role: 'status', 'aria-live': 'polite' } });
    document.body.appendChild(container);
  }
  const toast = constructElement('div', { className: ['prometheus-toast', `prometheus-toast--${type}`], text: message });
  container.appendChild(toast);
  if (timeout > 0) window.setTimeout(() => toast.remove(), timeout);
  return toast;
}
