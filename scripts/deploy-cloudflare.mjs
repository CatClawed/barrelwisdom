import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cloudflareShards } from './cloudflare-shards.mjs';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const requiredVariables = [
  'CLOUDFLARE_API_TOKEN',
  'CLOUDFLARE_ACCOUNT_ID',
  'CF_PAGES_PROJECT',
];

const missingVariables = requiredVariables.filter((name) => !process.env[name]);
if (missingVariables.length > 0) {
  throw new Error(`Missing deployment settings: ${missingVariables.join(', ')}`);
}

process.env.CF_ZONE_NAME =
  process.env.CF_ZONE_NAME?.trim() || 'barrelwisdom.com';
process.env.CF_SITE_HOST =
  process.env.CF_SITE_HOST?.trim() || `test.${process.env.CF_ZONE_NAME}`;
process.env.PUBLIC_SITE_URL =
  process.env.PUBLIC_SITE_URL?.trim() || `https://${process.env.CF_SITE_HOST}`;

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: projectRoot,
    env: process.env,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed with status ${result.status}.`);
  }
}

run('npm', ['run', 'build:cloudflare']);

const outputDir = path.join(projectRoot, 'cloudflare-dist');
const pagesArgs = [
  'wrangler',
  'pages',
  'deploy',
  path.join(outputDir, 'pages'),
  `--project-name=${process.env.CF_PAGES_PROJECT}`,
];
const pagesBranch = process.env.CF_PAGES_BRANCH?.trim();
if (pagesBranch) {
  pagesArgs.push(`--branch=${pagesBranch}`);
}
run('npx', pagesArgs);

for (const shard of cloudflareShards) {
  const configPath = path.join(
    outputDir,
    'workers',
    shard.name,
    'wrangler.jsonc',
  );
  run('npx', ['wrangler', 'deploy', '--config', configPath]);
}
