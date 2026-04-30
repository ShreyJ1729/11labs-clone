// Enumerate all assets
(function() {
  const images = [];
  document.querySelectorAll('img').forEach(img => {
    const src = img.src || img.currentSrc;
    if (!src) return;
    images.push({
      src, alt: img.alt || '',
      naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
      srcset: img.srcset?.slice(0, 200) || ''
    });
  });
  const videos = [];
  document.querySelectorAll('video').forEach(v => {
    videos.push({ src: v.src || v.querySelector('source')?.src, poster: v.poster, autoplay: v.autoplay, loop: v.loop });
  });
  const bgs = [];
  document.querySelectorAll('*').forEach(el => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundImage;
    if (bg && bg !== 'none' && bg.includes('url(')) {
      const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
      if (match && !match[1].startsWith('data:')) {
        bgs.push({ url: match[1], element: el.tagName + '.' + (el.className?.toString()?.split(' ')[0] || '') });
      }
    }
  });
  // dedupe
  const uniqBgs = [...new Set(bgs.map(b => b.url))];
  const uniqImgs = [...new Map(images.map(i => [i.src, i])).values()];
  return JSON.stringify({ images: uniqImgs, videos, bgs: uniqBgs }, null, 2);
})();
