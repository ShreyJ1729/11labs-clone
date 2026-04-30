// Extract top-level section structure
(function() {
  const main = document.querySelector('main') || document.body;
  const sections = [];

  // Find all immediate descendants of main and any direct sections
  function walk(el, depth, parentPath) {
    if (depth > 3) return;
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const text = (el.textContent || '').trim().slice(0, 100);
    const tag = el.tagName.toLowerCase();
    const cls = (el.className?.toString() || '').slice(0, 100);
    const id = el.id;

    // Capture as section if it's a major block
    const isMajor = (tag === 'section' || tag === 'header' || tag === 'footer' || tag === 'nav' ||
                     (rect.height > 200 && (cls.includes('section') || depth <= 1)));
    if (isMajor || depth === 0) {
      sections.push({
        path: parentPath,
        tag, id, classes: cls,
        rect: { top: Math.round(rect.top + window.scrollY), height: Math.round(rect.height) },
        bg: cs.backgroundColor,
        text: text.slice(0, 80),
        children: el.children.length
      });
    }

    if (depth < 2) {
      [...el.children].forEach((c, i) => walk(c, depth + 1, parentPath + '>' + tag + ':' + i));
    }
  }
  walk(main, 0, '');
  return JSON.stringify(sections, null, 2);
})();
