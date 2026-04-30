// Walk into #content and find each direct section
(function() {
  const content = document.querySelector('#content');
  if (!content) return JSON.stringify({ error: 'no #content' });

  const result = [];
  function walk(el, depth, idx) {
    const rect = el.getBoundingClientRect();
    if (rect.height < 50) return;
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const heading = el.querySelector('h1, h2, h3, h4')?.textContent?.trim() || '';

    result.push({
      depth, idx,
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      classes: (el.className?.toString() || '').slice(0, 200),
      top: Math.round(rect.top + window.scrollY),
      height: Math.round(rect.height),
      heading: heading.slice(0, 80),
      textPreview: text.slice(0, 120)
    });

    if (depth < 4 && rect.height > 200 && el.children.length < 20) {
      [...el.children].forEach((c, i) => walk(c, depth + 1, i));
    }
  }
  [...content.children].forEach((c, i) => walk(c, 0, i));
  return JSON.stringify(result, null, 2);
})();
