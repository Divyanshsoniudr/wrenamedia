import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type WorkItem = {
  order: number;
  tag: string;
  kind: 'product' | 'checkout' | 'theme';
  store: string;
  figure: string;
  metric: string;
  summary: string;
  caseStudy?: string;
};

const DIR = path.join(process.cwd(), 'content/work');

/** Work page projects, one Markdown file each in content/work/, sorted by `order`. */
export function getWork(): WorkItem[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => matter(fs.readFileSync(path.join(DIR, f), 'utf8')).data as WorkItem)
    .sort((a, b) => a.order - b.order);
}
