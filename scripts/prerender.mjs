import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';
import { chapterPages } from '../src/chapter-pages.js';

for (const { key, file } of chapterPages) {
  const target = new URL('../dist/' + file, import.meta.url);
  const template = await readFile(target, 'utf8');
  const mount = '<div id="root" data-chapter="' + key + '">';
  if (!template.includes(mount + '</div>')) {
    throw new Error('Missing chapter mount in ' + file);
  }
  await writeFile(target, template.replace(mount + '</div>', () => mount + render(key) + '</div>'));
}

await rm(new URL('../.prerender/', import.meta.url), { recursive: true });
