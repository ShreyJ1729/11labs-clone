// Extract the inside of .blocks container which holds all sections
(function() {
  const blocks = document.querySelector('.blocks');
  if (!blocks) return JSON.stringify({ error: 'no .blocks' });

  const result = [];
  [...blocks.children].forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    const heading = el.querySelector('h1, h2, h3, h4')?.textContent?.trim() || '';
    const subheading = el.querySelector('h2, h3, h4, p')?.textContent?.trim() || '';

    // Look for images within
    const imgs = [...el.querySelectorAll('img')].slice(0, 5).map(img => ({
      src: img.src?.slice(-80), alt: img.alt?.slice(0, 50)
    }));

    result.push({
      idx: i,
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      classes: (el.className?.toString() || '').slice(0, 150),
      dataAttrs: [...el.attributes].filter(a => a.name.startsWith('data-')).map(a => a.name + '=' + a.value).slice(0, 5),
      top: Math.round(rect.top + window.scrollY),
      height: Math.round(rect.height),
      heading: heading.slice(0, 100),
      subheading: subheading.slice(0, 100),
      imgCount: el.querySelectorAll('img').length,
      videoCount: el.querySelectorAll('video').length,
      svgCount: el.querySelectorAll('svg').length,
      sampleImgs: imgs,
      textPreview: text.slice(0, 200)
    });
  });
  return JSON.stringify(result, null, 2);
})();
