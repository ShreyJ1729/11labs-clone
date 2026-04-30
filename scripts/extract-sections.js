// Find all <section> and major content blocks
(function() {
  const result = [];

  // Find all sections (and large divs that act as sections)
  const candidates = [
    ...document.querySelectorAll('section'),
    ...document.querySelectorAll('header'),
    ...document.querySelectorAll('footer'),
    ...document.querySelectorAll('main > div > *'),
    ...document.querySelectorAll('#content > *'),
    ...document.querySelectorAll('#content > div > *'),
  ];

  const seen = new Set();
  candidates.forEach(el => {
    if (seen.has(el)) return;
    seen.add(el);
    const rect = el.getBoundingClientRect();
    if (rect.height < 50) return;
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const heading = el.querySelector('h1, h2, h3')?.textContent?.trim() || '';
    result.push({
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      classes: (el.className?.toString() || '').slice(0, 150),
      top: Math.round(rect.top + window.scrollY),
      height: Math.round(rect.height),
      heading: heading.slice(0, 80),
      textPreview: text.slice(0, 150)
    });
  });

  // Sort by top position
  result.sort((a, b) => a.top - b.top);
  return JSON.stringify(result, null, 2);
})();
