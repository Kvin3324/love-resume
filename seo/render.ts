import { APP_URL, homeUrl } from '../src/config';
import { GUIDE_EXAMPLES, findGuideExample, type GuideExample } from '../src/content/examples';
import { GUIDE_PAGES, type GuidePage } from './pages';

const ORIGIN = APP_URL.replace(/\/$/, '');

const LABELS = {
  fr: { locale: 'fr_FR', home: '/', example: 'Exemple', traits: 'Traits', values: 'Valeurs', skills: 'Compétences', more: 'Autres idées de CV', note: 'Gratuit, sans inscription. Tes réponses restent dans ton navigateur.' },
  en: { locale: 'en_US', home: '/en/', example: 'Example', traits: 'Traits', values: 'Values', skills: 'Skills', more: 'More resume ideas', note: 'Free, no sign-up. Your answers stay in your browser.' }
} as const;

const STYLES = `
*{box-sizing:border-box}
body{margin:0;background:#ebd2cb;color:#392b25;font:1.0625rem/1.65 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
header,main,footer{max-width:44rem;margin:0 auto;padding:1.25rem}
h1,h2,.brand,.name{font-family:Georgia,"Iowan Old Style",Palatino,serif;color:#271d1a;line-height:1.15;text-wrap:balance}
h1{font-size:clamp(2rem,7vw,3rem);margin:1rem 0}
h2{font-size:1.5rem;margin:2.5rem 0 .75rem}
a{color:#6f3029;text-underline-offset:4px}
a:focus-visible{outline:3px solid #87372c;outline-offset:3px}
.brand,nav a{display:inline-flex;align-items:center;min-height:2.75rem}
.brand{font-size:1.25rem;font-weight:700;text-decoration:none}
.cta{display:inline-block;margin:1rem 0 .25rem;padding:.9rem 1.5rem;border-radius:99px;background:#87372c;color:#fbf7f0;font-weight:600;text-decoration:none}
.cta:hover{background:#6f3029}
.note{font-size:.9rem;margin:.25rem 0}
.resume{margin:2rem 0;padding:1.5rem;border:1px solid #ded0c2;border-radius:1.35rem;background:#fbf7f0;overflow-wrap:anywhere}
.name{margin:0;font-size:1.9rem}
.role{margin:.25rem 0 1rem;color:#87372c;font-style:italic}
dt{margin-top:.75rem;font-weight:600}
dd{margin:0}
blockquote{margin:1.25rem 0 0;padding-left:1rem;border-left:2px solid #eeab95}
nav{display:flex;flex-wrap:wrap;gap:0 1.25rem}
footer{border-top:1px solid #bea898}
`.trim();

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

export const escapeHtml = (text: string): string => text.replace(/[&<>"']/g, (char) => ESCAPES[char]);

const exampleOf = (slug: string): GuideExample => {
  const example = findGuideExample(slug);
  if (!example) throw new Error(`Guide sans exemple : ${slug}`);
  return example;
};

const renderAlternates = (page: GuidePage, example: GuideExample): string => {
  if (!page.alternate) return '';
  return [example, exampleOf(page.alternate)]
    .sort((a, b) => b.language.localeCompare(a.language))
    .map(({ language, path }) => `\n<link rel="alternate" hreflang="${language}" href="${ORIGIN}${path}" />`)
    .join('');
};

const renderExample = ({ language, form }: GuideExample): string => {
  const labels = LABELS[language];
  const [reference] = form.references;
  const list = (items: string[]): string => escapeHtml(items.join(' · '));
  return `<section class="resume" aria-label="${labels.example}">
<p class="name">${escapeHtml(form.fullName)}</p>
<p class="role">${escapeHtml(form.role)}</p>
<p>${escapeHtml(form.bio)}</p>
<dl>
<dt>${labels.traits}</dt><dd>${list(form.personalityTraits)}</dd>
<dt>${labels.values}</dt><dd>${list(form.values)}</dd>
<dt>${labels.skills}</dt><dd>${list(form.coupleSkills.map(({ name, level }) => `${name} ${level}/10`))}</dd>
</dl>
<blockquote>${escapeHtml(reference.quote)} (${escapeHtml(reference.name)}, ${escapeHtml(reference.relation)})</blockquote>
</section>`;
};

export const renderGuide = (page: GuidePage): string => {
  const example = exampleOf(page.slug);
  const { language } = example;
  const labels = LABELS[language];
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = ORIGIN + example.path;
  const cta = `<a class="cta" href="${labels.home}?example=${page.slug}">${escapeHtml(page.cta)}</a>
<p class="note">${labels.note}</p>`;
  const sections = page.sections
    .map(
      ({ heading, paragraphs }) =>
        `<h2>${escapeHtml(heading)}</h2>\n${paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join('\n')}`
    )
    .join('\n');
  const others = GUIDE_EXAMPLES.filter((other) => other.language === language && other !== example)
    .map(({ path, label }) => `<a href="${path}">${escapeHtml(label)}</a>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${url}" />${renderAlternates(page, example)}
<meta name="theme-color" content="#ebd2cb" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="LoveResume" />
<meta property="og:locale" content="${labels.locale}" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:image" content="${ORIGIN}/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<style>${STYLES}</style>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header><a class="brand" href="${labels.home}">LoveResume</a></header>
<main>
<h1>${escapeHtml(page.h1)}</h1>
<p>${escapeHtml(page.intro)}</p>
${cta}
${renderExample(example)}
${sections}
${cta}
</main>
<footer>
<h2>${labels.more}</h2>
<nav aria-label="${labels.more}">
${others}
</nav>
</footer>
</body>
</html>
`;
};

export const renderSitemap = (): string => {
  const urls = [
    homeUrl('fr'),
    homeUrl('en'),
    ...GUIDE_PAGES.map(({ slug }) => ORIGIN + exampleOf(slug).path)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
};
