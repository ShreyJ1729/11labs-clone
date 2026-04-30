import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const PUB = path.resolve('public');
const IMG_DIR = path.join(PUB, 'images');
const LOGO_DIR = path.join(PUB, 'logos');

await mkdir(IMG_DIR, { recursive: true });
await mkdir(LOGO_DIR, { recursive: true });
await mkdir(path.join(PUB, 'seo'), { recursive: true });

// All asset URLs to download (extracted from elevenlabs.io)
const assets = [
  // SEO
  { url: 'https://elevenlabs.io/favicon.ico', out: 'seo/favicon.ico' },
  { url: 'https://elevenlabs.io/apple-icon.png', out: 'seo/apple-icon.png' },
  { url: 'https://elevenlabs.io/cover.png', out: 'seo/cover.png' },

  // Hero stacked cards / banner imagery
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/eleven-creative.f5fbfcf5.png', out: 'images/eleven-creative.png' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/eleven-agents.d9236159.png', out: 'images/eleven-agents.png' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/eleven-api.6fcc2b4f.png', out: 'images/eleven-api.png' },

  // Two platform cards
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/9dzqkp3d2u4-app-creative.webp', out: 'images/app-creative.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/rlartawee0i-app-agents.webp', out: 'images/app-agents.webp' },

  // Bento creative
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/redchdw2op-bento-orange-blue-2%403x.webp', out: 'images/bento-orange-blue.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/frame@3x.8b34383e.png', out: 'images/frame.png' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/timeline@3x.2d3b8b24.png', out: 'images/timeline.png' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/Voice%20BG%2004.0d9fd817.png', out: 'images/voice-bg-04.png' },

  // Bento agents
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/gmhm1kxxzgd-Background7.webp', out: 'images/agents-bg.webp' },

  // Showcase
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/qrihua4053-nvida-bg.webp', out: 'images/showcase-nvidia.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/xuo8mc9lweg-dali.webp', out: 'images/showcase-dali.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/c26lff3ikup-ukraine.webp', out: 'images/showcase-ukraine.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/3egcmfadw3h-matthew-mcconaughey.webp', out: 'images/showcase-mcconaughey.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/7ga82q8pxzm-deutsche-telekom.webp', out: 'images/showcase-deutsche.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/mbvy2yvrs5d-Eric%20Dane.webp', out: 'images/showcase-eric-dane.webp' },

  // Latest research
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/purpleblue.7b1b4a1a.webp', out: 'images/research-purple.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/green.9f6a4e17.webp', out: 'images/research-green.webp' },

  // Blog covers
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/klynektbpi-BlogCover7.webp', out: 'images/blog-flows.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/Cover0.webp', out: 'images/blog-government.webp' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/BlogCover10.webp', out: 'images/blog-expressive.webp' },

  // Speech-to-speech API icon
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/speech-to-speech-api.webp', out: 'images/speech-to-speech-api.webp' },

  // Customer logos (SVG)
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/2hamwon7aqc-twilio.svg', out: 'logos/twilio.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/bxqvtgcqetk-walt-disney-studios.svg', out: 'logos/disney.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/3b1a2dk6n8h-kpn.svg', out: 'logos/kpn.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/jlle07kolq-tvs.svg', out: 'logos/tvs.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/oy5wbcy6iup-telus-digital.svg', out: 'logos/telus.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/cisco.svg', out: 'logos/cisco.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/o496xt9mfj-epic-games.svg', out: 'logos/epic-games.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/nvidia-1.svg', out: 'logos/nvidia.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/nvidia.svg', out: 'logos/nvidia-2.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/m9wl23uymuf-revolut.svg', out: 'logos/revolut.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/meta.svg', out: 'logos/meta.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/owjxm46sit-bertelsmann.svg', out: 'logos/bertelsmann.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/zewkdwrlplg-ukraine.svg', out: 'logos/ukraine.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/5uq97l03el-deliveroo.svg', out: 'logos/deliveroo.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/rotp09jdua-chess-com.svg', out: 'logos/chess.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/deutsche-telekom-1.svg', out: 'logos/deutsche-telekom.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/jzd5y1h9jw-meesho.svg', out: 'logos/meesho.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/ehdvze58qop-harvey.svg', out: 'logos/harvey.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/3vzix2z6v14-salesforce.svg', out: 'logos/salesforce.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/00bymowm0db5b-clay.svg', out: 'logos/clay.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/duolingo.svg', out: 'logos/duolingo.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/cars24.svg', out: 'logos/cars24.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/safety-moderation.svg', out: 'images/safety-moderation.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/safety-accountability.svg', out: 'images/safety-accountability.svg' },
  { url: 'https://eleven-public-cdn.elevenlabs.io/payloadcms/safety-provenance.svg', out: 'images/safety-provenance.svg' },

  // Country flags (used somewhere in UI mock)
  { url: 'https://eleven-public-cdn.elevenlabs.io/images/flags/circle-flags/us.svg', out: 'images/flag-us.svg' },

  // Noise texture
  { url: 'https://eleven-public-cdn.elevenlabs.io/marketing_website/_next/static/media/noise@20aq.289c1f1d.avif', out: 'images/noise.avif' },
];

async function downloadOne({ url, out }) {
  const target = path.join(PUB, out);
  if (existsSync(target)) return { url, out, status: 'skipped' };
  await mkdir(path.dirname(target), { recursive: true });
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 Safari/537.36' } });
    if (!res.ok) return { url, out, status: 'failed', code: res.status };
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(target, buf);
    return { url, out, status: 'ok', size: buf.length };
  } catch (e) {
    return { url, out, status: 'error', error: e.message };
  }
}

// Batched parallel
const BATCH = 6;
const results = [];
for (let i = 0; i < assets.length; i += BATCH) {
  const slice = assets.slice(i, i + BATCH);
  const batchResults = await Promise.all(slice.map(downloadOne));
  results.push(...batchResults);
  process.stderr.write('.');
}
process.stderr.write('\n');
const ok = results.filter(r => r.status === 'ok').length;
const skipped = results.filter(r => r.status === 'skipped').length;
const failed = results.filter(r => r.status !== 'ok' && r.status !== 'skipped');
console.log(`OK: ${ok}, skipped: ${skipped}, failed: ${failed.length}`);
if (failed.length) {
  console.log('Failed:');
  failed.forEach(f => console.log(' ', f.url, '->', f.status, f.code || f.error));
}
