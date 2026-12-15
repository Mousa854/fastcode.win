import { spawnSync } from 'node:child_process';
import path from 'node:path';

const cwd = process.cwd();
const binExt = process.platform === 'win32' ? '.cmd' : '';
const nextBin = path.join(cwd, 'node_modules', '.bin', `next${binExt}`);
const openNextBin = path.join(cwd, 'node_modules', '.bin', `opennextjs-cloudflare${binExt}`);

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    env: process.env,
    shell: process.platform === 'win32',
  });

  if (result.error) {
    throw result.error;
  }
  if (typeof result.status === 'number' && result.status !== 0) {
    process.exit(result.status);
  }
}

const isCalledByOpenNext =
  process.env.NEXT_PRIVATE_STANDALONE === 'true' &&
  Boolean(process.env.NEXT_PRIVATE_OUTPUT_TRACE_ROOT);

const shouldBundleCloudflare =
  !isCalledByOpenNext &&
  (process.argv.includes('--cloudflare') ||
    process.env.WORKERS_CI === '1' ||
    process.env.CF_PAGES === '1');

run(nextBin, ['build']);

if (shouldBundleCloudflare) {
  console.log('\n[cloudflare] Detected Cloudflare CI build — bundling OpenNext worker...');
  run(openNextBin, ['build', '--skipNextBuild']);
}
