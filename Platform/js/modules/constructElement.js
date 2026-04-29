/**
 * Construct a DOM element from a plain options object.
 *
 * @param {string} tag - Element tag name.
 * @param {object} options - Element options.
 * @param {string} [options.text] - Text content.
 * @param {string} [options.html] - Inner HTML. Prefer text unless trusted.
 * @param {string|string[]} [options.className] - Class or class list.
 * @param {Record<string,string>} [options.attrs] - Attributes to set.
 * @param {string} [options.id] - Element id.
 * @param {string} [options.src] - Source URL for media elements.
 * @param {string} [options.href] - Link target.
 * @param {string} [options.alt] - Alt text for images/media where applicable.
 * @param {Node[]} [options.children] - Child nodes.
 * @returns {HTMLElement}
 */
export function constructElement(tag, options = {}) {
  const element = document.createElement(tag);

  if (options.id) element.id = options.id;
  if (options.text !== undefined) element.textContent = options.text;
  if (options.html !== undefined) element.innerHTML = options.html;
  if (options.className) {
    const classes = Array.isArray(options.className) ? options.className : String(options.className).split(/\s+/);
    element.classList.add(...classes.filter(Boolean));
  }
  if (options.src) element.setAttribute('src', options.src);
  if (options.href) element.setAttribute('href', options.href);
  if (options.alt !== undefined) element.setAttribute('alt', options.alt);
  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      if (value !== undefined && value !== null) element.setAttribute(key, String(value));
    }
  }
  if (options.children) {
    for (const child of options.children) {
      if (child) element.appendChild(child);
    }
  }

  return element;
}
