// Gera em `pagina/` a versão do site para o GitHub Pages, com um arquivo para
// cada endereço. Uso: npm run pagina
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'vite';
import { products } from '../src/data/storeData.js';

const base = '/moramasculina/';
const out = 'pagina';

rmSync(out, { recursive: true, force: true });
await build({ base, build: { outDir: out } });

// Demonstração: quem deve aparecer na busca é o endereço oficial da loja.
const page = join(out, 'index.html');
writeFileSync(page, readFileSync(page, 'utf8').replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));

const routes = ['masculino', 'novidades', 'monte-o-kit', 'loja', ...products.map((p) => `produto/${p.slug}`)];
for (const file of [...routes.map((r) => `${r}/index.html`), '404.html']) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  copyFileSync(page, join(out, file));
}
writeFileSync(join(out, '.nojekyll'), '');
console.log(`${routes.length + 1} endereços em ${out}/`);
