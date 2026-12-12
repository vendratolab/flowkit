import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { zipSync, strToU8 } from 'fflate';
import yaml from 'js-yaml';

const sources = new Map();
const skills = readdirSync('skills', { withFileTypes: true })
  .filter(item => item.isDirectory()).map(item => item.name).sort().map(slug => {
    const path = `skills/${slug}/SKILL.md`;
    const file = readFileSync(path, 'utf8');
    const frontmatter = file.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]+)$/);
    if (!frontmatter) throw Error(`Missing YAML frontmatter in ${path}`);
    const { name, description, license, metadata = {} } = yaml.load(frontmatter[1], { schema: yaml.JSON_SCHEMA });
    const { title, category, summary } = metadata;
    const strings = [description, title, category, summary, frontmatter[2]];
    if (name !== slug || slug === 'all' || slug.length > 64 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)
        || license !== 'MIT' || strings.some(s => typeof s !== 'string' || !s.trim())
        || description.length > 1024 || summary.length > 140 || !frontmatter[2].trim().startsWith('# ' + title + '\n')) {
      throw Error(`Invalid skill in ${path}. See CONTRIBUTING.md.`);
    }
    if (readdirSync('skills/' + slug).some(file => !file.startsWith('.') && file !== 'SKILL.md')) {
      throw Error(`Only standalone SKILL.md files are supported (${slug})`);
    }
    sources.set(slug, file);
    return { name, description, license, title, category, summary, url: `/skills/${slug}/`, file: '/' + path, zip: `/skills/${slug}.zip` };
  });

const { workflows } = JSON.parse(readFileSync('workflows.json', 'utf8'));
const ids = new Set();
const payloads = new Map();
for (const workflow of workflows) {
  const { id, name, description, files } = workflow;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || !name || !description || ids.has(id)) throw Error('Invalid workflow ' + id);
  ids.add(id);
  const formats = Object.entries(files).filter(([, path]) => path);
  if (!formats.length) throw Error('Missing workflow file ' + id);
  for (const [platform, path] of formats) {
    if (!/^workflows\/(n8n|make)\/[a-z0-9-]+\.json$/.test(path) || !path.startsWith('workflows/' + platform + '/')) throw Error('Invalid path ' + path);
    const raw = readFileSync(path, 'utf8');
    const data = JSON.parse(raw);
    if (!(platform === 'n8n' ? data.nodes : data.flow)?.length) throw Error('Expected workflow steps ' + path);
    payloads.set(path, raw);
  }
}

for (const folder of ['skills', 'workflows']) rmSync('public/' + folder, { recursive: true, force: true });
const all = {};
for (const { name, file, zip } of skills) {
  const text = sources.get(name);
  const entry = { [name + '/SKILL.md']: strToU8(text) };
  Object.assign(all, entry);
  mkdirSync('public/skills/' + name, { recursive: true });
  writeFileSync('public' + file, text);
  writeFileSync('public' + zip, zipSync(entry, {mtime: new Date(2026,0,1)}));
}
writeFileSync('public/skills/all.zip', zipSync(all, {mtime: new Date(2026,0,1)}));
writeFileSync('public/skills.json', JSON.stringify(skills));
for (const [path, raw] of payloads) {
  mkdirSync('public/' + path.split('/').slice(0, 2).join('/'), { recursive: true });
  writeFileSync('public/' + path, raw);
}
copyFileSync('workflows.json', 'public/workflows.json');
console.log(`Prepared ${skills.length} skills and ${ids.size} workflows.`);
