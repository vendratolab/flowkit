// The only inputs are the checked-in node folders. Never run the legacy
// converters here: they regenerate identifiers and change the source payloads.
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'nodes');
const output = join(root, 'public');
const formats = { n8n: 'node.json', buildship: 'buildship.json', make: 'make.json' };
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nodes = [];
const apps = [];
const ids = new Set();
const files = new Map();

function folders(dir) {
  return readdirSync(dir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
    .map(entry => entry.name).sort();
}

function readJson(path) {
  const text = readFileSync(path, 'utf8');
  try {
    return { text, data: JSON.parse(text) };
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
}

function addNode(app, action) {
  const nodePath = `${app}/${action}`;
  const dir = join(source, nodePath);
  const { data: meta } = readJson(join(dir, 'meta.json'));
  const fail = reason => { throw new Error(`${nodePath}: ${reason}`); };
  if (![app, action, meta.id].every(value => typeof value === 'string' && slug.test(value))) {
    fail('Use lowercase, hyphenated app, action and node IDs');
  }
  if (meta.app !== app) fail('App must match its directory');
  if (ids.has(meta.id)) fail(`Duplicate node ID ${meta.id}`);
  ids.add(meta.id);
  for (const key of ['name', 'appName', 'description', 'category', 'nodeType']) {
    if (typeof meta[key] !== 'string' || !meta[key].trim()) fail(`Missing ${key}`);
  }
  for (const key of ['tags', 'useCases', 'requiredCredentials']) {
    meta[key] ??= [];
    if (!Array.isArray(meta[key]) || meta[key].some(item => typeof item !== 'string')) {
      fail(`${key} must be an array of strings`);
    }
  }
  if (meta.documentationUrl && !/^https:\/\//.test(meta.documentationUrl)) {
    fail('Use an HTTPS documentation URL');
  }

  // Some older metadata lists n8n only despite having both other files.
  // Discover formats on disk and normalize their paths in the published copy.
  const platforms = {};
  const downloads = {};
  const legacy = { 'data-transformation': 'csv_to_json', 'reddit-subreddit-posts': 'reddit_hot_posts' };
  const alias = legacy[meta.id] ?? meta.id.replaceAll('-', '_');
  for (const [platform, filename] of Object.entries(formats)) {
    const path = join(dir, filename);
    if (platform !== 'n8n' && !meta.platforms?.[platform] && !existsSync(path)) continue;
    const { text, data } = readJson(path);
    const steps = platform === 'n8n' ? data.nodes : platform === 'make' ? data.flow : data;
    if (!Array.isArray(steps) || !steps.length) fail(`Missing steps in ${filename}`);
    const relative = `nodes/${nodePath}/${filename}`;
    platforms[platform] = `./${filename}`;
    downloads[platform] = `/${relative}`;
    files.set(relative, text);
    const oldPath = `${platform === 'n8n' ? 'node_json' : platform}/${alias}.json`;
    if (files.has(oldPath)) fail(`Duplicate legacy URL ${oldPath}`);
    files.set(oldPath, text);
  }
  files.set(`nodes/${nodePath}/meta.json`, JSON.stringify({ ...meta, platforms }));
  return {
    ...meta, nodePath, platforms, downloads, dataFile: downloads.n8n.slice(1),
    hasBuildship: Boolean(downloads.buildship), hasMake: Boolean(downloads.make),
  };
}

for (const app of folders(source)) {
  const entries = folders(join(source, app)).map(action => addNode(app, action));
  if (!entries.length) continue;
  const { appName } = entries[0];
  if (entries.some(entry => entry.appName !== appName)) throw new Error(`Inconsistent appName for ${app}`);
  const summary = { app, appName, nodeCount: entries.length, catalogFile: `catalog/${app}.json` };
  files.set(summary.catalogFile, JSON.stringify({ ...summary, nodes: entries }));
  apps.push(summary);
  nodes.push(...entries);
}

if (!nodes.length) throw new Error('No workflow nodes found');
apps.sort((a, b) => b.nodeCount - a.nodeCount);
files.set('catalog/index.json', JSON.stringify({ apps, totalNodes: nodes.length, version: '2.0.0' }));
files.set('nodes.json', JSON.stringify(nodes));

// Keep old static links and the ID-based URLs in the original sitemap usable.
const redirects = [
  '/index.html / 301',
  ...['about', 'apps', 'blog', 'requests', 'roadmap', 'submit', 'user-guide', 'workflows',
    'guides/getting-started-with-n8n', 'guides/workflow-automation-beginners-guide',
  ].map(page => `/${page}.html /${page}/ 301`),
  '/guides/buildship-automation-guide.html /guides/buildship-starter-guide/ 301',
  '/guides/make-com-tutorial.html /guides/make-tutorial/ 301',
  '/guides/automation-best-practices.html /guides/workflow-automation-best-practices/ 301',
  '/guides/api-integration-guide.html /guides/api-integration-for-non-developers/ 301',
  ...apps.map(({ app }) => `/apps/${app}.html /apps/${app}/ 301`),
];
const currentPaths = new Set(nodes.map(node => node.nodePath));
for (const node of nodes) {
  const previous = `${node.app}/${node.id}`;
  if (previous === node.nodePath) continue;
  if (currentPaths.has(previous)) throw new Error(`Node route conflicts with legacy URL: ${previous}`);
  redirects.push(`/nodes/${previous}/ /nodes/${node.nodePath}/ 301`);
}
files.set('_redirects', redirects.join('\n') + '\n');

// Validate everything first. These gitignored directories contain only generated
// files. Reset them so deleted nodes and formats cannot survive a local rebuild.
if (existsSync(output) && lstatSync(output).isSymbolicLink()) throw new Error('Expected a local public directory');
for (const dir of ['nodes', 'catalog', 'node_json', 'make', 'buildship']) {
  rmSync(join(output, dir), { recursive: true, force: true });
}
for (const [relative, content] of files) {
  const path = join(output, relative);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}
console.log(`Prepared ${nodes.length} nodes from ${apps.length} apps.`);
