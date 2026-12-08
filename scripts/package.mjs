// Zips dist/ for upload to public_html. Run through `pnpm zip`.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

// Windows' own tar writes zip files.
const tar = process.platform === 'win32' ? `${process.env.SystemRoot}/System32/tar.exe` : 'bsdtar';
execFileSync(tar, ['-a', '-cf', 'hashels-site.zip', '-C', 'dist', ...readdirSync('dist')]);
console.log('Created hashels-site.zip');
