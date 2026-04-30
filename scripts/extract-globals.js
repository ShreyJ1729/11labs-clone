// Run via: agent-browser eval "$(cat scripts/extract-globals.js)"
(function() {
  const cs = getComputedStyle(document.documentElement);
  const bodyCs = getComputedStyle(document.body);

  // Get all CSS variables from :root
  const rootVars = {};
  const sheets = [...document.styleSheets];
  for (const sheet of sheets) {
    try {
      for (const rule of [...sheet.cssRules]) {
        if (rule.style && rule.selectorText && (rule.selectorText.includes(':root') || rule.selectorText === 'html')) {
          for (const prop of rule.style) {
            if (prop.startsWith('--')) {
              rootVars[prop] = rule.style.getPropertyValue(prop).trim();
            }
          }
        }
      }
    } catch (e) {}
  }

  // Sample colors and fonts on prominent elements
  const samples = {};
  const selectors = ['body', 'h1', 'h2', 'h3', 'p', 'a', 'button', 'nav', 'header', 'footer', '[class*="hero"]', '[class*="card"]'];
  selectors.forEach(sel => {
    const el = document.querySelector(sel);
    if (el) {
      const c = getComputedStyle(el);
      samples[sel] = {
        color: c.color,
        backgroundColor: c.backgroundColor,
        fontFamily: c.fontFamily,
        fontSize: c.fontSize,
        fontWeight: c.fontWeight,
        lineHeight: c.lineHeight,
        letterSpacing: c.letterSpacing,
      };
    }
  });

  // Get fonts loaded
  const fonts = [...document.fonts].map(f => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }));

  // Get link tags (fonts, stylesheets)
  const links = [...document.querySelectorAll('link')].map(l => ({ rel: l.rel, href: l.href, as: l.as })).filter(l => l.href);

  // Favicons / meta
  const meta = [...document.querySelectorAll('meta')].map(m => ({
    name: m.name || m.getAttribute('property'),
    content: m.content
  })).filter(m => m.name);

  return JSON.stringify({
    rootVars,
    samples,
    fonts: fonts.slice(0, 30),
    links: links.slice(0, 30),
    meta: meta.slice(0, 40),
    bodyClass: document.body.className,
    htmlClass: document.documentElement.className,
  }, null, 2);
})();
