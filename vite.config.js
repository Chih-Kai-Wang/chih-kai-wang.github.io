import { readdirSync } from 'node:fs';

// index.html plus one page per shared project card in work/
const work = readdirSync('work').map((name) => `work/${name}/index.html`);
export default { build: { rollupOptions: { input: ['index.html', ...work] } } };
