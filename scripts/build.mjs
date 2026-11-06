import { mkdir, readFile, writeFile, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { projects, home, caseStudy, notFound } from '../src/pages.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
export async function build() {
  const out = path.join(root, 'dist');
  await mkdir(out, { recursive: true });
  await cp(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
  for (const file of ['styles.css', 'app.js', 'favicon.svg', 'favicon.ico', '.htaccess']) await cp(path.join(root, 'src', file), path.join(out, file));
  await writeFile(path.join(out, 'index.html'), home());
  for (const project of projects) {
    const dir = path.join(out, 'proyek', project.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), caseStudy(project));
  }
  await writeFile(path.join(out, '404.html'), notFound());
  console.log(`Built homepage + ${projects.length} case studies → dist/`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await build();
