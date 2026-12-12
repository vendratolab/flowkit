// Build-time only. Read the same catalog we serve to API consumers.
import { readFileSync } from 'node:fs';

export type Platform = 'n8n' | 'buildship' | 'make';
type PlatformFiles = { n8n: string; buildship?: string; make?: string };

export interface FlowNode {
  id: string;
  name: string;
  description: string;
  category: string;
  app: string;
  appName: string;
  icon?: string;
  version?: string;
  compatibility?: string;
  tags: string[];
  nodeType: string;
  author?: string;
  useCases: string[];
  requiredCredentials: string[];
  documentationUrl?: string;
  nodePath: string;
  dataFile: string;
  platforms: PlatformFiles;
  downloads: PlatformFiles;
  hasBuildship: boolean;
  hasMake: boolean;
}

export interface FlowApp {
  app: string;
  appName: string;
  nodeCount: number;
  catalogFile: string;
}

export const nodes: FlowNode[] = JSON.parse(readFileSync('public/nodes.json', 'utf8'));
export const apps: FlowApp[] = JSON.parse(readFileSync('public/catalog/index.json', 'utf8')).apps;
