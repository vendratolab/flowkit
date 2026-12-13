import { readFileSync } from 'node:fs';
import { nodes } from './nodes';
import { workflows } from '../../workflows.json';
export const repo = 'https://github.com/vendratolab/flowkit';
export const platforms = { n8n: 'n8n', buildship: 'BuildShip', make: 'Make' };
export const categories = { 'api-integration': 'API integration', automation: 'Automation', 'data-processing': 'Data processing', utilities: 'Utilities' };
export const kinds = { skill: 'AI skills', node: 'Nodes', workflow: 'Workflows' };
export type Kind = keyof typeof kinds;
export interface Skill {
  name: string; description: string; title: string; category: string; summary: string;
  url: string; file: string; zip: string;
}
export const skills: Skill[] = JSON.parse(readFileSync('public/skills.json', 'utf8'));
export { workflows };
export interface Item {
  id: string; title: string; summary: string; url: string; kind: Kind;
  icon: string; topic: string; formats: string[]; tags: string[];
}
const featured = [
  'ai-video-editor', 'slack-post-message', 'lead-capture-crm',
  'google-sheets-append', 'meeting-notes-to-tasks', 'notion-create-page',
  'stripe-create-customer', 'workflow-blueprint', 'make-ecommerce-order-fulfillment',
  'caption-editor', 'hubspot-create-contact', 'csv-cleanup',
  'short-form-clipper', 'webhook-mapper', 'release-notes',
];
const summaries: Record<string,string> = {
  'slack-post-message': 'Send a message to a Slack channel or person with optional formatting and attachments.',
  'google-sheets-append': 'Add a row to a Google sheet when a new record comes in.',
  'lead-capture-crm': 'Log incoming leads in Google Sheets and email your sales team.',
};
export const items: Item[] = [
  ...skills.map(s => ({
    id: s.name, title: s.title, summary: s.summary, url: s.url, kind: 'skill' as const,
    icon: s.name, topic: s.category, formats: [], tags: [s.description, 'Agent Skills', 'SKILL.md'],
  })),
  ...workflows.map(w => ({
    id: w.id, title: w.name, summary: summaries[w.id] || w.description, url: '/workflows/' + w.id + '/', kind: 'workflow' as const,
    icon: w.files.n8n ? 'n8n' : 'make', topic: w.files.n8n ? 'n8n' : 'Make', formats: Object.keys(w.files).filter(k => w.files[k]),
    tags: [...w.tags, ...w.apps, w.difficulty],
  })),
  ...nodes.map(n => ({
    id: n.id, title: n.id === 'slack-post-message' ? 'Post a message in Slack' : n.name,
    summary: summaries[n.id] || n.description, url: '/nodes/' + n.nodePath + '/', kind: 'node' as const,
    icon: n.app, topic: n.appName, formats: Object.keys(n.downloads), tags: [...n.tags,n.category],
  })),
];
const rank = (id:string) => featured.includes(id) ? featured.indexOf(id) : featured.length;
items.sort((a,b) => rank(a.id) - rank(b.id) || a.title.localeCompare(b.title, 'en'));
