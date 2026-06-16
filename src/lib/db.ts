import fs from 'fs';
import path from 'path';
import { RoastResult } from '@/types';

const DATA_DIR = path.join(process.cwd(), 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getFilePath(id: string): string {
  return path.join(DATA_DIR, `${id}.json`);
}

export function saveRoast(roast: RoastResult): void {
  ensureDataDir();
  fs.writeFileSync(getFilePath(roast.id), JSON.stringify(roast, null, 2));
}

export function getRoast(id: string): RoastResult | null {
  ensureDataDir();
  const filePath = getFilePath(id);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}
