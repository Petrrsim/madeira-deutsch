/** Optional single-file desktop preview. No build is needed for GitHub Pages. */
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(process.argv[2] || resolve(root, '../InselDeutsch.html'));
const read = path => readFile(resolve(root, path), 'utf8');
let [html, css, app, engine, curriculum, svg, i18n, sync, config] = await Promise.all([
  read('index.html'), read('styles.css'), read('js/app.js'), read('js/engine.js'), read('data/course.js'), read('assets/icon.svg'), read('js/i18n.js'), read('js/sync.js'), read('js/sync-config.js'),
]);
const engineNames = app.match(/import \{ ([^}]+) \} from '\.\/engine\.js';/)[1];
app = app.replace(/^import .+;\n/gm, '');
app = app.replace("if('serviceWorker' in navigator&&location.protocol!=='file:')", 'if(false)');
app = app.replace("'Offline setup will finish when you are connected.'", "'This downloaded preview works locally. Use the published edition for Home Screen installation.'");
engine = engine.replace(/^export /gm, '');
curriculum = curriculum.replace(/^export /gm, '');
i18n = i18n.replace(/^import .+;\n/gm, '').replace(/^export /gm, '');
sync = sync.replace(/^import .+;\n/gm, '').replace(/^export /gm, '');
config = config.replace(/^export /gm, '');
let script = `const course = (() => {\n${curriculum}\nreturn course;\n})();\nconst { ${engineNames} } = (() => {\n${engine}\nreturn { ${engineNames} };\n})();\n${i18n}\n${config}\n${sync}\n${app}`;
script = script.replace(/<\/script/gi, '<\\/script');
html = html.replace(/    <link rel="(apple-touch-icon|manifest)"[^>]+>\n/g, '');
html = html.replace('href="./assets/icon.svg"', `href="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"`);
html = html.replace('    <link rel="stylesheet" href="./styles.css">', `<style>\n${css}\n.standalone-note{background:#e8eedc;color:#566a45;text-align:center;padding:9px 16px;font-size:12px;line-height:1.6;border-bottom:1px solid #d5dfc4}\n</style>`);
html = html.replace('    <div id="app">', '    <div class="standalone-note">Desktop preview · Use the published GitHub Pages edition to install on your iPhone.</div>\n    <div id="app">');
html = html.replace('    <script type="module" src="./js/app.js"></script>', `<script type="module">\n${script}\n</script>`);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, html);
console.log(`Created ${output} (${Buffer.byteLength(html)} bytes)`);
