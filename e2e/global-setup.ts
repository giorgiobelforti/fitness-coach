import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Svuota gli screenshot e il rapporto di layout della corsa precedente. */
export default function globalSetup() {
  const dir = join(import.meta.dirname, 'screenshots');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'layout-report.txt'), '');
}
