// Produce a double-clickable copy for review without a local HTTP server.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const read = file => readFileSync('dist/' + file, 'utf8');
const mime = {
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.woff': 'font/woff',
};
function data(file) {
  const bytes = readFileSync('dist/' + file);
  return 'data:' + mime[extname(file)] + ';base64,' + bytes.toString('base64');
}
const media = {};
for (const entry of readdirSync('public', { recursive: true })) {
  const name = entry.replaceAll('\\', '/');
  if (mime[extname(name)]) media[name] = data(name);
}

const html = read('index.html')
  .replace('</body>', () => '<!--\n' + read('credits.txt').replaceAll('--', '—') + '\n-->\n</body>')
  .replace('./kc.svg', media['kc.svg'])
  .replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/g, (_, file) => {
    const css = read(file).replace(/url\(\.\/([^)]+)\)/g, (_, font) => 'url(' + data('assets/' + font) + ')');
    return '<style>' + css + '</style>';
  })
  .replace(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/, (_, file) =>
    '<script type="module">window.portfolioMedia=' + JSON.stringify(media) + ';\n' +
    read(file).replaceAll('</script', '<\\/script') + '</script>');
if (html.includes('./assets/') || !html.includes('window.portfolioMedia=')) {
  throw new Error('Draft export failed. Check the generated asset paths.');
}
writeFileSync('Visual-Flair.html', html);
console.log('Created Visual-Flair.html');
