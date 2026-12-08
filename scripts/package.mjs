// Zips dist/ for upload to public_html. Run through `pnpm zip`.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

if (!/data-sitekey="[^"]+"/.test(readFileSync('dist/index.html', 'utf8'))) {
  console.error('No zip made: set PUBLIC_TURNSTILE_SITE_KEY in .env, or the form will not work.');
  process.exit(1);
}
// Windows' own tar writes zip files; "_headers" is only for Cloudflare.
const tar = process.platform === 'win32' ? `${process.env.SystemRoot}/System32/tar.exe` : 'bsdtar';
execFileSync(tar, ['-a', '-cf', 'hashels-site.zip', '-C', 'dist', ...readdirSync('dist').filter((f) => f !== '_headers')]);
console.log('Created hashels-site.zip');
