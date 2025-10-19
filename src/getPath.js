if (typeof CSS === 'undefined') {
  global.CSS = {
    /**
     * Экранирует специальные символы в строке для использования в CSS селекторах
     * @param {string} value - Строка для экранирования
     * @returns {string} Экранированная строка
     */
    escape: function (value) {
      return value.replace(/([^\w-])/g, '\\$1');
    },
  };
}
export function getPath(element) {
  if (!(element instanceof Element)) {
    throw new Error('Аргумент должен быть элементом DOM');
  }

  // Сразу проверяем id — возвращаем только #id
  if (element.id) {
    return `#${CSS.escape(element.id)}`;
  }

  const parts = [];

  while (element && element.nodeType === Node.ELEMENT_NODE) {
    let selector = element.nodeName.toLowerCase();

    // Классы (максимум 2)
    if (element.classList.length > 0) {
      const classes = Array.from(element.classList)
        .slice(0, 2)
        .map(cls => `.${CSS.escape(cls)}`)
        .join('');
      selector += classes;
    }

    const parent = element.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(
        child => child.nodeName === element.nodeName
      );
      if (siblings.length > 1) {
        const index = siblings.indexOf(element) + 1;
        selector += `:nth-child(${index})`;
      }
    }

    parts.unshift(selector);

    const fullSelector = parts.join(' > ');
    if (document.querySelectorAll(fullSelector).length === 1) {
      return fullSelector;
    }

    element = element.parentElement;
  }

  return parts.join(' > ');
}
